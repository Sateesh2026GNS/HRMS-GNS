from fastapi import APIRouter, Depends, HTTPException, UploadFile
from sqlalchemy.orm import Session
from typing import List
from io import BytesIO
from openpyxl import load_workbook
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.employee import Employee
from app.models.department import Department
from app.schemas.employee import Employee as EmpSchema, EmployeeCreate, EmployeeUpdate
from app.services.employee_service import generate_employee_id

router = APIRouter(prefix="/api/employees", tags=["employees"])


@router.get("/", response_model=List[EmpSchema])
def get_employees(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Employee).all()


@router.post("/", response_model=EmpSchema)
def create_employee(e: EmployeeCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    if db.query(Employee).filter(Employee.email == e.email).first():
        raise HTTPException(400, "Email already registered")
    data = e.model_dump()
    data["employee_id"] = generate_employee_id(db)
    emp = Employee(**data)
    db.add(emp)
    db.commit()
    db.refresh(emp)
    return emp


@router.get("/{id}", response_model=EmpSchema)
def get_employee(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    emp = db.query(Employee).filter(Employee.id == id).first()
    if not emp:
        raise HTTPException(404, "Employee not found")
    return emp


@router.put("/{id}", response_model=EmpSchema)
def update_employee(id: int, e: EmployeeUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    emp = db.query(Employee).filter(Employee.id == id).first()
    if not emp:
        raise HTTPException(404, "Employee not found")
    for k, v in e.model_dump(exclude_unset=True).items():
        setattr(emp, k, v)
    db.commit()
    db.refresh(emp)
    return emp


@router.delete("/{id}")
def delete_employee(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin"))):
    emp = db.query(Employee).filter(Employee.id == id).first()
    if not emp:
        raise HTTPException(404, "Employee not found")
    db.delete(emp)
    db.commit()
    return {"message": "Deleted"}


@router.post("/bulk-import")
def bulk_import_employees(file: UploadFile, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    """Bulk onboard employees from Excel. Columns: first_name, last_name, email, department_name, designation, salary, joining_date"""
    if not file.filename or not file.filename.endswith((".xlsx", ".xls")):
        raise HTTPException(400, "Upload Excel file (.xlsx)")
    data = file.file.read()
    wb = load_workbook(BytesIO(data), read_only=True)
    ws = wb.active
    rows = list(ws.iter_rows(min_row=2, values_only=True))
    dept_cache = {}
    created = 0
    errors = []
    for i, row in enumerate(rows):
        if not row or len(row) < 3:
            continue
        first_name = str(row[0] or "").strip()
        last_name = str(row[1] or "").strip()
        email = str(row[2] or "").strip()
        dept_name = str(row[3] or "").strip() if len(row) > 3 else ""
        designation = str(row[4] or "").strip() if len(row) > 4 else ""
        salary = float(row[5] or 0) if len(row) > 5 else 0
        join_str = str(row[6] or "").strip() if len(row) > 6 else ""

        if not email:
            continue
        if db.query(Employee).filter(Employee.email == email).first():
            errors.append(f"Row {i+2}: Email {email} exists")
            continue

        dept_id = None
        if dept_name and dept_name not in dept_cache:
            d = db.query(Department).filter(Department.name == dept_name).first()
            if d:
                dept_cache[dept_name] = d.id
            else:
                new_d = Department(name=dept_name)
                db.add(new_d)
                db.commit()
                db.refresh(new_d)
                dept_cache[dept_name] = new_d.id
        dept_id = dept_cache.get(dept_name)

        join_date = None
        if join_str:
            try:
                join_date = date.fromisoformat(join_str[:10])
            except Exception:
                pass

        emp = Employee(
            first_name=first_name or "Unknown",
            last_name=last_name or "",
            email=email,
            employee_id=generate_employee_id(db),
            department_id=dept_id,
            designation=designation or None,
            salary=salary or None,
            joining_date=join_date,
        )
        db.add(emp)
        created += 1
    db.commit()
    return {"created": created, "errors": errors}
