from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.asset_allocation import AssetAllocation
from app.models.asset import Asset
from app.schemas.asset import AssetAllocation as AssetAllocationSchema, AssetAllocationCreate, AssetAllocationUpdate

router = APIRouter(prefix="/api/asset-allocations", tags=["asset-allocations"])


@router.get("/", response_model=List[AssetAllocationSchema])
def list_allocations(employee_id: int = None, asset_id: int = None, status: str = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(AssetAllocation)
    if employee_id:
        q = q.filter(AssetAllocation.employee_id == employee_id)
    if asset_id:
        q = q.filter(AssetAllocation.asset_id == asset_id)
    if status:
        q = q.filter(AssetAllocation.status == status)
    return q.all()


@router.post("/", response_model=AssetAllocationSchema)
def create_allocation(data: AssetAllocationCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    asset = db.query(Asset).filter(Asset.id == data.asset_id).first()
    if not asset:
        raise HTTPException(404, "Asset not found")
    if data.status == "allocated":
        asset.status = "allocated"
    obj = AssetAllocation(**data.model_dump())
    if not obj.allocated_on:
        obj.allocated_on = date.today()
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=AssetAllocationSchema)
def get_allocation(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(AssetAllocation).filter(AssetAllocation.id == id).first()
    if not obj:
        raise HTTPException(404, "Allocation not found")
    return obj


@router.put("/{id}", response_model=AssetAllocationSchema)
def update_allocation(id: int, data: AssetAllocationUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(AssetAllocation).filter(AssetAllocation.id == id).first()
    if not obj:
        raise HTTPException(404, "Allocation not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    if data.status == "returned":
        obj.returned_on = obj.returned_on or date.today()
        asset = db.query(Asset).filter(Asset.id == obj.asset_id).first()
        if asset:
            asset.status = "available"
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_allocation(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(AssetAllocation).filter(AssetAllocation.id == id).first()
    if not obj:
        raise HTTPException(404, "Allocation not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
