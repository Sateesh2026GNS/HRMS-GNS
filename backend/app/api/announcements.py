from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.announcement import Announcement
from app.schemas.announcement import Announcement as AnnouncementSchema, AnnouncementCreate, AnnouncementUpdate

router = APIRouter(prefix="/api/announcements", tags=["announcements"])


@router.get("/", response_model=List[AnnouncementSchema])
def list_announcements(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Announcement).order_by(Announcement.id.desc()).all()


@router.post("/", response_model=AnnouncementSchema)
def create_announcement(data: AnnouncementCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Announcement(**data.model_dump())
    obj.created_at = date.today()
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=AnnouncementSchema)
def get_announcement(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(Announcement).filter(Announcement.id == id).first()
    if not obj:
        raise HTTPException(404, "Announcement not found")
    return obj


@router.put("/{id}", response_model=AnnouncementSchema)
def update_announcement(id: int, data: AnnouncementUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Announcement).filter(Announcement.id == id).first()
    if not obj:
        raise HTTPException(404, "Announcement not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_announcement(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Announcement).filter(Announcement.id == id).first()
    if not obj:
        raise HTTPException(404, "Announcement not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
