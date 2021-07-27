from flask import current_app, render_template, request, url_for, send_file, send_from_directory, redirect
from flask import Response, Flask
from flask_cors import *
from flask_restplus import Resource, Api, reqparse
from werkzeug.contrib.fixers import ProxyFix
from werkzeug.wsgi import DispatcherMiddleware
from werkzeug.serving import run_simple
import simplejson as json
import mimetypes, os, fnmatch, time, sqlite3,subprocess,tempfile, shutil, re, subprocess, datetime, threading, io, qrcode, psutil
from sqlalchemy import Column, Table, Integer, Float, TIMESTAMP, Text, MetaData, create_engine, or_, distinct
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy.sql import text
from threading import Timer
from flask import jsonify

import config
from config import DEFAULT_VIDEO_ROOT
from model import db, Config, Asseted as AssetGroup, History as FfmpegHistory, Task,Tag,UserTag,TagStatistic
from model.asset_model import AssetModel
from model.config_model import ConfigModel
from model.vmaf_task_model import VMAFTaskModel
from model.user_tag_model import UserTagModel
from model.tag_model import TagModel
from model.tag_statistic_model import TagStatisticModel
from model.bandwidth_preset_model import BandwidthPresetModel
from model.simulation_sample_model import SimulationSampleModel
from model.simulation_task_model import SimulationTaskModel
from model.task_set_model import TaskSetModel
from model.run_task_set_model import RunTaskSetModel
from utils import hs_return, hs_return_object, tc, get_netcard, singleton, get_video_by_name
import random
import queue

MB = 1 << 20
BUFF_SIZE = 10 * MB

threads = []
common_list_help_str = 'In [{"time":xx,"value":xx},{"time":xx,"value":xx}] format'

@singleton
class BandwidthTimer:
    timer = None

class GlobalConfig:
    def __init__(self, app):
        self.app = app

    def app(self):
        return self.app

    def get(self, key):
        with self.app.app_context():
            item = ConfigModel.query.get(key)
            if item:
                return item.value
            else:
                return None

    def get_int(self, key):
        ret = -1
        str_value = self.get(key)
        try:
            if str_value is not None:
                ret = int(str_value)
        except:
            print("parse int value error.")
        return ret
    def get_obj(self, key):
        ret = None
        str_value = self.get(key)
        try:
            if str_value is not None:
                ret = json.loads(str_value)
        except:
            print("parse obj value error: %s" % str_value)
        return ret
    def set(self, key, value):
        with self.app.app_context():
            if type(value) in [int, float, list, dict]:
                value = json.dumps(value)
            config_item = ConfigModel.query.get(key)
            if not config_item:
                config_item = ConfigModel(key=key, value=value)
                db.session.add(config_item)
            else:
                config_item.value = value
            db.session.commit()

def create_app():
    app = Flask(__name__)
    CORS(app, supports_credentials=True)
    app.wsgi_app = ProxyFix(app.wsgi_app)
    app.config['SQLALCHEMY_DATABASE_URI'] = config.DATABASEPATH
    api = Api(app, prefix="/v1", title="Video Evaluation Platform API Doc", doc="/doc", description="Support for video encoding / streaming analysis. Rates are in kbps. Timestamps are in miliseconds")
    db.init_app(app)

    return app, api

app, api = create_app()
g_config = GlobalConfig(app)
app.app_context().push()

def set_bandwidth(device, bandwidth):
    if not device:
        device = g_config.get("network_device")
    if not device:
        device = get_netcard()
    ret = tc(device, bandwidth)
    g_config.set("network_device", device)
    g_config.set("server_bandwidth", bandwidth)
    return ret

############################## init ##############################
def service_init():
    clear_running_vmaf_calc()
    set_bandwidth(get_netcard(), -1)
    g_config.set("simulation_task_running", -1)
    g_config.set("bandwidth_preset", [])

############################## Utils ##############################
def clean_temp_image(img_file):
    if os.path.isfile(img_file):
        os.remove(img_file)
        
def checked_return(ret, msg, value):
    err, data = hs_return(ret, msg, value)
    if err:
        current_app.logger.error(err)
    return data
        
def checked_return_object(ret, msg, value):
    err, data = hs_return_object(ret, msg, value)
    if err:
        current_app.logger.error(err)
    return data

def check_bandwidth_preseting(cur_app, cache, bandwidth_timerobj):
    if not bandwidth_timerobj:
        return
    bandwidth_preset = cache.get_obj("bandwidth_preset")
    if bandwidth_preset:
        success = False
        while not success and len(bandwidth_preset) > 0:
            new_bandwidth_item = bandwidth_preset.pop()
            new_bandwidth_time = new_bandwidth_item.get("time")
            new_bandwidth_val = new_bandwidth_item.get("value")
            if new_bandwidth_item is not None and new_bandwidth_val is not None:
                success = True
            else:
                continue
            cache.set("bandwidth_preset", bandwidth_preset)
            set_bandwidth(None, new_bandwidth_val)
            with cur_app.app_context():
                current_app.logger.warning("Set bandwidth to %dkbps for %d millisecs" % (new_bandwidth_val, new_bandwidth_time))
            if bandwidth_timerobj.timer and bandwidth_timerobj.timer.is_alive():
                bandwidth_timerobj.timer.cancel()
            bandwidth_timerobj.timer = Timer(new_bandwidth_time / 1000.0, check_bandwidth_preseting, (cur_app, cache, bandwidth_timerobj))
            bandwidth_timerobj.timer.start()
    else:
        with cur_app.app_context():
            if bandwidth_timerobj.timer and bandwidth_timerobj.timer.is_alive():
                bandwidth_timerobj.timer.cancel()
                current_app.logger.warning("cancel timer")
            current_app.logger.warning("remove bandwidth limitation")
        set_bandwidth(None, -1)
        cache.set("simulation_task_running", -1)
    return

def vmaf_worker(params):
    try:
        if len(params) < 9:
            return
        if(params[2]=='true'):
            ref_scan_type = ' --ref-scan-type interlaced'
        else:
            ref_scan_type = ''
        if(params[3]=='true'):
            dis_scan_type = ' --dis-scan-type interlaced'
        else:
            dis_scan_type = ''
        if(params[4]=='true'):
            model = ' --phone-model '
        else:
            model = ' '
        if(params[7]==''):
            subsample = 25
        else:
            subsample = params[7]
        json_name = os.path.splitext(params[1])[0]+'.json'
        log_name = os.path.splitext(params[1])[0]+'.vmaflog'
        ffmpegcmd = 'ffmpeglibvmaf 1920 1080 '+params[0]+' '+params[1]+' --out-fmt json'+ref_scan_type+dis_scan_type+model+" --ref-start-end '"+params[5]+"' --dis-start-end '"+params[6]+"' --pool harmonic_mean --subsample "+str(subsample)+' 2>'+log_name+' >'+json_name
        print(ffmpegcmd)
        ret = subprocess.call(ffmpegcmd,shell = True)
    finally:
        cur_app = params[-1]
        tid = params[-2]
        print('calculate completed: %s. updated tid = %d to completed' % (params[1], tid))
        with cur_app.app_context():
            VMAFTaskModel.query.filter_by(tid=tid).update({'completedat':datetime.datetime.utcnow()})
            db.session.commit()

def stop_vmaf_calc(video_path):
    for proc in psutil.process_iter():
        if proc.name() == 'ffmpeg':
            for arg in proc.cmdline():
                if arg.rfind(video_path) >= 0 and arg.rfind('libvmaf=') >= 0:
                    print("Kiling %s.." % proc.cmdline())
                    proc.kill()
                    break;

def clear_running_vmaf_calc():
    VMAFTaskModel.query.filter(VMAFTaskModel.completedat == None).delete()
    db.session.commit()

def return_img_raw(img_local_path):
    img_stream = ''
    if(os.path.exists(img_local_path)):
        with open(img_local_path, 'rb') as img_f:
            img_stream = img_f.read()
        return img_stream
    else:
        current_app.logger.error('frame image does not exist')
        return "no img"

############################## Create App ##############################
Base = declarative_base()
stream = api.namespace('streaming', description='Streaming Evaluation')
statistic = api.namespace('statistic',description='Video Statistics')
calculate = api.namespace('calculate',description='Calculate Vmaf Score')
compare = api.namespace('compare',description='Compare Video Quality')
db.create_all()
service_init()

##############################  Web  ##############################


def partial_response(path, start, end=None):
    file_size = os.path.getsize(path)

    # Determine (end, length)
    if end is None:
        end = start + BUFF_SIZE - 1
    end = min(end, file_size - 1)
    end = min(end, start + BUFF_SIZE - 1)
    length = end - start + 1

    # Read file
    with open(path, 'rb') as fd:
        fd.seek(start)
        bytes = fd.read(length)
    assert len(bytes) == length

    response = Response(
        bytes,
        206,
        mimetype = mimetypes.guess_type(path)[0],
        direct_passthrough = True,
    )
    response.headers.add(
        'Content-Range', 'bytes {0}-{1}/{2}'.format(
            start, end, file_size,
        ),
    )
    response.headers.add(
        'Accept-Ranges', 'bytes'
    )
    return response

def get_range(request):
    range = request.headers.get('Range')
    m = re.match('bytes=(?P<start>\d+)-(?P<end>\d+)?', range)
    if m:
        start = m.group('start')
        end = m.group('end')
        start = int(start)
        if end is not None:
            end = int(end)
        return start, end
    else:
        return 0, None

@app.route('/')
def index():
    return redirect('/view/index.html')

@app.route('/view/streaming')
def view_streaming():
    return redirect('/view/index.html?page=streaming&tab=preset')

@app.route('/view/streaming/task')
def view_streaming_task():
    return redirect('/view/index.html?page=streaming&tab=task')

@app.route('/view/streaming/task/<int:id>')
def view_streaming_task_id(id):
    return redirect('/view/index.html?page=streaming&tab=task&id=' + str(id))

@app.route('/view/compare/asset')
def view_compare_asset():
    return redirect('/view/index.html?page=compare&chooseby=asset')

@app.route('/view/compare/asset/<int:id>')
def view_compare_asset_id(id):
    return redirect('/view/index.html?page=compare&chooseby=asset&id='+str(id))

@app.route('/files/<path:filename>')
def files_static(filename):
    print(os.path.join(DEFAULT_VIDEO_ROOT, filename))
    return send_from_directory(os.path.join(DEFAULT_VIDEO_ROOT, os.path.dirname(filename)), os.path.basename(filename))

@app.route('/static/<path:filename>')
def custom_static(filename):
    return send_from_directory(os.path.join(os.path.dirname(__file__), '..', 'static'), filename)

# Custom static data
@app.route('/view/<path:filename>')
def custom_view(filename):
    return send_from_directory(os.path.join(os.path.dirname(__file__), '..', 'dist'), filename)

@app.route('/streamingdata',methods=['POST','GET'])
def get_streaming_data():
    streaming_data = {}
    bandwidth_estimation = []
    actual_bandwidth = []
    buffer_length = []
    video_layer = []
    memory = []
    cpu = []
    playing = []
    rebuffering = []
    player_state = []
    for i in range(50):
        bandwidth_estimation += [{"time":i,"value":i*10/5}]
        actual_bandwidth += [{"time":i,"value":i*10/5+0.2}]
        video_layer += [{"time":i,"value":i*10/5+0.4}]
        buffer_length += [{"time":i,"value":random.randint(0,1)}]
        memory += [{"time":i,"value":random.randint(0,100)}]
        cpu += [{"time":i,"value":random.randint(0,100)}]
        if(i%10==0):
            playing += [{"time":i,"value":1}]
        else:
            playing += [{"time":i,"value":0}]
        if(i%8==0):
            rebuffering += [{"time":i,"value":1}]
        else:
            rebuffering += [{"time":i,"value":0}]
        if(i%10==0):
            player_state += [{"time":i,"value":'playing'}]
        elif(i%8==0):
            player_state += [{"time":i,"value":'rebuffering'}]
        else:
            player_state += [{"time":i,"value":'others'}]

    streaming_data["bandwidth_estimation"] = bandwidth_estimation
    streaming_data["actual_bandwidth"] = actual_bandwidth
    streaming_data["video_layer"] = video_layer
    streaming_data["buffer_length"] = buffer_length
    streaming_data["memory"] = memory
    streaming_data["cpu"] = cpu
    streaming_data["playing"] = playing
    streaming_data["rebuffering"] = rebuffering
    streaming_data["player_state"] = player_state
    return json.dumps(streaming_data)

asset_path_file_post_parser = reqparse.RequestParser()
asset_path_file_post_parser.add_argument('assetfilefolder')
@compare.route('/assetpath2file')
class AssetPath2File(Resource):
    # /loadassetfile
    @api.expect(asset_path_file_post_parser)
    def post(self):
        all_files = []
        args = asset_path_file_post_parser.parse_args(request)
        video_dir = args.assetfilefolder
        if(os.path.exists(video_dir)==False):
            return checked_return(1,'path does not exist','')
        vmaf_format = '*.json'
        files = os.listdir(video_dir)
        for f in files:
            f_path = video_dir + f
            if(fnmatch.fnmatch(f_path, vmaf_format)):
                # only support cppvmaf json
                # if(f_path.endswith("cppphone.json") or f_path.endswith("cpptv.json")):
                if(f.endswith("60sec.json") or f.endswith("ladder.json")):
                    continue
                else:
                    all_files += [f+',']
        if(all_files==[]):
            return checked_return(0,'OK','')
        return checked_return(0,'OK',"".join(all_files))

asset_file_post_parser = reqparse.RequestParser()
asset_file_post_parser.add_argument('changetype')
asset_file_post_parser.add_argument('assetedfiles')
asset_file_post_parser.add_argument('assetname')
asset_file_post_parser.add_argument('assetfilefolder')

asset_file_delete_parser = reqparse.RequestParser()
asset_file_delete_parser.add_argument('assetname')
@compare.route('/assetfiles')
class AssetFiles(Resource):
    # /getassetfiles change vue
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in AssetModel.query.all()])
        
    # /saveassetfile 
    @api.expect(asset_file_post_parser)
    def post(self):
        args = asset_file_post_parser.parse_args(request)
        changetype = args.changetype
        asseted_files = args.assetedfiles
        asset_name = args.assetname
        asset_file_folder = args.assetfilefolder
        if(changetype=='new'):
            asset = AssetModel(assetname = asset_name,assetfiles=asseted_files,assetfilefolder=asset_file_folder)
            db.session.add(asset)
            db.session.commit()
        if(changetype=='edit'):
            asset = AssetModel.query.get(asset_name)
            setattr(asset,'assetfiles',asseted_files)
            setattr(asset,'assetfilefolder',asset_file_folder)
            db.session.commit()
        return checked_return(0,'OK',args)
    
    # /deleteassetfile
    @api.expect(asset_file_delete_parser)
    def delete(self):
        args = asset_file_delete_parser.parse_args(request)
        asset_name = args.assetname
        asset = AssetModel.query.get(asset_name)
        db.session.delete(asset)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'asset delete error.' if ret else 'OK', args.assetname)

asset_file_path_post_parser = reqparse.RequestParser()
asset_file_path_post_parser.add_argument('assetname')
@compare.route('/assetfile2path')
class AssetFile2Path(Resource):
    # /assetfilepath
    @api.expect(asset_file_path_post_parser)
    def post(self):
        args = asset_file_path_post_parser.parse_args(request)
        asset = AssetModel.query.get(args.assetname)
        asset_file_folder = asset.assetfilefolder
        return checked_return(0,'OK',str(asset_file_folder))

@compare.route('/video/<string:video_file>')
class Video(Resource):
    def get(self,video_file):
        video_split = video_file.split('&')
        if(len(video_split)==1):
            video_name = os.path.splitext(video_split[0])[0]
            # get_type=video_file.split('&')[0]
            video_config = ConfigModel.query.get('videoroot')
            video_path = str(video_config.value)
            # video_path = get_video_root()
            # video_path=json.loads(video_path)['value']
        if(len(video_split)==2):
            video_name = os.path.splitext(video_split[1])[0]
            json_name = video_name +'.json'

            file_root = video_split[0]
            asset = AssetModel.query.get(file_root)

            folder_list = asset.assetfilefolder.split(',')
            json_list = asset.assetfiles.split(',')
            video_path = folder_list[json_list.index(json_name)]

        path = get_video_by_name(os.path.join(video_path, video_name))
        start, end = get_range(request)
        print(start, end, path, os.path.join(video_path, video_name))

        if(os.path.isfile(path)):
            return partial_response(path, start, end)
        else:
            current_app.logger.error('can not find video:'+video_name)
        return 'video not found.'

@compare.route('/image/<string:img_url>')
class Image(Resource):
    def get(self,img_url):
        file_split = img_url.split('&')
        if(len(file_split)==2):
            video_id = os.path.splitext(file_split[0])[0]
            time_sec = file_split[1]
            video_config = ConfigModel.query.get('videoroot')
            video_path = video_config.value
        if(len(file_split)==3):
            file_root = file_split[0]
            video_id = file_split[1]
            time_sec = file_split[2]

            json_name = video_id + '.json'

            asset = AssetModel.query.get(file_root)
            folder_list = asset.assetfilefolder.split(',')
            json_list = asset.assetfiles.split(',')

            video_path = folder_list[json_list.index(json_name)]

        input_video = get_video_by_name(os.path.join(video_path, video_id))

        if os.path.isfile(input_video):
            dst_jpg = tempfile.mkdtemp()+'.jpg'
            dst_jpg = os.path.split(dst_jpg)[1]
            try:
                ffmpeg_cmd = 'ffmpeg -hide_banner -nostdin -v warning -ss {time_sec} -i {input_video} -vframes 1 -qscale:v 2 {dst_jpg} -y'.format(
                    input_video = input_video,
                    time_sec = time_sec,
                    dst_jpg = dst_jpg
                )
                print(ffmpeg_cmd)
                subprocess.call(ffmpeg_cmd, shell=True)
                t = Timer(10, clean_temp_image, ([dst_jpg]))
                t.start()
                return send_file(dst_jpg, mimetype='image/jpeg')
            except:
                current_app.logger.error('fail to get frame image.')
        else:
                print(input_video)
                current_app.logger.error('video file not found.')
        return 'video not found.'

file_root_put_parser = reqparse.RequestParser()
file_root_put_parser.add_argument('fileroot')
@compare.route('/fileroot')
class FileRoot(Resource):
    # /fileroot change vue
    def get(self):
        fileroot = ConfigModel.query.get('videoroot')
        return checked_return(0, 'OK', fileroot.value if fileroot else DEFAULT_VIDEO_ROOT)

    # /changeroot
    @api.expect(file_root_put_parser)
    def put(self):
        fileroot = file_root_put_parser.parse_args(request).fileroot
        fileroot = "" if not fileroot else fileroot.strip()
        if(os.path.exists(fileroot)==False):
            return checked_return(1, 'path does not exist', '')
        config = ConfigModel.query.get('videoroot')
        if config is None:
            config_add = ConfigModel(key = 'videoroot', value = 'fileroot')
            db.session.add(config_add)
            db.session.commit()
            ret = 0
            return checked_return(ret, 'add file root error.' if ret else 'OK', config_add.as_dict())
        else:
            setattr(config,'value',fileroot)
            db.session.commit()
            ret = 0
            return checked_return(ret, 'change file root error.' if ret else 'OK', config.as_dict())

compare_score_put_parser = reqparse.RequestParser()
compare_score_put_parser.add_argument('type')
compare_score_put_parser.add_argument('name')
compare_score_put_parser.add_argument('checkednames')
@compare.route('/scorefiles')
class ScoreFiles(Resource):
    def get(self):
        all_files = []
        video_config = ConfigModel.query.get('videoroot')
        if(video_config != None):
            video_dir = video_config.value
            vmaf_format = '*.json'
            if os.path.exists(video_dir):
                files = os.listdir(video_dir)
                for f in files:
                    f_path = os.path.join(video_dir, f)
                    if(fnmatch.fnmatch(f_path, vmaf_format)):
                        if(f.endswith("ladder.json")):
                            continue
                        else:
                            all_files += [f]
            return checked_return(0, 'OK', all_files)
        else:
            return checked_return(0, 'OK', '')

    @api.expect(compare_score_put_parser)
    def post(self):
        args = compare_score_put_parser.parse_args(request)
        drawtype = args.type
        if(drawtype=="byremotedir"):
            video_config = ConfigModel.query.get('videoroot')
            if(video_config==None):
                return checked_return(1,'file path does not exist','')
            else:
                video_dir = video_config.value
        if(drawtype=="byassetid"):
            asset = AssetModel.query.get(args.name)
            if not asset:
                return checked_return(1,  'Ono such asset exist', '')     
            video_folders = asset.assetfilefolder
            video_folders = video_folders.split(',')
            video_files = asset.assetfiles
            video_files = video_files.split(',')
        v_mean = [] # average socre
        h_mean = [] # harmonic mean of scores
        data_vmaf = []
        data_psnr = []
        data_ssim = []
        data_ms_ssim = []
        mp4_names = str("".join(args.checkednames))
        # print(request.form.get('fred'))
        mp4_names = mp4_names.split(',')
        source_list = []
        num = 0
        for j in range(len(mp4_names)):
            # get name of checked files
            mp4_name=mp4_names[j]
            if(drawtype=="byassetid"):
                item_index = video_files.index(mp4_name)
                video_dir = str(video_folders[item_index])
                file_path = os.path.join(video_dir, mp4_name)
                print(video_folders, video_files, item_index)
            if(drawtype=="byremotedir"):
                file_path = os.path.join(video_dir, mp4_name)
            if(os.path.exists(file_path)):
                with open(file_path) as d:
                    load_dict=json.load(d)
            else:
                if(os.path.exists(video_dir)==False):
                    return checked_return(1,"Error:path %s does not exist" % video_dir,'')
                return checked_return(1,"Error:file %s does not exist" % file_path,'')    

            try:
                frames=load_dict['frames']
                source_list.append(frames)
                if num == 0:
                    num = len(frames)
                else:
                    if abs(num-len(frames)) > num * 0.1:
                        return checked_return(1,"Error:files have different number of points: {} and {}".format(num, len(frames)),'')
                    else:
                        num = min(num, len(frames))
            except:
                current_app.logger.error("score file has wrong structure:"+str(file_path))
                return checked_return(1,"Error:wrong file structure",'')
            
        for frames in source_list:
            flag_psnr=0
            flag_ssim=0
            flag_vmaf=0
            flag_ms_ssim=0  

            flag_vmaf=1   # consider pyscore file only contain vmaf scores
            if('PSNR_score' in frames[0]):
                flag_psnr=1
            if('SSIM_score' in frames[0]):
                flag_ssim=1
            

            v_sum=0
            h_sum=0
            flag=0 # when there exists any score equals 0, flag equals 1
        # vmaf
            if(flag_vmaf==1):
                for i in range(num):
                    vmaf_score=frames[i]['VMAF_score']
                    data_vmaf+=[vmaf_score]
                    v_sum+=vmaf_score
                    if(vmaf_score==0):
                        flag=1
                    else:
                        h_sum=h_sum+1/vmaf_score
                v_mean+=[v_sum/num]
                if(flag==1):
                    h_mean+=[0]
                else:
                    h_mean+=[num/h_sum]
            else:
                for i in range(num):
                    data_vmaf+=[101]
        # psnr
            if(flag_psnr==1):
                for i in range(num):
                    data_psnr+=[frames[i]['PSNR_score']]
            else:
                for i in range(num):
                    data_psnr+=[101]
        # ssim
            if(flag_ssim==1):
                for i in range(num):
                    data_ssim+=[frames[i]['SSIM_score']]
            else:
                for i in range(num):
                    data_ssim+=[101]
        # ms_ssim
            if(flag_ms_ssim==1):
                for i in range(num):
                    data_ms_ssim+=[frames[i]['metrics']['ms_ssim']]
            else:
                for i in range(num):
                    data_ms_ssim+=[101]

        scores={}
        scores["vmaf"]=data_vmaf
        scores['psnr']=data_psnr
        scores['ssim']=data_ssim
        scores['ms_ssim']=data_ms_ssim
        scores['v_mean']=v_mean
        scores['h_mean']=h_mean

        return checked_return(0,'get point score successfully',json.dumps(scores))

running_task_post_parser=reqparse.RequestParser()
running_task_post_parser.add_argument('ffmpeginfo')
@calculate.route('/running')
class RunningTask(Resource):
    #/loadrunningtask need to change vue code
    def get(self):
        return checked_return(0, 'OK', [x.as_json() for x in VMAFTaskModel.query.filter(VMAFTaskModel.completedat == None).all()])

    #/ffmpegrun
    @api.expect(running_task_post_parser)
    def post(self):
        args = running_task_post_parser.parse_args(request)
        infoarray = args.ffmpeginfo.split('&')
        file_source = infoarray[0]
        file_transcoded = infoarray[1]

        while True:
            task = VMAFTaskModel.query.filter(VMAFTaskModel.transcodedvideo == file_transcoded, VMAFTaskModel.completedat == None).first()
            if task == None:
                break;
                stop_vmaf_calc(file_transcoded)
                db.session.delete(task)
                db.session.commit()

        running_task = VMAFTaskModel(sourcevideo=file_source, transcodedvideo=file_transcoded)
        db.session.add(running_task)
        db.session.commit()

        infoarray.append(running_task.tid)
        work_params = list(infoarray)
        work_params.append(app)
        t = threading.Thread(target=vmaf_worker, args=(work_params,))
        threads.append(t)
        t.start()
        return checked_return(0, 'OK', infoarray)

task_history_delete_parser=reqparse.RequestParser()
task_history_delete_parser.add_argument('videoname')
task_history_delete_parser.add_argument('num')
@calculate.route('/history')
class TaskHistory(Resource):
    #/loadhistory change vue
    def get(self):
        return checked_return(0, 'OK', [x.as_json() for x in VMAFTaskModel.query.filter(VMAFTaskModel.completedat != None).all()])

    #/deleteone /deletehistory change vue
    @api.expect(task_history_delete_parser)
    def delete(self):
        args=task_history_delete_parser.parse_args(request)
        if(args.num=='all'):
            VMAFTaskModel.query.filter(VMAFTaskModel.completedat != None).delete()
            db.session.commit()
            ret = 0
            return checked_return(ret, 'all task history delete error.' if ret else 'OK', 'all history')
        else:
            VMAFTaskModel.query.filter_by(transcodedvideo=args.videoname).delete()
            db.session.commit()
            ret = 0
            return checked_return(ret, 'task history delete error.' if ret else 'OK', args.videoname)

    # def post(self,infoarray):
    #     history=TaskHistoryModel.query.get(infoarray[1])
    #     if(history==None):
    #         history_add=TaskHistoryModel(sourcevideo=infoarray[0],transcodedvideo=infoarray[1],inserttime=datetime.datetime.now().strftime("%Y.%m.%d-%H:%M:%S"))
    #         print('saving history to database')
    #         db.session.add(history_add)
    #         db.session.commit()
    #         ret=0
    #         # return checked_return(ret, 'save history error.' if ret else 'OK', history_add.as_dict())
    #         return 'success'
    #     else:
    #         setattr(history,'sourcevideo',infoarray[0])
    #         setattr(history,'transcodedvideo',infoarray[1])
    #         setattr(history,'inserttime',datetime.datetime.now().strftime("%Y.%m.%d-%H:%M:%S"))
    #         print('update calculating history')
    #         db.session.commit()
    #         ret=0
    #         # return checked_return(ret, 'update history error.' if ret else 'OK', history.as_dict())
    #         return 'sucess'


log_file_post_parser=reqparse.RequestParser()
log_file_post_parser.add_argument('logname')
@calculate.route('/logfile')
class LogFile(Resource):
    # /logfile change vue
    @api.expect(log_file_post_parser)
    def post(self):
        logname=log_file_post_parser.parse_args(request).logname
        logname=os.path.splitext(logname)[0]+'.vmaflog'
        print(logname)
        if(os.path.exists(logname)):
            return send_from_directory(os.path.dirname(logname),os.path.basename(logname),as_attachment=True)
        else:
            return ''

@statistic.route('/count')
class Count(Resource):
    # /gettagstatistic need to change vue code
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in TagStatisticModel.query.all()])
    
    # @api.expect(update_tag_statistic_parser)
    #/refreshtagstatistic
    def put(self):
        shows=TagModel.query.distinct(TagModel.show).all()
        genres=TagModel.query.distinct(TagModel.genre).all()
        channels=TagModel.query.distinct(TagModel.channel).all()
        types=TagModel.query.distinct(TagModel.video_type).all()
        show_name=''
        for row in shows:
            if(show_name==''):
                show_name=row.show
            else:
                show_name=show_name+','+row.show
        genre_name=''
        for row in genres:
            if(genre_name==''):
                genre_name=row.genre
            else:
                genre_name=genre_name+','+row.genre
        channel_name=''
        for row in channels:
            if(channel_name==''):
                channel_name=row.channel
            else:
                channel_name=channel_name+','+row.channel
        type_name=''
        for row in types:
            if(type_name==''):
                type_name=row.video_type
            else:
                type_name=type_name+','+row.video_type

        show_statistic=TagStatisticModel.query.get('show')
        setattr(show_statistic,'names',show_name)
        setattr(show_statistic,'count',len(shows))
        genre_statistic=TagStatisticModel.query.get('genre')
        setattr(genre_statistic,'names',genre_name)
        setattr(genre_statistic,'count',len(genres))
        channel_statistic=TagStatisticModel.query.get('channel')
        setattr(channel_statistic,'names',channel_name)
        setattr(channel_statistic,'count',len(channels))
        type_statistic=TagStatisticModel.query.get('type')
        setattr(type_statistic,'names',type_name)
        setattr(type_statistic,'count',len(types))
        db.session.commit()
        msg=show_name+'+'+genre_name+'+'+channel_name+'+'+type_name+'&'+str(len(shows))+'+'+str(len(genres))+'+'+str(len(channels))+'+'+str(len(types))
        return checked_return(0, 'OK', msg)


search_video_parser=reqparse.RequestParser()
search_video_parser.add_argument('show',location='form',help='show type')
search_video_parser.add_argument('genre',location='form',help='genre type')
search_video_parser.add_argument('channel',location='form',help='channel type')
search_video_parser.add_argument('video_type',location='form',help='video type')
search_video_parser.add_argument('height',location='form',help='video height')

@statistic.route('/videodata')
class VideoData(Resource):
    @api.expect(search_video_parser)
    # /searchvideo
    def post(self):
        video_condition=search_video_parser.parse_args(request)
        show_type=video_condition.get('show').split(',')
        genre_type=video_condition.get('genre').split(',')
        channel_type=video_condition.get('channel').split(',')
        video_type=video_condition.get('video_type').split(',')
        video_height=video_condition.get('height').split(',')
        tags=[]
        for ashow in show_type:
            for agenre in genre_type:
                for achannel in channel_type:
                    for atype in video_type:
                        for aheight in video_height:
                            tags=tags+TagModel.query.filter(TagModel.show==ashow,TagModel.genre==agenre,TagModel.channel==achannel,TagModel.video_type==atype,TagModel.height==aheight).all()
        # tags=TagModel.query.filter(or_(TagModel.show==show_type[0],TagModel.show==show_type[1])).all()
        vmaf_sum=0
        ssim_sum=0
        peak_sum=0
        ave_sum=0
        num=0
        vmaf=[]
        ssim=[]
        peak=[]
        ave=[]
        for row in tags:
            num=num+1
            vmaf_sum=vmaf_sum+row.vmaf
            ssim_sum=ssim_sum+row.ssim
            peak_sum=peak_sum+row.peak_bitrate
            ave_sum=ave_sum+row.average_bitrate
            vmaf+=[row.vmaf]
            ssim+=[row.ssim]
            peak+=[row.peak_bitrate]
            ave+=[row.average_bitrate]
        if(num==0):
            msg='0&0&0&0&0&0&0&0&0&0&0&0&0'
        else:
            vmaf_mean=vmaf_sum/num
            ssim_mean=ssim_sum/num
            peak_mean=peak_sum/num
            ave_mean=ave_sum/num
            vmaf_min=min(vmaf)
            vmaf_max=max(vmaf)
            ssim_min=min(ssim)
            ssim_max=max(ssim)
            peak_min=min(peak)
            peak_max=max(peak)
            ave_min=min(ave)
            ave_max=max(ave)
            msg=str(vmaf_mean)+'&'+str(vmaf_min)+'&'+str(vmaf_max)+'&'+str(ssim_mean)+'&'+str(ssim_min)+'&'+str(ssim_max)+'&'+str(peak_mean)+'&'+str(peak_min)+'&'+str(peak_max)+'&'+str(ave_mean)+'&'+str(ave_min)+'&'+str(ave_max)+'&'+str(num)
        return checked_return(0, 'OK', msg)


user_tag_delete_parser=reqparse.RequestParser()
user_tag_delete_parser.add_argument('id',location='form',help='user tag id')

user_tag_post_parser=reqparse.RequestParser()
user_tag_post_parser.add_argument('name',location='form',help='user tag name')
user_tag_post_parser.add_argument('show',location='form',help='shows in user tag')
user_tag_post_parser.add_argument('genre',location='form',help='genres in user tag')
user_tag_post_parser.add_argument('channel',location='form',help='channels in user tag')
user_tag_post_parser.add_argument('video_type',location='form',help='video types in user tag')
user_tag_post_parser.add_argument('height',location='form',help='video heights in user tag')
user_tag_post_parser.add_argument('vmaf',location='form',help='mean vmaf score')
user_tag_post_parser.add_argument('minvmaf',location='form',help='min vmaf score')
user_tag_post_parser.add_argument('maxvmaf',location='form',help='max vmaf score')
user_tag_post_parser.add_argument('ssim',location='form',help='mean ssim score')
user_tag_post_parser.add_argument('minssim',location='form',help='min ssim score')
user_tag_post_parser.add_argument('maxssim',location='form',help='max ssim score')
user_tag_post_parser.add_argument('peak_bitrate',location='form',help='mean peak bitrate')
user_tag_post_parser.add_argument('minpeak',location='form',help='min peak bitrate')
user_tag_post_parser.add_argument('maxpeak',location='form',help='max peak bitrate')
user_tag_post_parser.add_argument('average_bitrate',location='form',help='mean average bitrate')
user_tag_post_parser.add_argument('minave',location='form',help='min average bitrate')
user_tag_post_parser.add_argument('maxave',location='form',help='max average bitrate')
user_tag_post_parser.add_argument('video_number',location='form',help='video number in user tag')
@statistic.route('/usertag')
class UserTag(Resource):
    # /loadtags need to change vue code
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in UserTagModel.query.all()])

    #/deletetag need to change vue code
    @api.expect(user_tag_delete_parser)
    def delete(self):
        args=user_tag_delete_parser.parse_args(request)
        print(args.id)
        user_tag=UserTagModel.query.get(args.id)
        db.session.delete(user_tag)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'user tag delete error.' if ret else 'OK', args.id)
    
    #/savetag need to change vue code
    @api.expect(user_tag_post_parser)
    def post(self):
        args = user_tag_post_parser.parse_args(request)
        user_tag = UserTagModel(**args)
        db.session.add(user_tag)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'user tag save error.' if ret else 'OK', user_tag.as_dict())


visualize_post_parser=reqparse.RequestParser()
visualize_post_parser.add_argument('usertags',location='form',help='user tag names to visualize')
@statistic.route('/visualize')
class VisualizeStatistic(Resource):
    #/visualize
    @api.expect(visualize_post_parser)
    def post(self):
        args = visualize_post_parser.parse_args(request)
        usertags=args.usertags.split(',')
        # database=os.path.join(DATABASEPATH,'./usertag.db')
        # engine=create_engine(database)
        # Base.metadata.create_all(engine)
        # DBSession=sessionmaker(bind=engine)
        # sqlitedb=DBSession()
        usertagsstr=''
        meanvmaf=''
        minvmaf=''
        maxvmaf=''
        meanssim=''
        minssim=''
        maxssim=''
        peak=''
        minpeak=''
        maxpeak=''
        ave=''
        minave=''
        maxave=''
        videonum=''
        for tagname in usertags:
            if(usertagsstr==''):
                usertagsstr=str(tagname)
            else:
                usertagsstr=usertagsstr+'+'+str(tagname)
        for tagname in usertags:
            tag=UserTagModel.query.filter(UserTagModel.name==tagname).first()
            print(tag)
            if(meanvmaf==''):
                meanvmaf=str(tag.vmaf)
                minvmaf=str(tag.minvmaf)
                maxvmaf=str(tag.maxvmaf)
                meanssim=str(tag.ssim)
                minssim=str(tag.minssim)
                maxssim=str(tag.maxssim)
                peak=str(tag.peak_bitrate)
                minpeak=str(tag.minpeak)
                maxpeak=str(tag.maxpeak)
                ave=str(tag.average_bitrate)
                minave=str(tag.minave)
                maxave=str(tag.maxave)
                videonum=str(tag.video_number)
            else:
                meanvmaf=meanvmaf+'+'+str(tag.vmaf)
                minvmaf=minvmaf+'+'+str(tag.minvmaf)
                maxvmaf=maxvmaf+'+'+str(tag.maxvmaf)
                meanssim=meanssim+'+'+str(tag.ssim)
                minssim=minssim+'+'+str(tag.minssim)
                maxssim=maxssim+'+'+str(tag.maxssim)
                peak=peak+'+'+str(tag.peak_bitrate)
                minpeak=minpeak+'+'+str(tag.minpeak)
                maxpeak=maxpeak+'+'+str(tag.maxpeak)            
                ave=ave+'+'+str(tag.average_bitrate) 
                minave=minave+'+'+str(tag.minave)
                maxave=maxave+'+'+str(tag.maxave)
                videonum=videonum+'+'+str(tag.video_number)
        msg=usertagsstr+'&'+meanvmaf+'&'+minvmaf+'&'+maxvmaf+'&'+meanssim+'&'+minssim+'&'+maxssim+'&'+peak+'&'+minpeak+'&'+maxpeak+'&'+ave+'&'+minave+'&'+maxave+'&'+videonum
        return checked_return(0,'OK',msg)

bandwidth_ctr_parser = reqparse.RequestParser()
bandwidth_ctr_parser.add_argument('bandwidth', type=int, required=True, location='form', help='Rate in kbps')
bandwidth_ctr_parser.add_argument('device', location='form')
@stream.route('/bandwidth/control')
class BandwidthControlRest(Resource):
    def get(self):
        result = {"network_device": g_config.get("network_device"), "running_task_id": g_config.get_int("simulation_task_running"), "server_bandwidth": g_config.get_int("server_bandwidth"), "bandwidth_preset": g_config.get("bandwidth_preset")}
        return checked_return(0, "OK", result)

    @api.expect(bandwidth_ctr_parser)
    def put(self):
        args = bandwidth_ctr_parser.parse_args(request)
        ret = set_bandwidth(args.device, args.bandwidth)
        return checked_return(ret, 'bandwidth setting error.' if ret else 'OK', args.bandwidth)

bandwidth_preset_parser = reqparse.RequestParser()
bandwidth_preset_parser.add_argument('bandwidth_preset', required=True, location='form', help=common_list_help_str)
bandwidth_preset_parser.add_argument('preset_name', required=True, location='form', help="Network preset name")

bandwidth_preset_update_parser = bandwidth_preset_parser.copy()
bandwidth_preset_update_parser.replace_argument('bandwidth_preset', location='form', help=common_list_help_str)
bandwidth_preset_update_parser.replace_argument('preset_name', location='form', help="Network preset name")
bandwidth_preset_update_parser.add_argument('id', type=int, location='form', required=True)

bandwidth_preset_delelte_parser = reqparse.RequestParser()
bandwidth_preset_delelte_parser.add_argument('id', type=int, location='form', required=True)

@stream.route('/bandwidth/preset/<int:preset_id>')
class BandwidthPresetOptRest(Resource):
    def get(self, preset_id):
        preset = BandwidthPresetModel.query.get(preset_id)
        if not preset:
            return checked_return(-1, 'item not found', preset_id)
        result = preset.as_dict()
        return checked_return(0, 'OK', result)

@stream.route('/bandwidth/preset')
class BandwidthPresetRest(Resource):
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in BandwidthPresetModel.query.all()])

    @api.expect(bandwidth_preset_parser)
    def post(self):
        args = bandwidth_preset_parser.parse_args(request)
        preset = BandwidthPresetModel(**args)
        db.session.add(preset)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'bandwidth preset save error.' if ret else 'OK', preset.as_dict())

    @api.expect(bandwidth_preset_update_parser)
    def put(self):
        args = bandwidth_preset_update_parser.parse_args(request)
        preset = BandwidthPresetModel.query.get(args.id)
        if not preset:
            return checked_return(-1, 'item not found', args.id)

        for item in args:
            if hasattr(preset, item) and args[item] is not None:
                setattr(preset, item, args[item])
        db.session.commit()
        ret = 0
        return checked_return(ret, 'bandwidth preset save error.' if ret else 'OK', preset.as_dict())

    @api.expect(bandwidth_preset_delelte_parser)
    def delete(self):
        args = bandwidth_preset_delelte_parser.parse_args(request)
        preset = BandwidthPresetModel.query.get(args.id)
        db.session.delete(preset)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'bandwidth preset delete error.' if ret else 'OK', args.id)

simulation_sample_parser = reqparse.RequestParser()
simulation_sample_parser.add_argument('ad_breaks', required=True, location='form', help=common_list_help_str)
simulation_sample_parser.add_argument('content_stream', required=True, location='form', help="Url for main video stream")
simulation_sample_parser.add_argument('sample_name', required=True, location='form', help="Video sample name")

simulation_sample_update_parser = simulation_sample_parser.copy()
simulation_sample_update_parser.add_argument('ad_breaks', required=True, location='form', help=common_list_help_str)
simulation_sample_update_parser.add_argument('content_stream', required=True, location='form', help="Url for main video stream")
simulation_sample_update_parser.add_argument('sample_name', required=True, location='form', help="Video sample name")
simulation_sample_update_parser.add_argument('id', type=int, location='form', required=True)

simulation_sample_delelte_parser = reqparse.RequestParser()
simulation_sample_delelte_parser.add_argument('id', type=int, location='form', required=True)
@stream.route('/simulation/sample')
class SimulationSampleRest(Resource):
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in SimulationSampleModel.query.all()])

    @api.expect(simulation_sample_parser)
    def post(self):
        args = simulation_sample_parser.parse_args(request)
        sample = SimulationSampleModel(**args)
        db.session.add(sample)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'simulation sample save error.' if ret else 'OK', sample.as_dict())

    @api.expect(simulation_sample_update_parser)
    def put(self):
        args = simulation_sample_update_parser.parse_args(request)
        sample = SimulationSampleModel.query.get(args.id)
        if not sample:
            return checked_return(-1, 'item not found', args.id)

        for item in args:
            if hasattr(sample, item) and args[item] is not None:
                setattr(sample, item, args[item])
        db.session.commit()
        ret = 0
        return checked_return(ret, 'simulation sample save error.' if ret else 'OK', sample.as_dict())

    @api.expect(simulation_sample_delelte_parser)
    def delete(self):
        args = simulation_sample_delelte_parser.parse_args(request)
        sample = SimulationSampleModel.query.get(args.id)
        if not sample:
            return checked_return(-1, 'item not found', args.id)
        db.session.delete(sample)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'simulation sample delete error.' if ret else 'OK', args.id)

task_set_parser=reqparse.RequestParser()
task_set_parser.add_argument('set_name',required=True, location='form', help="Task set name")
task_set_parser.add_argument('start_id',required=True, type=int,location='form', help="Task set start id")
task_set_parser.add_argument('end_id',required=True,type=int, location='form', help="Task set end id")
@stream.route('/simulation/taskset')
class TaskSetRest(Resource):
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in TaskSetModel.query.all()])

    @api.expect(task_set_parser)
    def post(self):
        args = task_set_parser.parse_args(request)
        taskset = TaskSetModel(**args)
        db.session.add(taskset)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'task set save error.' if ret else 'OK', taskset.as_dict())

run_task_set_parser=reqparse.RequestParser()
run_task_set_parser.add_argument('run_task_set_name',required=True, location='form', help="Run Task set name")
run_task_set_parser.add_argument('task_set',required=True, location='form', help="Task set name")
run_task_set_parser.add_argument('start_id',required=True, type=int,location='form', help="Run task set start id")
run_task_set_parser.add_argument('end_id',required=True,type=int, location='form', help="Run task set end id")
run_task_set_parser.add_argument('params',required=True, location='form', help="Run task set params")
@stream.route('/simulation/runtaskset')
class RunTaskSetRest(Resource):
    def get(self):
        return checked_return(0, 'OK', [x.as_dict() for x in RunTaskSetModel.query.all()])

    @api.expect(run_task_set_parser)
    def post(self):
        args = run_task_set_parser.parse_args(request)
        runtaskset = RunTaskSetModel(**args)
        db.session.add(runtaskset)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'run task set save error.' if ret else 'OK', runtaskset.as_dict())

run_task_set_post_parser=reqparse.RequestParser()
run_task_set_post_parser.add_argument('task_set',required=True, location='form', help="Task set name")
@stream.route('/simulation/selectruntaskset')
class SelectRunTaskSetRest(Resource):
    @api.expect(run_task_set_post_parser)
    def post(self):
        args=run_task_set_post_parser.parse_args(request)
        runtaskset=RunTaskSetModel.query.filter(RunTaskSetModel.task_set==args.task_set).all()
        ret=0
        taskdict=[]
        for i in range(len(runtaskset)):
            taskdict+=[runtaskset[i].as_dict()]
        return checked_return(ret, 'select run task set error.' if ret else 'OK', taskdict)

# run_task_set_qrcode_parser=reqparse.RequestParser()
# run_task_set_qrcode_parser.add_argument('params',required=True, location='form', help="Run task set params")
@stream.route('/simulation/runtaskset/qrcode/<string:params>')
class RunTaskSetQrcodeRest(Resource):
    # @api.expect(run_task_set_qrcode_parser)
    def get(self,params):
        # args=run_task_set_qrcode_parser.parse_args(request)
        # print(args.params)
        paramsint=params.split('+')
        print(params)
        bytes_io = io.BytesIO()
        qr = qrcode.QRCode(version=1, error_correction=qrcode.constants.ERROR_CORRECT_L, box_size=10, border=4)
        #qr.add_data('{"test_type": "range","start_task_id":'+ paramsint[0]+',"end_task_id":'+ paramsint[1]+',"params": {"ADAPTIVE_BITRATE_OPTION": '+paramsint[2]+',"ADAPTIVE_BITRATE_PARAMS": '+paramsint[3]+',"BANDWIDTH_ESTIMATION_OPTION":'+ paramsint[4]+'}}')
        qr.add_data('{"test_type": "range","start_task_id":'+ paramsint[0]+',"end_task_id":'+ paramsint[1]+',"params":{'+paramsint[2]+'}}')
        qr.make(fit=True)
        img = qr.make_image()
        img.save(bytes_io, 'PNG')
        bytes_io.seek(0)
        return send_file(bytes_io, mimetype='image/png')

simulation_task_parser = reqparse.RequestParser()
simulation_task_parser.add_argument('task_name', required=True, location='form', help="Simulation task name")
simulation_task_parser.add_argument('preset_name', required=True, location='form', help="Simulation preset name")
simulation_task_parser.add_argument('sample_name', required=True, location='form', help="Simulation sample name")
simulation_task_parser.add_argument('platform_id', type=int, required=True, location='form', help="Testing platform id, 0-web, 1-android, 2-iOS")
simulation_task_parser.add_argument('overall_time', type=int, required=True, location='form', help="Overall testing time in milliseconds")
simulation_task_parser.add_argument('startup_time', type=int, required=False, location='form', help="Startup time in milliseconds")
simulation_task_parser.add_argument('bandwidth_preset', required=True, location='form', help=common_list_help_str)
simulation_task_parser.add_argument('content_stream', required=True, location='form', help='Url for main video stream')
simulation_task_parser.add_argument('ad_breaks', required=True, location='form', help=common_list_help_str)
simulation_task_parser.add_argument('network_throughput', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('bandwidth_estimation', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('actual_bandwidth', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('buffer_length', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('layer_bitrate', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('download_bitrate', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('player_event', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('cpu_usage', location='form', help=common_list_help_str)
simulation_task_parser.add_argument('mem_usage', location='form', help=common_list_help_str)

simulation_task_update_parser = simulation_task_parser.copy()
simulation_task_update_parser.replace_argument('task_name', location='form', help="Simulation task name")
simulation_task_update_parser.replace_argument('preset_name', location='form', help="Simulation preset name")
simulation_task_update_parser.replace_argument('sample_name', location='form', help="Simulation sample name")
simulation_task_update_parser.replace_argument('platform_id', type=int, location='form', help="Testing platform id, 0-web, 1-android, 2-iOS")
simulation_task_update_parser.replace_argument('overall_time', type=int, location='form', help="Overall testing time in milliseconds")
simulation_task_update_parser.replace_argument('startup_time', type=int, location='form', help="Startup time in milliseconds")
simulation_task_update_parser.replace_argument('bandwidth_preset', location='form', help=common_list_help_str)
simulation_task_update_parser.replace_argument('content_stream', location='form', help='Url for main video stream')
simulation_task_update_parser.replace_argument('ad_breaks', location='form', help=common_list_help_str)
simulation_task_update_parser.add_argument('id', type=int, location='form', required=True)

simulation_task_delelte_parser = reqparse.RequestParser()
simulation_task_delelte_parser.add_argument('id', type=int, location='form', required=True)


@stream.route('/simulation/qrcode/<int:task_id>')
class SimulationQRCodeRest(Resource):
    def get(self, task_id):
        bytes_io = io.BytesIO()
        qr = qrcode.QRCode(version=1, error_correction=qrcode.constants.ERROR_CORRECT_L, box_size=10, border=4)
        qr.add_data('/streaming/simulation/task/%d' % task_id)
        qr.make(fit=True)
        img = qr.make_image()
        img.save(bytes_io, 'PNG')
        bytes_io.seek(0)
        return send_file(bytes_io, mimetype='image/png')

@stream.route('/simulation/task')
class SimulationTaskRest(Resource):
    def get(self):
        return checked_return(0, 'OK', [x.as_simple_dict() for x in SimulationTaskModel.query.all()])

    @api.expect(simulation_task_parser)
    def post(self):
        args = simulation_task_parser.parse_args(request)
        task = SimulationTaskModel(**args)
        db.session.add(task)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'simulation task save error.' if ret else 'OK', task.as_dict())

    @api.expect(simulation_task_update_parser)
    def put(self):
        args = simulation_task_update_parser.parse_args(request)
        task = SimulationTaskModel.query.get(args.id)
        if not task:
            return checked_return(-1, 'item not found', args.id)
        for item in args:
            if hasattr(task, item) and args[item] is not None:
                setattr(task, item, args[item])
        db.session.commit()
        ret = 0
        return checked_return(ret, 'simulation task save error.' if ret else 'OK', task.as_dict())

    @api.expect(simulation_task_delelte_parser)
    def delete(self):
        args = simulation_task_delelte_parser.parse_args(request)
        task = SimulationTaskModel.query.get(args.id)
        if not task:
            return checked_return(-1, 'item not found', args.id)
        db.session.delete(task)
        db.session.commit()
        ret = 0
        return checked_return(ret, 'simulation task delete error.' if ret else 'OK', args.id)

@stream.route('/simulation/task/<int:task_id>')
class SimulationTaskOptRest(Resource):
    def get(self, task_id):
        task = SimulationTaskModel.query.get(task_id)
        if not task:
            return checked_return(-1, 'item not found', task_id)
        result = task.as_dict()
        result["server_bandwidth"] = g_config.get_int("server_bandwidth")
        result["network_device"] = g_config.get("network_device")
        result["status"] = "started" if g_config.get_int("simulation_task_running") == task_id else "stopped"
        return checked_return(0, 'OK', result)

    def post(self, task_id):
        running_task_id = g_config.get_int("simulation_task_running")
        if running_task_id is not None and running_task_id >= 0:
            return checked_return(-2, 'task already started, please stop first', running_task_id)
        task = SimulationTaskModel.query.get(task_id)
        if not task:
            return checked_return(-1, 'item not found', task_id)
        cur_bandwidth_preset = task.bandwidth_preset
        current_app.logger.warning(cur_bandwidth_preset)
        bandwidth_preset = json.loads(cur_bandwidth_preset)
        bandwidth_preset.reverse()
        g_config.set("bandwidth_preset", bandwidth_preset)
        g_config.set("simulation_task_running", task_id)
        check_bandwidth_preseting(app, g_config, BandwidthTimer())
        return checked_return(0, 'Task started', task_id)

    def delete(self, task_id):
        running_task_id = g_config.get_int("simulation_task_running")
        if running_task_id is None or running_task_id != task_id:
            return checked_return(-2, 'task not started', task_id)
        task = SimulationTaskModel.query.get(task_id)
        if not task:
            return checked_return(-1, 'item not found', task_id)
        g_config.set("simulation_task_running", -1)
        g_config.set("bandwidth_preset", [])
        check_bandwidth_preseting(app, g_config, BandwidthTimer())
        return checked_return(0, 'Task stopped', task_id)


import_file_parser=reqparse.RequestParser()
import_file_parser.add_argument('filepath',location='form',help="import file path",required=True)

@stream.route('/simulation/importfile')
class ImportFile(Resource):
    @api.expect(import_file_parser)
    def post(self):
        args=import_file_parser.parse_args(request)
        f=open(args.filepath,'r')
        file_str=f.read()
        f.close()
        return file_str

# upload_file_parser=reqparse.RequestParser()
# upload_file_parser.add_argument('name',location='form',help='upload file name')        
@stream.route('/uploadfile')
class UploadFile(Resource):
    def post(self):
        # args=upload_file_parser.parse_args(request)
        # print(args.name)
        # upload_file = request.files['file']
        return 'success'

export_preset_parser=reqparse.RequestParser()
export_preset_parser.add_argument('preset_id',location='form',help="export preset id",required=True)

@stream.route('/simulation/exportpresets')
class ExportPresets(Resource):
    @api.expect(export_preset_parser)
    def post(self):
        args=export_preset_parser.parse_args(request)
        presetId=args.preset_id.split(',')
        presets=[]
        for i in range(len(presetId)):
            preset = BandwidthPresetModel.query.get(presetId[i])
            result = preset.as_dict()
            result['preset_name']=result['preset_name'].encode('utf-8')
            result['bandwidth_preset']=result['bandwidth_preset'].encode('utf-8')
            presets.append(result)
            # presets[i]=presets[i].strip("\'")
        presets_str=json.dumps(presets)
        presets_bytes=presets_str.encode(encoding='utf-8')
        return send_file(
                io.BytesIO(presets_bytes),
                mimetype='application/json',
                as_attachment=True,
                attachment_filename='preset.json')
        #return checked_return(0, 'OK', presets)

export_task_parser=reqparse.RequestParser()
export_task_parser.add_argument('task_id',location='form',help='export task id',required=True)

@stream.route('/simulation/exporttasks')
class ExportTasks(Resource):
    @api.expect(export_task_parser)
    def post(self):
        args=export_task_parser.parse_args(request)
        taskId=args.task_id.split(',')
        tasks=[]
        for i in range(len(taskId)):
            task = SimulationTaskModel.query.get(taskId[i])
            result = task.as_dict()
            result['task_name']=result['task_name'].encode('utf-8')
            result['preset_name']=result['preset_name'].encode('utf-8')
            result['sample_name']=result['sample_name'].encode('utf-8')
            #result['platform_id']=result['platform_id'].encode('utf-8')
            #result['overall_time']=result['overall_time'].encode('utf-8')
            #result['startup_time']=result['startup_time'].encode('utf-8')
            result['bandwidth_preset']=result['bandwidth_preset'].encode('utf-8')
            result['content_stream']=result['content_stream'].encode('utf-8')
            result['ad_breaks']=result['ad_breaks'].encode('utf-8')
            result['network_throughput']=result['network_throughput'].encode('utf-8')
            result['bandwidth_estimation']=result['bandwidth_estimation'].encode('utf-8')
            result['actual_bandwidth']=result['actual_bandwidth'].encode('utf-8')
            result['buffer_length']=result['buffer_length'].encode('utf-8')
            result['layer_bitrate']=result['layer_bitrate'].encode('utf-8')
            result['download_bitrate']=result['download_bitrate'].encode('utf-8')
            result['player_event']=result['player_event'].encode('utf-8')
            result['cpu_usage']=result['cpu_usage'].encode('utf-8')
            result['mem_usage']=result['mem_usage'].encode('utf-8')
            tasks.append(result)
        tasks_str=json.dumps(tasks)
        tasks_bytes=tasks_str.encode(encoding='utf-8')
        return send_file(
                io.BytesIO(tasks_bytes),
                mimetype='application/json',
                as_attachment=True,
                attachment_filename='task.json')

if __name__=='__main__':
    app.run(host='0.0.0.0',port='8030', threaded=True)
    print('Running from python')
