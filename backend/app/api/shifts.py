from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.shift import Shift

router = APIRouter(prefix="/api/shifts", tags=["shifts"])


class ShiftSchema(BaseModel):
    id: int
    name: str
    start_time: str
    end_time: str
    is_night_shift: int
    overtime_rate_multiplier: int
    class Config:
        from_attributes = True


class ShiftCreate(BaseModel):
    name: str
    start_time: str = "09:00"
    end_time: str = "18:00"
    is_night_shift: int = 0
    overtime_rate_multiplier: int = 150


@router.get("/", response_model=List[ShiftSchema])
def list_shifts(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Shift).all()


@router.post("/", response_model=ShiftSchema)
def create_shift(data: ShiftCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    s = Shift(**data.model_dump())
    db.add(s)
    db.commit()
    db.refresh(s)
    return s


@router.put("/{id}", response_model=ShiftSchema)
def update_shift(id: int, data: ShiftCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    s = db.query(Shift).filter(Shift.id == id).first()
    if not s:
        raise HTTPException(404, "Not found")
    for k, v in data.model_dump().items():
        setattr(s, k, v)
    db.commit()
    db.refresh(s)
    return s


@router.delete("/{id}")
def delete_shift(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    s = db.query(Shift).filter(Shift.id == id).first()
    if not s:
        raise HTTPException(404, "Not found")
    db.delete(s)
    db.commit()
    return {"message": "Deleted"}
