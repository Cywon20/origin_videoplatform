import os
DEFAULT_VIDEO_ROOT = '/large'
EXIT_STATUS_FILE = os.path.abspath(os.environ.get('EXIT_STATUS_FILE', 'return.json'))
DATABASEPATH = 'sqlite:////opt/eva.db'
