# -*-coding:utf-8 -*-
import multiprocessing


preload_app = True
workers = multiprocessing.cpu_count() * 2 + 1
threads = multiprocessing.cpu_count() * 2

backlog = 2048
worker_class = "gevent"
#worker_class = "egg:meinheld#gunicorn_worker"

bind = "0.0.0.0:8070"
proc_name = "evapp"
loglevel = "info"
accesslog = "-"
errorlog = "-"
