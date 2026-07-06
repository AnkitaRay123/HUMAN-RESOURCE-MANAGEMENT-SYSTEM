from .user import db

class Employee(db.Model):
    __tablename__ = 'employees'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    phone = db.Column(db.String(20), nullable=True)
    department = db.Column(db.String(100), nullable=True)
    position = db.Column(db.String(100), nullable=False)
    salary = db.Column(db.Integer, nullable=False)
    status = db.Column(db.String(20), nullable=False, default='Active') # Active, Inactive, On Leave
    join_date = db.Column(db.String(20), nullable=True) # 'YYYY-MM-DD'
    gender = db.Column(db.String(20), nullable=True)
    dob = db.Column(db.String(20), nullable=True) # 'YYYY-MM-DD'
    address = db.Column(db.String(255), nullable=True)

    def __init__(self, **kwargs):
        super().__init__(**kwargs)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "department": self.department,
            "position": self.position,
            "salary": self.salary,
            "status": self.status,
            "joinDate": self.join_date,
            "gender": self.gender,
            "dob": self.dob,
            "address": self.address
        }
