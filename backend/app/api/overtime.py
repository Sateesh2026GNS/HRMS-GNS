from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.employee import Employee
from app.models.overtime import OvertimeRecord

router = APIRouter(prefix="/api/overtime", tags=["overtime"])


class OvertimeSchema(BaseModel):
    id: int
    employee_id: int
    date: date
    hours: float
    rate_multiplier: float
    amount: float
    status: str
    notes: Optional[str] = None
    class Config:
        from_attributes = True


class OvertimeCreate(BaseModel):
    employee_id: int
    date: date
    hours: float
    rate_multiplier: float = 1.5
    notes: Optional[str] = None


@router.get("/", response_model=List[OvertimeSchema])
def list_overtime(employee_id: Optional[int] = None, month: Optional[str] = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(OvertimeRecord)
    if employee_id:
        q = q.filter(OvertimeRecord.employee_id == employee_id)
    if month:
        y, m = map(int, month.split("-"))
        start = date(y, m, 1)
        end = date(y, m + 1, 1) if m < 12 else date(y + 1, 1, 1)
        from datetime import timedelta
        end = end - timedelta(days=1)
        q = q.filter(OvertimeRecord.date >= start, OvertimeRecord.date <= end)
    return q.all()


@router.post("/", response_model=OvertimeSchema)
def create_overtime(data: OvertimeCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    emp = db.query(Employee).filter(Employee.id == data.employee_id).first()
    if not emp:
        raise HTTPException(404, "Employee not found")
    hourly = (emp.salary or 0) / (22 * 8)  # 22 work days, 8 hrs
    amt = hourly * data.hours * data.rate_multiplier
    rec = OvertimeRecord(
        employee_id=data.employee_id,
        date=data.date,
        hours=data.hours,
        rate_multiplier=data.rate_multiplier,
        amount=round(amt, 2),
        notes=data.notes,
    )
    db.add(rec)
    db.commit()
    db.refresh(rec)
    return rec


@router.put("/{id}/approve")
def approve_overtime(id: int, status: str = "approved", db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    rec = db.query(OvertimeRecord).filter(OvertimeRecord.id == id).first()
    if not rec:
        raise HTTPException(404, "Not found")
    rec.status = status
    db.commit()
    return {"message": f"Overtime {status}"}


@router.delete("/{id}")
def delete_overtime(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    rec = db.query(OvertimeRecord).filter(OvertimeRecord.id == id).first()
    if not rec:
        raise HTTPException(404, "Not found")
    db.delete(rec)
    db.commit()
    return {"message": "Deleted"}
