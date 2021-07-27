import os
from . import db

class SimulationTaskModel(db.Model):
    __tablename__ = os.path.splitext(os.path.basename(__file__))[0]
    id = db.Column(db.Integer, primary_key=True)
    task_name = db.Column(db.String)
    preset_name=db.Column(db.String)
    sample_name=db.Column(db.String)
    overall_time = db.Column(db.Integer)
    startup_time = db.Column(db.Integer)
    platform_id = db.Column(db.Integer)
    network_throughput = db.Column(db.Text)
    bandwidth_estimation = db.Column(db.Text)
    actual_bandwidth = db.Column(db.Text)
    download_bitrate = db.Column(db.Text)
    buffer_length = db.Column(db.Text)
    layer_bitrate = db.Column(db.Text)
    player_event = db.Column(db.Text)
    cpu_usage = db.Column(db.Text)
    mem_usage = db.Column(db.Text)
    bandwidth_preset = db.Column(db.Text)
    content_stream = db.Column(db.String)
    ad_breaks = db.Column(db.Text)

    def as_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns}
    def as_simple_dict(self):
        return {c.name: getattr(self, c.name) for c in self.__table__.columns if c.name in ["id", "task_name", "preset_name", "sample_name", "overall_time", "startup_time", "platform_id", "content_stream", "bandwidth_preset"]}
