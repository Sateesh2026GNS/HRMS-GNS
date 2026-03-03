from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import get_current_user, require_roles
from app.models.user import User
from app.models.department import Department
from app.schemas.employee import Department as DeptSchema, DepartmentCreate

router = APIRouter(prefix="/api/departments", tags=["departments"])

@router.get("/", response_model=List[DeptSchema])
def get_departments(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Department).all()


@router.post("/", response_model=DeptSchema)
def create_department(d: DepartmentCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    db_dept = Department(**d.model_dump())
    db.add(db_dept)
    db.commit()
    db.refresh(db_dept)
    return db_dept


@router.get("/{id}", response_model=DeptSchema)
def get_department(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    dept = db.query(Department).filter(Department.id == id).first()
    if not dept:
        raise HTTPException(404, "Department not found")
    return dept


@router.put("/{id}", response_model=DeptSchema)
def update_department(id: int, d: DepartmentCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    dept = db.query(Department).filter(Department.id == id).first()
    if not dept:
        raise HTTPException(404, "Department not found")
    for k, v in d.model_dump().items():
        setattr(dept, k, v)
    db.commit()
    db.refresh(dept)
    return dept


@router.delete("/{id}")
def delete_department(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin"))):
    dept = db.query(Department).filter(Department.id == id).first()
    if not dept:
        raise HTTPException(404, "Department not found")
    db.delete(dept)
    db.commit()
    return {"message": "Deleted"}
