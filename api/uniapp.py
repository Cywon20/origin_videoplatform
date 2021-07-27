from werkzeug.wsgi import DispatcherMiddleware
from transcodedvideoapp import app as transcodedvideoapp
from browsepy import app as browsepyapp
from sourcevideoapp import app as scapp
from chooseassetapp import app as caapp
from choosefileapp import app as cfapp
from importtaskapp import app as itapp
from importpresetapp import app as ipapp
from uploadmetadataapp import app as umapp
from flaskapp import app as baseapp
import config

browsepyapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
browsepyapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
browsepyapp.config['DIRECTORY_REMOVE'] = config.DEFAULT_VIDEO_ROOT
browsepyapp.config['DIRECTORY_UPLOAD'] = config.DEFAULT_VIDEO_ROOT
browsepyapp.config['DIRECTORY_DOWNLOADABLE']=False
transcodedvideoapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
transcodedvideoapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
scapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
scapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
caapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
caapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
cfapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
cfapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
itapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
itapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
ipapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
ipapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT
umapp.config['DIRECTORY_BASE'] = config.DEFAULT_VIDEO_ROOT
umapp.config['DIRECTORY_START'] = config.DEFAULT_VIDEO_ROOT

rootapp = DispatcherMiddleware(baseapp,{
    '/browsepy':browsepyapp,
    '/sourcevideoapp':scapp,
    '/transcodedvideoapp':transcodedvideoapp,
    '/chooseassetapp':caapp,
    '/choosefileapp':cfapp,
    '/importtaskapp':itapp,
    '/importpresetapp':ipapp,
    '/uploadmetadataapp':umapp,
})
