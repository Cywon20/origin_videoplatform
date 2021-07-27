import os
import json
import config
import subprocess
import psutil

supported_video_suffix = [ '.mp4', '.webm' ]
supported_video_tag = [ '', '_tv', '_phone' ]

def singleton(cls):
    instances = {}
    def getinstance(*args,**kwargs):
        if cls not in instances:
            instances[cls] = cls(*args,**kwargs)
        return instances[cls]
    return getinstance

def get_netcard():
    netcard_info = []
    info = psutil.net_if_addrs()
    for k,v in info.items():
        for item in v:
            if item[0] == 2 and not item[1]=='127.0.0.1':
                netcard_info.append((k,item[1]))
    if not netcard_info:
        return "eth0"
    return netcard_info[-1][0]

def hs_return(code, message, value=None):
    err = ""
    value = value if value else ""
    data = json.dumps({'status': 'failed' if code else 'success', 'code': code, 'message': message, 'value': value})
    dname = os.path.dirname(config.EXIT_STATUS_FILE)
    # Check if dir exists
    if not dname or not os.path.isdir(dname):
        err = "%s does not exists, not writing exit status to : %s" % (dname, config.EXIT_STATUS_FILE)
    else:
        try:
            with open(config.EXIT_STATUS_FILE, 'w') as fp:
                fp.write(data)
                fp.flush()
        except IOError as e:
            err = "IO Error while writing exit status to file : %s %s" % (config.EXIT_STATUS_FILE, str(e))
        except Exception as e:
            # Ignore the exception
            err = "Exception while writing exit status to file : %s %s" % (config.EXIT_STATUS_FILE, str(e))
    # this shoulld be the last line
    return err, data

def hs_return_object(code, message, value=None):
    err = ""
    value = value if value else ""
    data = {'status': 'failed' if code else 'success', 'code': code, 'message': message, 'value': value}
    dname = os.path.dirname(config.EXIT_STATUS_FILE)
    # Check if dir exists
    if not dname or not os.path.isdir(dname):
        err = "%s does not exists, not writing exit status to : %s" % (dname, config.EXIT_STATUS_FILE)
    else:
        try:
            with open(config.EXIT_STATUS_FILE, 'w') as fp:
                fp.write(data)
                fp.flush()
        except IOError as e:
            err = "IO Error while writing exit status to file : %s %s" % (config.EXIT_STATUS_FILE, str(e))
        except Exception as e:
            # Ignore the exception
            err = "Exception while writing exit status to file : %s %s" % (config.EXIT_STATUS_FILE, str(e))
    # this shoulld be the last line
    return err, data

def tc(device_limit, bandwidth_limit):
    if bandwidth_limit > 0:
        tccmd = "/sbin/tc qdisc replace dev %s root tbf rate %dkbit burst 12k latency 200ms" % (device_limit, bandwidth_limit)
    else:
        tccmd = "/sbin/tc qdisc delete dev %s root" % device_limit
    return subprocess.call(tccmd, shell=True)

def get_video_by_name(name):
    for tag in supported_video_tag:
        if not name.endswith(tag):
            continue
        original_name = name[:len(name)-len(tag)]
        for sfx in supported_video_suffix:
            cur_path = original_name + sfx
            if (os.path.isfile(cur_path)):
                return cur_path
    return ''
