from flask import Flask, jsonify
from flask_cors import CORS
from app.config import Config
from app.models.user import db
from app.routes.auth_routes import auth_bp
from app.routes.leave_routes import leave_bp
from app.routes.attendance_routes import attendance_bp
from app.routes.employee_routes import employee_bp

from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

def create_app(config_class=Config):
    """
    Application factory to create and configure the Flask app.
    """
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    # Configure CORS (allow React frontend port 5173 by default)
    CORS(app, resources={r"/api/*": {"origins": app.config['CORS_ORIGIN']}}, supports_credentials=True)
    
    # Initialize Limiter
    limiter = Limiter(
        get_remote_address,
        app=app,
        default_limits=["1000 per day", "200 per hour"],
        storage_uri="memory://"
    )
    
    # Initialize extensions
    db.init_app(app)
    
    # Apply specific limits to auth blueprint to prevent spam/DDoS
    limiter.limit("10 per minute")(auth_bp)
    
    # Register blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(leave_bp, url_prefix='/api/leave')
    app.register_blueprint(attendance_bp, url_prefix='/api/attendance')
    app.register_blueprint(employee_bp, url_prefix='/api/employees')
    
    # Public health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health():
        return jsonify({
            "success": True,
            "message": "HRMS Python Flask backend is running.",
            "status": "healthy",
            "db_uri": app.config['SQLALCHEMY_DATABASE_URI'].split('@')[-1] if '@' in app.config['SQLALCHEMY_DATABASE_URI'] else "SQLite"
        }), 200
        
    # Global HTTP error handlers to ensure JSON responses are returned
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            "success": False,
            "message": "Route not found."
        }), 404
        
    @app.errorhandler(405)
    def method_not_allowed(error):
        return jsonify({
            "success": False,
            "message": "Method not allowed on this route."
        }), 405
        
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({
            "success": False,
            "message": "An internal server error occurred."
        }), 500
        
    # Optional setup logic for SQLite dev mode only
    # Ensures developers can run and verify the auth module locally without manual schema creation
    if app.config['SQLALCHEMY_DATABASE_URI'].startswith('sqlite'):
        with app.app_context():
            from app.models.user import User
            from app.models.leave import LeaveRequest
            from app.models.attendance import Attendance
            from app.models.employee import Employee
            db.create_all()
            
            # Seed default employees if completely empty
            if Employee.query.count() == 0:
                default_employees = [
                    { "name": 'Ankita Sharma', "email": 'ankita@hrms.com', "phone": '+91 98765 43210', "department": 'Human Resources', "position": 'HR Manager', "salary": 85000, "status": 'Active', "join_date": '2022-01-15', "gender": 'Female', "dob": '1990-05-12' },
                    { "name": 'Rahul Verma', "email": 'rahul@hrms.com', "phone": '+91 91234 56789', "department": 'Engineering', "position": 'Senior Developer', "salary": 95000, "status": 'Active', "join_date": '2021-03-10', "gender": 'Male', "dob": '1988-08-22' },
                    { "name": 'Priya Singh', "email": 'priya@hrms.com', "phone": '+91 87654 32109', "department": 'Marketing', "position": 'Marketing Lead', "salary": 78000, "status": 'Active', "join_date": '2020-07-05', "gender": 'Female', "dob": '1992-11-30' },
                    { "name": 'Arjun Mehta', "email": 'arjun@hrms.com', "phone": '+91 99887 76654', "department": 'Finance', "position": 'Finance Analyst', "salary": 72000, "status": 'Active', "join_date": '2023-02-20', "gender": 'Male', "dob": '1995-03-14' },
                    { "name": 'Sneha Patel', "email": 'sneha@hrms.com', "phone": '+91 76543 21098', "department": 'Engineering', "position": 'QA Engineer', "salary": 68000, "status": 'Active', "join_date": '2022-09-01', "gender": 'Female', "dob": '1993-07-19' },
                    { "name": 'Vikram Rao', "email": 'vikram@hrms.com', "phone": '+91 85432 10987', "department": 'Sales', "position": 'Sales Executive', "salary": 62000, "status": 'Active', "join_date": '2023-05-15', "gender": 'Male', "dob": '1991-12-05' },
                    { "name": 'Neha Gupta', "email": 'neha@hrms.com', "phone": '+91 95432 10987', "department": 'Operations', "position": 'Operations Lead', "salary": 74000, "status": 'On Leave', "join_date": '2021-11-08', "gender": 'Female', "dob": '1989-04-25' },
                    { "name": 'Amit Kumar', "email": 'amit@hrms.com', "phone": '+91 89765 43210', "department": 'Engineering', "position": 'DevOps Engineer', "salary": 88000, "status": 'Active', "join_date": '2020-12-01', "gender": 'Male', "dob": '1987-09-10' },
                    { "name": 'Kavya Nair', "email": 'kavya@hrms.com', "phone": '+91 78654 32109', "department": 'Design', "position": 'UI/UX Designer', "salary": 71000, "status": 'Active', "join_date": '2022-06-20', "gender": 'Female', "dob": '1994-01-28' },
                    { "name": 'Rohan Joshi', "email": 'rohan@hrms.com', "phone": '+91 96543 21098', "department": 'Finance', "position": 'Senior Accountant', "salary": 76000, "status": 'Inactive', "join_date": '2019-08-14', "gender": 'Male', "dob": '1986-06-17' },
                    { "name": 'Divya Reddy', "email": 'divya@hrms.com', "phone": '+91 84321 09876', "department": 'Marketing', "position": 'Content Strategist', "salary": 65000, "status": 'Active', "join_date": '2023-01-10', "gender": 'Female', "dob": '1996-10-03' },
                    { "name": 'Sanjay Pillai', "email": 'sanjay@hrms.com', "phone": '+91 93210 98765', "department": 'Sales', "position": 'Sales Manager', "salary": 90000, "status": 'Active', "join_date": '2020-03-25', "gender": 'Male', "dob": '1985-02-20' }
                ]
                for emp_data in default_employees:
                    db.session.add(Employee(**emp_data))
                db.session.commit()
                
            # Seed default admin user if database is completely empty
            if User.query.count() == 0:
                admin_user = User(
                    name="Ankita Sharma",
                    email="admin@hrms.com",
                    role="Admin",
                    department="Human Resources",
                    is_active=True
                )
                admin_user.set_password("admin123")
                db.session.add(admin_user)
                
                hr_user = User(
                    name="Rahul Verma",
                    email="hr@hrms.com",
                    role="HR",
                    department="Human Resources",
                    is_active=True
                )
                hr_user.set_password("admin123")
                db.session.add(hr_user)
                
                db.session.commit()
                print("[HRMS Dev Setup] Temporary SQLite database initialized and seeded with demo credentials (admin@hrms.com / hr@hrms.com).")
                
    return app
