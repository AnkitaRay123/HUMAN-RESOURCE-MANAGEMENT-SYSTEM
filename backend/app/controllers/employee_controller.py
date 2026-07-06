from flask import request
from app.models.employee import Employee
from app.models.user import db
from app.utils.response import send_success, send_error

def get_employees():
    try:
        records = Employee.query.all()
        return send_success("Employees retrieved successfully.", data={"employees": [r.to_dict() for r in records]})
    except Exception as e:
        return send_error(f"Error getting employees: {str(e)}", status_code=500)

def get_employee(emp_id):
    try:
        emp = Employee.query.get(emp_id)
        if not emp:
            return send_error("Employee not found.", status_code=404)
        return send_success("Employee retrieved successfully.", data={"employee": emp.to_dict()})
    except Exception as e:
        return send_error(f"Error getting employee: {str(e)}", status_code=500)

def create_employee():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        position = data.get('position')
        salary = data.get('salary')

        if not name or not email or not position or salary is None:
            return send_error("Name, email, position, and salary are required fields.", status_code=400)

        existing = Employee.query.filter_by(email=email).first()
        if existing:
            return send_error("An employee with this email already exists.", status_code=400)

        new_emp = Employee(
            name=name,
            email=email,
            phone=data.get('phone'),
            department=data.get('department'),
            position=position,
            salary=int(salary),
            status=data.get('status', 'Active'),
            join_date=data.get('joinDate'),
            gender=data.get('gender'),
            dob=data.get('dob'),
            address=data.get('address')
        )

        db.session.add(new_emp)
        db.session.commit()

        return send_success("Employee created successfully.", data={"employee": new_emp.to_dict()}, status_code=201)
    except Exception as e:
        db.session.rollback()
        return send_error(f"Error creating employee: {str(e)}", status_code=500)

def update_employee(emp_id):
    try:
        emp = Employee.query.get(emp_id)
        if not emp:
            return send_error("Employee not found.", status_code=404)

        data = request.get_json()
        
        # Check if email is being updated to an already existing email
        email = data.get('email')
        if email and email != emp.email:
            existing = Employee.query.filter_by(email=email).first()
            if existing:
                return send_error("An employee with this email already exists.", status_code=400)
            emp.email = email

        if 'name' in data: emp.name = data['name']
        if 'phone' in data: emp.phone = data['phone']
        if 'department' in data: emp.department = data['department']
        if 'position' in data: emp.position = data['position']
        if 'salary' in data: emp.salary = int(data['salary'])
        if 'status' in data: emp.status = data['status']
        if 'joinDate' in data: emp.join_date = data['joinDate']
        if 'gender' in data: emp.gender = data['gender']
        if 'dob' in data: emp.dob = data['dob']
        if 'address' in data: emp.address = data['address']

        db.session.commit()
        return send_success("Employee updated successfully.", data={"employee": emp.to_dict()})
    except Exception as e:
        db.session.rollback()
        return send_error(f"Error updating employee: {str(e)}", status_code=500)

def delete_employee(emp_id):
    try:
        emp = Employee.query.get(emp_id)
        if not emp:
            return send_error("Employee not found.", status_code=404)

        db.session.delete(emp)
        db.session.commit()
        return send_success("Employee deleted successfully.")
    except Exception as e:
        db.session.rollback()
        return send_error(f"Error deleting employee: {str(e)}", status_code=500)
