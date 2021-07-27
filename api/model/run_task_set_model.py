import os
from . import db

class RunTaskSetModel(db.Model):
    __tablename__ = os.path.splitext(os.path.basename(__file__))[0]
    id = db.Column(db.Integer, primary_key=True)
    run_task_set_name = db.Column(db.String)
    task_set=db.Column(db.String)
    start_id = db.Column(db.Integer)
    end_id = db.Column(db.Integer)
    params=db.Column(db.String)
   
    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
