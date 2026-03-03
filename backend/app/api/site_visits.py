from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.site_visit import SiteVisit

router = APIRouter(prefix="/api/site-visits", tags=["site-visits"])


class SiteVisitSchema(BaseModel):
    id: int
    employee_id: int
    visit_date: date
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    purpose: Optional[str] = None
    visit_type: Optional[str] = None
    client_name: Optional[str] = None
    notes: Optional[str] = None
    photo_url: Optional[str] = None
    document_url: Optional[str] = None
    class Config:
        from_attributes = True


class SiteVisitCreate(BaseModel):
    employee_id: int
    visit_date: date
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    purpose: Optional[str] = None
    visit_type: Optional[str] = None
    client_name: Optional[str] = None
    notes: Optional[str] = None
    photo_url: Optional[str] = None
    document_url: Optional[str] = None


@router.get("/", response_model=List[SiteVisitSchema])
def list_visits(employee_id: Optional[int] = None, month: Optional[str] = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(SiteVisit)
    if employee_id:
        q = q.filter(SiteVisit.employee_id == employee_id)
    if month:
        y, m = map(int, month.split("-"))
        start = date(y, m, 1)
        from datetime import timedelta
        end = date(y, m + 1, 1) - timedelta(days=1) if m < 12 else date(y + 1, 1, 1) - timedelta(days=1)
        q = q.filter(SiteVisit.visit_date >= start, SiteVisit.visit_date <= end)
    return q.order_by(SiteVisit.visit_date.desc()).all()


@router.post("/", response_model=SiteVisitSchema)
def create_visit(data: SiteVisitCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    v = SiteVisit(**data.model_dump())
    db.add(v)
    db.commit()
    db.refresh(v)
    return v


@router.put("/{id}", response_model=SiteVisitSchema)
def update_visit(id: int, data: SiteVisitCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    v = db.query(SiteVisit).filter(SiteVisit.id == id).first()
    if not v:
        raise HTTPException(404, "Not found")
    for k, v2 in data.model_dump().items():
        setattr(v, k, v2)
    db.commit()
    db.refresh(v)
    return v


@router.delete("/{id}")
def delete_visit(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    v = db.query(SiteVisit).filter(SiteVisit.id == id).first()
    if not v:
        raise HTTPException(404, "Not found")
    db.delete(v)
    db.commit()
    return {"message": "Deleted"}
