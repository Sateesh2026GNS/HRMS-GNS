from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.employment_type import EmploymentType
from app.schemas.employment_type import EmploymentType as EmploymentTypeSchema, EmploymentTypeCreate, EmploymentTypeUpdate

router = APIRouter(prefix="/api/employment-types", tags=["employment-types"])


@router.get("/", response_model=List[EmploymentTypeSchema])
def list_employment_types(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(EmploymentType).all()


@router.post("/", response_model=EmploymentTypeSchema)
def create_employment_type(data: EmploymentTypeCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = EmploymentType(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=EmploymentTypeSchema)
def get_employment_type(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(EmploymentType).filter(EmploymentType.id == id).first()
    if not obj:
        raise HTTPException(404, "Employment type not found")
    return obj


@router.put("/{id}", response_model=EmploymentTypeSchema)
def update_employment_type(id: int, data: EmploymentTypeUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(EmploymentType).filter(EmploymentType.id == id).first()
    if not obj:
        raise HTTPException(404, "Employment type not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_employment_type(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(EmploymentType).filter(EmploymentType.id == id).first()
    if not obj:
        raise HTTPException(404, "Employment type not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
