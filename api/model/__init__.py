# coding: utf-8
from sqlalchemy import Column, Text
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Asseted(db.Model):
    __tablename__ = 'asseted'

    assetname = db.Column(db.Text, primary_key=True)
    assetfiles = db.Column(db.Text)
    assetfilefolder = db.Column(db.Text)


class Config(db.Model):
    __tablename__ = 'config'

    key = db.Column(db.Text, primary_key=True)
    value = db.Column(db.Text)


class History(db.Model):
    __tablename__ = 'history'

    sourcevideo = db.Column(db.Text)
    transcodedvideo = db.Column(db.Text, primary_key=True)
    inserttime = db.Column(db.Text)


class Task(db.Model):
    __tablename__ = 'tasks'

    sourcevideo = db.Column(db.Text)
    transcodedvideo = db.Column(db.Text, primary_key=True)
    inserttime = db.Column(db.Text)

class Tag(db.Model):
    __tablename__='info'
    id=Column(db.Integer,primary_key=True)
    content_id=Column(db.Text)
    show=Column(db.Text)
    genre=Column(db.Text)
    channel=Column(db.Text)
    video_type=Column(db.Text)
    height=Column(db.Integer)
    width=Column(db.Integer)
    vmaf=Column(db.Float)
    psnr=Column(db.Float)
    ssim=Column(db.Float)
    peak_bitrate=Column(db.Float)
    average_bitrate=Column(db.Float)

class UserTag(db.Model):
    __tablename__='tags'
    id=Column(db.Integer,primary_key=True,autoincrement=True)
    name=Column(db.Text)
    show=Column(db.Text)
    genre=Column(db.Text)
    channel=Column(db.Text)
    video_type=Column(db.Text)
    height=Column(db.Text)
    width=Column(db.Text)
    vmaf=Column(db.Float)
    minvmaf=Column(db.Float)
    maxvmaf=Column(db.Float)
    ssim=Column(db.Float)
    minssim=Column(db.Float)
    maxssim=Column(db.Float)
    peak_bitrate=Column(db.Float)
    minpeak=Column(db.Float)
    maxpeak=Column(db.Float)
    average_bitrate=Column(db.Float)
    minave=Column(db.Float)
    maxave=Column(db.Float)
    video_number=Column(db.Integer)

class TagStatistic(db.Model):
    __tablename__='statistic'
    aspect=Column(db.Text,primary_key=True)
    names=Column(db.Text)
    count=Column(db.Integer)