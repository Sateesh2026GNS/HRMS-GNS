from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.branch import Branch
from app.schemas.branch import Branch as BranchSchema, BranchCreate, BranchUpdate

router = APIRouter(prefix="/api/branches", tags=["branches"])


@router.get("/", response_model=List[BranchSchema])
def list_branches(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Branch).all()


@router.post("/", response_model=BranchSchema)
def create_branch(data: BranchCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Branch(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=BranchSchema)
def get_branch(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(Branch).filter(Branch.id == id).first()
    if not obj:
        raise HTTPException(404, "Branch not found")
    return obj


@router.put("/{id}", response_model=BranchSchema)
def update_branch(id: int, data: BranchUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Branch).filter(Branch.id == id).first()
    if not obj:
        raise HTTPException(404, "Branch not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_branch(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Branch).filter(Branch.id == id).first()
    if not obj:
        raise HTTPException(404, "Branch not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
