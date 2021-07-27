import os
from . import db

class UserTagModel(db.Model):
    __tablename__ = os.path.splitext(os.path.basename(__file__))[0]
    id=db.Column(db.Integer,primary_key=True,autoincrement=True)
    name=db.Column(db.Text)
    show=db.Column(db.Text)
    genre=db.Column(db.Text)
    channel=db.Column(db.Text)
    video_type=db.Column(db.Text)
    height=db.Column(db.Text)
    width=db.Column(db.Text)
    vmaf=db.Column(db.Float)
    minvmaf=db.Column(db.Float)
    maxvmaf=db.Column(db.Float)
    ssim=db.Column(db.Float)
    minssim=db.Column(db.Float)
    maxssim=db.Column(db.Float)
    peak_bitrate=db.Column(db.Float)
    minpeak=db.Column(db.Float)
    maxpeak=db.Column(db.Float)
    average_bitrate=db.Column(db.Float)
    minave=db.Column(db.Float)
    maxave=db.Column(db.Float)
    video_number=db.Column(db.Integer)

    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
