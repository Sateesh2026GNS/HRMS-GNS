from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.department import Department
from app.models.employee import Employee
from app.models.attendance import Attendance
from app.models.leave import Leave
from app.models.payroll import Payroll

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/")
def get_dashboard(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    today = date.today()
    total_employees = db.query(Employee).filter(Employee.status == "active").count()
    present_today = db.query(Attendance).filter(Attendance.date == today, Attendance.status == "present").count()
    absent_today = total_employees - present_today
    pending_leave = db.query(Leave).filter(Leave.status == "pending").count()
    departments = db.query(Department).count()
    payroll_total = db.query(func.sum(Payroll.net_salary)).scalar() or 0
    return {
        "total_employees": total_employees,
        "present_today": present_today,
        "absent_today": absent_today,
        "pending_leave": pending_leave,
        "departments": departments,
        "payroll_total": float(payroll_total),
    }
