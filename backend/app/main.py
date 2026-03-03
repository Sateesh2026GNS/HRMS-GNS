from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import engine, Base, SessionLocal
from app.core.security import get_password_hash
from app.models import User, Department, Employee, Attendance, Leave, Payroll, Job, Setting
from app.models import LeaveType, Designation, EmploymentType, ExpenseCategory, Branch, Geofence, Announcement
from app.models import Role, Permission
from app.models import SalaryComponent, OvertimeSetting, StatutorySetting, SalaryBreakup, SalaryHold, Payslip
from app.models import AssetCategory, Asset, AssetAllocation
from app.models.office_location import OfficeLocation
from app.models.shift import Shift
from app.models.overtime import OvertimeRecord
from app.models.expense import Expense
from app.models.site_visit import SiteVisit
from app.models.applicant import Applicant
from app.models.employee_shift import EmployeeShift
from app.api import auth, departments, employees, attendance, leave, payroll, dashboard, jobs, settings
from app.api import office_locations, shifts, overtime, expenses, site_visits, applicants, reports
from app.api import leave_types, designations, employment_types, expense_categories, branches, geofences, announcements, roles
from app.api import salary_components, overtime_settings, statutory_settings, salary_breakups, salary_holds, payslips
from app.api import asset_categories, assets, asset_allocations, monthly_pay

Base.metadata.create_all(bind=engine)


def migrate_add_user_name():
    """Add name column to users table if it doesn't exist (for existing DBs)."""
    from sqlalchemy import text
    try:
        with engine.connect() as conn:
            r = conn.execute(text("PRAGMA table_info(users)"))
            cols = [row[1] for row in r.fetchall()]
            if "name" not in cols:
                conn.execute(text("ALTER TABLE users ADD COLUMN name VARCHAR(100)"))
                conn.commit()
    except Exception:
        pass


migrate_add_user_name()


def migrate_attendance_geoloc():
    """Add geo columns to attendance if missing."""
    from sqlalchemy import text
    try:
        with engine.connect() as conn:
            r = conn.execute(text("PRAGMA table_info(attendance)"))
            cols = [row[1] for row in r.fetchall()]
            for col in ["check_in_lat", "check_in_lng", "check_out_lat", "check_out_lng"]:
                if col not in cols:
                    conn.execute(text(f"ALTER TABLE attendance ADD COLUMN {col} VARCHAR(20)"))
            conn.commit()
    except Exception:
        pass


migrate_attendance_geoloc()


def seed_admin():
    db = SessionLocal()
    if db.query(User).filter(User.role == "admin").first():
        db.close()
        return
    admin = User(email="admin@hrms.com", hashed_password=get_password_hash("admin123"), role="admin")
    db.add(admin)
    db.commit()
    db.close()


seed_admin()


def seed_default_office():
    db = SessionLocal()
    if db.query(OfficeLocation).first():
        db.close()
        return
    loc = OfficeLocation(name="Main Office", latitude=28.6139, longitude=77.2090, radius_meters=500, is_default=1)
    db.add(loc)
    db.commit()
    db.close()


seed_default_office()


def seed_default_leave_types():
    db = SessionLocal()
    if db.query(LeaveType).first():
        db.close()
        return
    defaults = [
        {"name": "Casual Leave", "code": "casual", "days_per_year": 12, "is_paid": 1, "color": "#E8F5E9"},
        {"name": "Sick Leave", "code": "sick", "days_per_year": 10, "is_paid": 1, "color": "#E3F2FD"},
        {"name": "Earned Leave", "code": "earned", "days_per_year": 15, "is_paid": 1, "color": "#FFF3E0"},
        {"name": "Compensatory Off", "code": "compensatory", "days_per_year": 5, "is_paid": 1, "color": "#F3E5F5"},
        {"name": "Leave Without Pay", "code": "lwp", "days_per_year": 30, "is_paid": 0, "color": "#ECEFF1"},
        {"name": "Maternity Leave", "code": "maternity", "days_per_year": 90, "is_paid": 1, "color": "#FCE4EC"},
        {"name": "Paternity Leave", "code": "paternity", "days_per_year": 15, "is_paid": 1, "color": "#E8EAF6"},
    ]
    for item in defaults:
        db.add(LeaveType(**item))
    db.commit()
    db.close()


def seed_roles_permissions():
    db = SessionLocal()
    if db.query(Role).first():
        db.close()
        return
    permissions = [
        {"name": "Attendance View", "code": "attendance.view", "module": "attendance"},
        {"name": "Attendance Manage", "code": "attendance.manage", "module": "attendance"},
        {"name": "Leave Apply", "code": "leave.apply", "module": "leave"},
        {"name": "Leave Approve", "code": "leave.approve", "module": "leave"},
        {"name": "Payroll View", "code": "payroll.view", "module": "payroll"},
        {"name": "Payroll Manage", "code": "payroll.manage", "module": "payroll"},
        {"name": "Expense Approve", "code": "expense.approve", "module": "expense"},
        {"name": "Expense View", "code": "expense.view", "module": "expense"},
        {"name": "Site Visit View", "code": "site-visit.view", "module": "site-visit"},
        {"name": "Employee Manage", "code": "employee.manage", "module": "employee"},
        {"name": "Announcements Manage", "code": "announcement.manage", "module": "announcement"},
        {"name": "Org Setup Manage", "code": "org.manage", "module": "org"},
    ]
    perm_objs = [Permission(**p) for p in permissions]
    db.add_all(perm_objs)
    db.flush()
    admin_role = Role(name="Admin", code="admin", description="Full access")
    hr_role = Role(name="HR", code="hr", description="HR operations")
    employee_role = Role(name="Employee", code="employee", description="Employee self service")
    admin_role.permissions = perm_objs
    hr_role.permissions = [p for p in perm_objs if p.code not in ("payroll.manage",)]
    employee_role.permissions = [p for p in perm_objs if p.code in ("attendance.view", "leave.apply", "expense.view")]
    db.add_all([admin_role, hr_role, employee_role])
    db.commit()
    db.close()


seed_default_leave_types()
seed_roles_permissions()

app = FastAPI(title="HRMS API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(dashboard.router)
app.include_router(departments.router)
app.include_router(employees.router)
app.include_router(attendance.router)
app.include_router(leave.router)
app.include_router(payroll.router)
app.include_router(jobs.router)
app.include_router(settings.router)
app.include_router(office_locations.router)
app.include_router(shifts.router)
app.include_router(overtime.router)
app.include_router(expenses.router)
app.include_router(site_visits.router)
app.include_router(applicants.router)
app.include_router(reports.router)
app.include_router(leave_types.router)
app.include_router(designations.router)
app.include_router(employment_types.router)
app.include_router(expense_categories.router)
app.include_router(branches.router)
app.include_router(geofences.router)
app.include_router(announcements.router)
app.include_router(roles.router)
app.include_router(salary_components.router)
app.include_router(overtime_settings.router)
app.include_router(statutory_settings.router)
app.include_router(salary_breakups.router)
app.include_router(salary_holds.router)
app.include_router(payslips.router)
app.include_router(asset_categories.router)
app.include_router(assets.router)
app.include_router(asset_allocations.router)
app.include_router(monthly_pay.router)


@app.get("/")
def root():
    return {"message": "HRMS API v2", "docs": "/docs"}
