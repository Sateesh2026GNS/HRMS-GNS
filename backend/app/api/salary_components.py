from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.salary_component import SalaryComponent
from app.schemas.salary_component import SalaryComponent as SalaryComponentSchema, SalaryComponentCreate, SalaryComponentUpdate

router = APIRouter(prefix="/api/salary-components", tags=["salary-components"])


@router.get("/", response_model=List[SalaryComponentSchema])
def list_components(category: str = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(SalaryComponent)
    if category:
        q = q.filter(SalaryComponent.category == category)
    return q.all()


@router.post("/", response_model=SalaryComponentSchema)
def create_component(data: SalaryComponentCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = SalaryComponent(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=SalaryComponentSchema)
def get_component(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(SalaryComponent).filter(SalaryComponent.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary component not found")
    return obj


@router.put("/{id}", response_model=SalaryComponentSchema)
def update_component(id: int, data: SalaryComponentUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryComponent).filter(SalaryComponent.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary component not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_component(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryComponent).filter(SalaryComponent.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary component not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
