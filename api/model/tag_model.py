import os
from . import db

class TagModel(db.Model):
    __tablename__ = os.path.splitext(os.path.basename(__file__))[0]
    id=db.Column(db.Integer,primary_key=True,autoincrement=True)
    content_id=db.Column(db.Text)
    show=db.Column(db.Text)
    genre=db.Column(db.Text)
    channel=db.Column(db.Text)
    video_type=db.Column(db.Text)
    height=db.Column(db.Integer)
    width=db.Column(db.Integer)
    vmaf=db.Column(db.Float)
    ssim=db.Column(db.Float)
    peak_bitrate=db.Column(db.Float)
    average_bitrate=db.Column(db.Float)

    def as_dict(self):
        my_dict={c.name: getattr(self, c.name) for c in self.__table__.columns}
        print(my_dict)
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
