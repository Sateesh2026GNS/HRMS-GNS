from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from datetime import date, timedelta
from io import BytesIO

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.attendance import Attendance
from app.models.payroll import Payroll
from app.models.employee import Employee
from app.models.department import Department
from openpyxl import Workbook

router = APIRouter(prefix="/api/reports", tags=["reports"])


def _to_excel_attachment(filename: str, wb: Workbook):
    buffer = BytesIO()
    wb.save(buffer)
    buffer.seek(0)
    return StreamingResponse(
        buffer,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )


@router.get("/attendance/excel")
def export_attendance_excel(
    month: str,
    employee_id: int = None,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "hr")),
):
    """Export attendance report to Excel."""
    y, m = map(int, month.split("-"))
    start = date(y, m, 1)
    end = start + timedelta(days=32)
    end = end.replace(day=1) - timedelta(days=1)

    q = db.query(Attendance).filter(Attendance.date >= start, Attendance.date <= end)
    if employee_id:
        q = q.filter(Attendance.employee_id == employee_id)
    records = q.all()
    emp_ids = list({r.employee_id for r in records})
    emps = {}
    if emp_ids:
        for e in db.query(Employee).filter(Employee.id.in_(emp_ids)).all():
            emps[e.id] = f"{e.first_name} {e.last_name}".strip()

    wb = Workbook()
    ws = wb.active
    ws.title = "Attendance"
    ws.append(["Employee", "Date", "Check In", "Check Out", "Status"])
    for r in records:
        ws.append([
            emps.get(r.employee_id, str(r.employee_id)),
            str(r.date),
            str(r.check_in) if r.check_in else "",
            str(r.check_out) if r.check_out else "",
            r.status or "",
        ])

    return _to_excel_attachment(f"attendance_{month}.xlsx", wb)


@router.get("/payroll/excel")
def export_payroll_excel(
    month: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "hr")),
):
    """Export payroll report to Excel."""
    q = db.query(Payroll).filter(Payroll.month == month)
    records = q.all()
    emp_ids = list({r.employee_id for r in records})
    emps = {}
    if emp_ids:
        for e in db.query(Employee).filter(Employee.id.in_(emp_ids)).all():
            emps[e.id] = f"{e.first_name} {e.last_name}".strip()

    wb = Workbook()
    ws = wb.active
    ws.title = "Payroll"
    ws.append(["Employee", "Month", "Basic", "Allowances", "Deductions", "Net"])
    for r in records:
        ws.append([
            emps.get(r.employee_id, str(r.employee_id)),
            r.month,
            r.basic_salary or 0,
            r.allowances or 0,
            r.deductions or 0,
            r.net_salary or 0,
        ])

    return _to_excel_attachment(f"payroll_{month}.xlsx", wb)


@router.get("/employees/excel")
def export_employees_excel(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "hr")),
):
    """Export employee list to Excel."""
    emps = db.query(Employee).all()
    depts = {d.id: d.name for d in db.query(Department).all()}

    wb = Workbook()
    ws = wb.active
    ws.title = "Employees"
    ws.append(["ID", "Employee ID", "Name", "Email", "Department", "Designation", "Salary", "Joining Date", "Status"])
    for e in emps:
        ws.append([
            e.id,
            e.employee_id or "",
            f"{e.first_name} {e.last_name}".strip(),
            e.email or "",
            depts.get(e.department_id, ""),
            e.designation or "",
            e.salary or 0,
            str(e.joining_date) if e.joining_date else "",
            e.status or "",
        ])

    return _to_excel_attachment("employees.xlsx", wb)
