from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.asset_category import AssetCategory
from app.schemas.asset import AssetCategory as AssetCategorySchema, AssetCategoryCreate, AssetCategoryUpdate

router = APIRouter(prefix="/api/asset-categories", tags=["asset-categories"])


@router.get("/", response_model=List[AssetCategorySchema])
def list_categories(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(AssetCategory).all()


@router.post("/", response_model=AssetCategorySchema)
def create_category(data: AssetCategoryCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = AssetCategory(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=AssetCategorySchema)
def get_category(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(AssetCategory).filter(AssetCategory.id == id).first()
    if not obj:
        raise HTTPException(404, "Asset category not found")
    return obj


@router.put("/{id}", response_model=AssetCategorySchema)
def update_category(id: int, data: AssetCategoryUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(AssetCategory).filter(AssetCategory.id == id).first()
    if not obj:
        raise HTTPException(404, "Asset category not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_category(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(AssetCategory).filter(AssetCategory.id == id).first()
    if not obj:
        raise HTTPException(404, "Asset category not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
