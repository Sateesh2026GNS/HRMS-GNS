from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.leave_type import LeaveType
from app.schemas.leave_type import LeaveType as LeaveTypeSchema, LeaveTypeCreate, LeaveTypeUpdate

router = APIRouter(prefix="/api/leave-types", tags=["leave-types"])


@router.get("/", response_model=List[LeaveTypeSchema])
def list_leave_types(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(LeaveType).all()


@router.post("/", response_model=LeaveTypeSchema)
def create_leave_type(data: LeaveTypeCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = LeaveType(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=LeaveTypeSchema)
def get_leave_type(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(LeaveType).filter(LeaveType.id == id).first()
    if not obj:
        raise HTTPException(404, "Leave type not found")
    return obj


@router.put("/{id}", response_model=LeaveTypeSchema)
def update_leave_type(id: int, data: LeaveTypeUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(LeaveType).filter(LeaveType.id == id).first()
    if not obj:
        raise HTTPException(404, "Leave type not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_leave_type(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(LeaveType).filter(LeaveType.id == id).first()
    if not obj:
        raise HTTPException(404, "Leave type not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
