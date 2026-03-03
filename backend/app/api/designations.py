from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.designation import Designation
from app.schemas.designation import Designation as DesignationSchema, DesignationCreate, DesignationUpdate

router = APIRouter(prefix="/api/designations", tags=["designations"])


@router.get("/", response_model=List[DesignationSchema])
def list_designations(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Designation).all()


@router.post("/", response_model=DesignationSchema)
def create_designation(data: DesignationCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Designation(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=DesignationSchema)
def get_designation(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(Designation).filter(Designation.id == id).first()
    if not obj:
        raise HTTPException(404, "Designation not found")
    return obj


@router.put("/{id}", response_model=DesignationSchema)
def update_designation(id: int, data: DesignationUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Designation).filter(Designation.id == id).first()
    if not obj:
        raise HTTPException(404, "Designation not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_designation(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Designation).filter(Designation.id == id).first()
    if not obj:
        raise HTTPException(404, "Designation not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
