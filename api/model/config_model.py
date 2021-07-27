import os
from . import db

class ConfigModel(db.Model):
    __tablename__=os.path.splitext(os.path.basename(__file__))[0]
    key = db.Column(db.Text, primary_key=True)
    value = db.Column(db.Text)

    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
