from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.office_location import OfficeLocation

router = APIRouter(prefix="/api/office-locations", tags=["office-locations"])


class OfficeLocationSchema(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    radius_meters: float
    is_default: int
    class Config:
        from_attributes = True


class OfficeLocationCreate(BaseModel):
    name: str
    latitude: float
    longitude: float
    radius_meters: float = 500
    is_default: int = 0


@router.get("/", response_model=List[OfficeLocationSchema])
def list_locations(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    return db.query(OfficeLocation).all()


@router.post("/", response_model=OfficeLocationSchema)
def create_location(data: OfficeLocationCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    if data.is_default:
        db.query(OfficeLocation).update({"is_default": 0})
    loc = OfficeLocation(**data.model_dump())
    db.add(loc)
    db.commit()
    db.refresh(loc)
    return loc


@router.put("/{id}", response_model=OfficeLocationSchema)
def update_location(id: int, data: OfficeLocationCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    loc = db.query(OfficeLocation).filter(OfficeLocation.id == id).first()
    if not loc:
        raise HTTPException(404, "Not found")
    if data.is_default:
        db.query(OfficeLocation).update({"is_default": 0})
    for k, v in data.model_dump().items():
        setattr(loc, k, v)
    db.commit()
    db.refresh(loc)
    return loc


@router.delete("/{id}")
def delete_location(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    loc = db.query(OfficeLocation).filter(OfficeLocation.id == id).first()
    if not loc:
        raise HTTPException(404, "Not found")
    db.delete(loc)
    db.commit()
    return {"message": "Deleted"}
