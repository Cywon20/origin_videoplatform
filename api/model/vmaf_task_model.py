import os
import datetime
from sqlalchemy import text
from . import db

class VMAFTaskModel(db.Model):
    __tablename__=os.path.splitext(os.path.basename(__file__))[0]
    tid = db.Column(db.INT, primary_key=True, autoincrement=True)
    sourcevideo = db.Column(db.Text)
    transcodedvideo = db.Column(db.Text)
    createdat = db.Column(db.TIMESTAMP(True), nullable=False, server_default=text('CURRENT_TIMESTAMP'))
    completedat = db.Column(db.TIMESTAMP(True), nullable=True)

    __mapper_args__ = {
        "order_by":tid.desc()
    }
    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
    def as_json(self):
        obj_dict = self.as_dict()
        return {key: obj_dict.get(key).strftime("%Y.%m.%d %H:%M:%S") if type(obj_dict.get(key)) == datetime.datetime else obj_dict.get(key) for key in obj_dict}
