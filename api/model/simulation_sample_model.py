import os
from . import db

class SimulationSampleModel(db.Model):
    __tablename__ = os.path.splitext(os.path.basename(__file__))[0]
    id = db.Column(db.Integer, primary_key=True)
    sample_name = db.Column(db.String)
    content_stream = db.Column(db.String)
    ad_breaks = db.Column(db.Text)

    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
