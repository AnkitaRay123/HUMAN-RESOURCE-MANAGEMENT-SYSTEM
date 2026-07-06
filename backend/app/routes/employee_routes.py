from flask import Blueprint
from app.controllers.employee_controller import get_employees, get_employee, create_employee, update_employee, delete_employee
from app.middleware.auth_middleware import token_required, roles_accepted

employee_bp = Blueprint('employee_bp', __name__)

@employee_bp.route('', methods=['GET'])
@token_required
def handle_get_employees():
    return get_employees()

@employee_bp.route('/<int:emp_id>', methods=['GET'])
@token_required
def handle_get_employee(emp_id):
    return get_employee(emp_id)

@employee_bp.route('', methods=['POST'])
@token_required
@roles_accepted('Admin', 'HR')
def handle_create_employee():
    return create_employee()

@employee_bp.route('/<int:emp_id>', methods=['PUT'])
@token_required
@roles_accepted('Admin', 'HR')
def handle_update_employee(emp_id):
    return update_employee(emp_id)

@employee_bp.route('/<int:emp_id>', methods=['DELETE'])
@token_required
@roles_accepted('Admin', 'HR')
def handle_delete_employee(emp_id):
    return delete_employee(emp_id)
