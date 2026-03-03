from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.geofence import Geofence
from app.schemas.geofence import Geofence as GeofenceSchema, GeofenceCreate, GeofenceUpdate

router = APIRouter(prefix="/api/geofences", tags=["geofences"])


@router.get("/", response_model=List[GeofenceSchema])
def list_geofences(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Geofence).all()


@router.post("/", response_model=GeofenceSchema)
def create_geofence(data: GeofenceCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Geofence(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=GeofenceSchema)
def get_geofence(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(Geofence).filter(Geofence.id == id).first()
    if not obj:
        raise HTTPException(404, "Geofence not found")
    return obj


@router.put("/{id}", response_model=GeofenceSchema)
def update_geofence(id: int, data: GeofenceUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Geofence).filter(Geofence.id == id).first()
    if not obj:
        raise HTTPException(404, "Geofence not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_geofence(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Geofence).filter(Geofence.id == id).first()
    if not obj:
        raise HTTPException(404, "Geofence not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
