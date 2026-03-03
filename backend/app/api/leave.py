from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.leave import Leave
from app.schemas.leave import Leave as LeaveSchema, LeaveCreate, LeaveUpdate

router = APIRouter(prefix="/api/leave", tags=["leave"])


@router.get("/", response_model=List[LeaveSchema])
def get_leave(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Leave).all()


@router.get("/history", response_model=List[LeaveSchema])
def get_history(employee_id: int = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(Leave)
    if employee_id:
        q = q.filter(Leave.employee_id == employee_id)
    return q.order_by(Leave.start_date.desc()).all()


@router.post("/apply", response_model=LeaveSchema)
def apply_leave(l: LeaveCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    leave = Leave(**l.model_dump())
    db.add(leave)
    db.commit()
    db.refresh(leave)
    return leave


@router.put("/{id}/approve", response_model=LeaveSchema)
def approve_leave(id: int, status: str = "approved", db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    leave = db.query(Leave).filter(Leave.id == id).first()
    if not leave:
        raise HTTPException(404, "Leave not found")
    leave.status = status if status in ("approved", "rejected") else "approved"
    db.commit()
    db.refresh(leave)
    return leave


@router.put("/{id}", response_model=LeaveSchema)
def update_leave(id: int, u: LeaveUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    leave = db.query(Leave).filter(Leave.id == id).first()
    if not leave:
        raise HTTPException(404, "Leave not found")
    if u.status:
        leave.status = u.status
    db.commit()
    db.refresh(leave)
    return leave


@router.delete("/{id}")
def delete_leave(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    leave = db.query(Leave).filter(Leave.id == id).first()
    if not leave:
        raise HTTPException(404, "Leave not found")
    db.delete(leave)
    db.commit()
    return {"message": "Deleted"}
