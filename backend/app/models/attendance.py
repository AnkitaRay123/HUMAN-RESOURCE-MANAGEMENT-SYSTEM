from .user import db
from datetime import datetime

class Attendance(db.Model):
    __tablename__ = 'attendance_records'
    
    id = db.Column(db.Integer, primary_key=True)
    employee_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    date = db.Column(db.String(10), nullable=False) # 'YYYY-MM-DD'
    check_in = db.Column(db.String(20), nullable=True) # 'HH:MM AM/PM'
    check_out = db.Column(db.String(20), nullable=True) # 'HH:MM AM/PM'
    hours = db.Column(db.String(20), nullable=True) # '8h 30m'
    status = db.Column(db.String(20), nullable=False, default='Present') # Present, Absent, Late, Leave
    
    # Relationship
    employee = db.relationship('User', backref=db.backref('attendance_records', lazy=True))

    def __init__(self, **kwargs):
        super().__init__(**kwargs)

    def to_dict(self):
        return {
            "id": self.id,
            "employee_id": self.employee_id,
            "employee_name": self.employee.name if self.employee else "Unknown",
            "date": self.date,
            "check_in": self.check_in,
            "check_out": self.check_out,
            "hours": self.hours,
            "status": self.status
        }
