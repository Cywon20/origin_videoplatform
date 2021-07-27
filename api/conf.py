# -*-coding:utf-8 -*-
import multiprocessing


preload_app = True
workers = multiprocessing.cpu_count() * 2 + 1
threads = multiprocessing.cpu_count() * 2

backlog = 2048
#worker_class = "egg:meinheld#gunicorn_worker"
worker_class = "gevent"

bind = "0.0.0.0:8020"
proc_name = "evapp"
loglevel = "debug"
accesslog = "/large/eva-access.log"
errorlog = "/large/eva-error.log"
