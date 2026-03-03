from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.salary_hold import SalaryHold
from app.schemas.salary_hold import SalaryHold as SalaryHoldSchema, SalaryHoldCreate, SalaryHoldUpdate

router = APIRouter(prefix="/api/salary-holds", tags=["salary-holds"])


@router.get("/", response_model=List[SalaryHoldSchema])
def list_holds(month: str = None, employee_id: int = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    q = db.query(SalaryHold)
    if month:
        q = q.filter(SalaryHold.month == month)
    if employee_id:
        q = q.filter(SalaryHold.employee_id == employee_id)
    return q.all()


@router.post("/", response_model=SalaryHoldSchema)
def create_hold(data: SalaryHoldCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = SalaryHold(**data.model_dump())
    if not obj.updated_at:
        obj.updated_at = date.today()
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=SalaryHoldSchema)
def get_hold(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryHold).filter(SalaryHold.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary hold not found")
    return obj


@router.put("/{id}", response_model=SalaryHoldSchema)
def update_hold(id: int, data: SalaryHoldUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryHold).filter(SalaryHold.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary hold not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    if not obj.updated_at:
        obj.updated_at = date.today()
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_hold(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryHold).filter(SalaryHold.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary hold not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
