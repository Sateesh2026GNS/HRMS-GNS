from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.asset import Asset
from app.schemas.asset import Asset as AssetSchema, AssetCreate, AssetUpdate

router = APIRouter(prefix="/api/assets", tags=["assets"])


@router.get("/", response_model=List[AssetSchema])
def list_assets(category_id: int = None, status: str = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(Asset)
    if category_id:
        q = q.filter(Asset.category_id == category_id)
    if status:
        q = q.filter(Asset.status == status)
    return q.all()


@router.post("/", response_model=AssetSchema)
def create_asset(data: AssetCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Asset(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=AssetSchema)
def get_asset(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(Asset).filter(Asset.id == id).first()
    if not obj:
        raise HTTPException(404, "Asset not found")
    return obj


@router.put("/{id}", response_model=AssetSchema)
def update_asset(id: int, data: AssetUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Asset).filter(Asset.id == id).first()
    if not obj:
        raise HTTPException(404, "Asset not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_asset(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Asset).filter(Asset.id == id).first()
    if not obj:
        raise HTTPException(404, "Asset not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
