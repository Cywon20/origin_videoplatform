import os
from . import db

class TagStatisticModel(db.Model):
    __tablename__=os.path.splitext(os.path.basename(__file__))[0]
    aspect=db.Column(db.Text,primary_key=True)
    names=db.Column(db.Text)
    count=db.Column(db.Integer)

    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
