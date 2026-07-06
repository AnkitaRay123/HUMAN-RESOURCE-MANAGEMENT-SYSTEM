from flask import request, g
from datetime import datetime
from app.models.attendance import Attendance
from app.models.user import db
from app.utils.response import send_success, send_error

def check_in():
    try:
        user_id = g.user.id
        now = datetime.now()
        today_date = now.strftime('%Y-%m-%d')
        
        # Check if already checked in today
        existing = Attendance.query.filter_by(employee_id=user_id, date=today_date).first()
        if existing:
            return send_error("You have already checked in today.", status_code=400)
            
        check_in_time = now.strftime('%I:%M %p') # e.g. '09:05 AM'
        
        # Determine status (Late if after 09:15 AM)
        status = 'Present'
        if now.hour > 9 or (now.hour == 9 and now.minute > 15):
            status = 'Late'
            
        new_attendance = Attendance(
            employee_id=user_id,
            date=today_date,
            check_in=check_in_time,
            check_out='--',
            hours='--',
            status=status
        )
        
        db.session.add(new_attendance)
        db.session.commit()
        
        return send_success("Checked in successfully.", data={"attendance": new_attendance.to_dict()}, status_code=201)
    except Exception as e:
        db.session.rollback()
        return send_error(f"Error checking in: {str(e)}", status_code=500)

def check_out():
    try:
        user_id = g.user.id
        now = datetime.now()
        today_date = now.strftime('%Y-%m-%d')
        
        # Find today's check-in
        attendance = Attendance.query.filter_by(employee_id=user_id, date=today_date).first()
        if not attendance:
            return send_error("No check-in record found for today. Please check in first.", status_code=400)
            
        if attendance.check_out != '--' and attendance.check_out is not None:
            return send_error("You have already checked out today.", status_code=400)
            
        check_out_time = now.strftime('%I:%M %p')
        attendance.check_out = check_out_time
        
        # Calculate hours
        try:
            in_time = datetime.strptime(f"{today_date} {attendance.check_in}", '%Y-%m-%d %I:%M %p')
            out_time = datetime.strptime(f"{today_date} {check_out_time}", '%Y-%m-%d %I:%M %p')
            delta = out_time - in_time
            total_minutes = int(delta.total_seconds() / 60)
            h = total_minutes // 60
            m = total_minutes % 60
            attendance.hours = f"{h}h {m}m"
        except Exception:
            attendance.hours = '--'
            
        db.session.commit()
        return send_success("Checked out successfully.", data={"attendance": attendance.to_dict()})
    except Exception as e:
        db.session.rollback()
        return send_error(f"Error checking out: {str(e)}", status_code=500)

def get_my_attendance():
    try:
        user_id = g.user.id
        records = Attendance.query.filter_by(employee_id=user_id).order_by(Attendance.date.desc()).all()
        return send_success("Attendance records retrieved.", data={"records": [r.to_dict() for r in records]})
    except Exception as e:
        return send_error(f"Error retrieving attendance: {str(e)}", status_code=500)

def get_all_attendance():
    try:
        records = Attendance.query.order_by(Attendance.date.desc()).all()
        return send_success("All attendance records retrieved.", data={"records": [r.to_dict() for r in records]})
    except Exception as e:
        return send_error(f"Error retrieving all attendance: {str(e)}", status_code=500)
