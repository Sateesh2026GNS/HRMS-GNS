from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.payroll import Payroll
from app.models.employee import Employee
from app.schemas.payroll import Payroll as PayrollSchema, PayrollCreate

router = APIRouter(prefix="/api/payroll", tags=["payroll"])


@router.get("/", response_model=List[PayrollSchema])
def get_payroll(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    return db.query(Payroll).all()


@router.post("/", response_model=PayrollSchema)
def create_payroll(p: PayrollCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    emp = db.query(Employee).filter(Employee.id == p.employee_id).first()
    if not emp:
        raise HTTPException(404, "Employee not found")
    net = (p.basic_salary or emp.salary or 0) + (p.allowances or 0) - (p.deductions or 0)
    data = p.model_dump()
    data["basic_salary"] = data.get("basic_salary") or emp.salary or 0
    data["net_salary"] = net
    payroll = Payroll(**data)
    db.add(payroll)
    db.commit()
    db.refresh(payroll)
    return payroll


@router.get("/{id}", response_model=PayrollSchema)
def get_payroll_by_id(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    p = db.query(Payroll).filter(Payroll.id == id).first()
    if not p:
        raise HTTPException(404, "Not found")
    return p


@router.delete("/{id}")
def delete_payroll(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin"))):
    p = db.query(Payroll).filter(Payroll.id == id).first()
    if not p:
        raise HTTPException(404, "Not found")
    db.delete(p)
    db.commit()
    return {"message": "Deleted"}
