from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.payslip import Payslip
from app.schemas.payslip import Payslip as PayslipSchema, PayslipCreate, PayslipUpdate

router = APIRouter(prefix="/api/payslips", tags=["payslips"])


@router.get("/", response_model=List[PayslipSchema])
def list_payslips(employee_id: int = None, year: int = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(Payslip)
    if employee_id:
        q = q.filter(Payslip.employee_id == employee_id)
    if year:
        q = q.filter(Payslip.month.like(f"{year}-%"))
    return q.all()


@router.post("/", response_model=PayslipSchema)
def create_payslip(data: PayslipCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Payslip(**data.model_dump())
    if not obj.generated_on:
        obj.generated_on = date.today()
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=PayslipSchema)
def get_payslip(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(Payslip).filter(Payslip.id == id).first()
    if not obj:
        raise HTTPException(404, "Payslip not found")
    return obj


@router.put("/{id}", response_model=PayslipSchema)
def update_payslip(id: int, data: PayslipUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Payslip).filter(Payslip.id == id).first()
    if not obj:
        raise HTTPException(404, "Payslip not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_payslip(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Payslip).filter(Payslip.id == id).first()
    if not obj:
        raise HTTPException(404, "Payslip not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
