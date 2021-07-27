import os
from . import db

class TaskSetModel(db.Model):
    __tablename__=os.path.splitext(os.path.basename(__file__))[0]
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    set_name = db.Column(db.Text)
    start_id = db.Column(db.Integer)
    end_id = db.Column(db.Integer)

   
    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
    