from flask import Blueprint
from app.controllers.attendance_controller import check_in, check_out, get_my_attendance, get_all_attendance
from app.middleware.auth_middleware import token_required, roles_accepted

attendance_bp = Blueprint('attendance_bp', __name__)

@attendance_bp.route('/checkin', methods=['POST'])
@token_required
def handle_check_in():
    return check_in()

@attendance_bp.route('/checkout', methods=['POST'])
@token_required
def handle_check_out():
    return check_out()

@attendance_bp.route('/my', methods=['GET'])
@token_required
def handle_get_my_attendance():
    return get_my_attendance()

@attendance_bp.route('/all', methods=['GET'])
@token_required
@roles_accepted('Admin', 'HR')
def handle_get_all_attendance():
    return get_all_attendance()
