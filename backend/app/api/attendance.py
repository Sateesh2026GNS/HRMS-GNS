from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date, datetime, timedelta
import math

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.attendance import Attendance
from app.models.office_location import OfficeLocation
from app.schemas.attendance import Attendance as AttSchema, AttendanceCreate, CheckInOut

router = APIRouter(prefix="/api/attendance", tags=["attendance"])


def _haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))
    return R * c


def _check_geofence(db: Session, lat: float, lng: float) -> None:
    if lat is None or lng is None:
        return
    office = db.query(OfficeLocation).filter(OfficeLocation.is_default == 1).first()
    if not office:
        return
    dist_km = _haversine_km(float(office.latitude), float(office.longitude), lat, lng)
    dist_m = dist_km * 1000
    if dist_m > office.radius_meters:
        raise HTTPException(400, f"Check-in outside geo-fence. You are {int(dist_m)}m away (max {int(office.radius_meters)}m)")


@router.get("/", response_model=List[AttSchema])
def get_attendance(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(Attendance).all()


@router.post("/checkin", response_model=AttSchema)
def check_in(body: CheckInOut, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    today = date.today()
    existing = db.query(Attendance).filter(Attendance.employee_id == body.employee_id, Attendance.date == today).first()
    if existing:
        raise HTTPException(400, "Already checked in today")
    _check_geofence(db, body.latitude, body.longitude)
    att = Attendance(
        employee_id=body.employee_id, date=today, check_in=datetime.now(), status="present",
        check_in_lat=str(body.latitude) if body.latitude else None,
        check_in_lng=str(body.longitude) if body.longitude else None,
    )
    db.add(att)
    db.commit()
    db.refresh(att)
    return att


@router.post("/checkout", response_model=AttSchema)
def check_out(body: CheckInOut, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    today = date.today()
    att = db.query(Attendance).filter(Attendance.employee_id == body.employee_id, Attendance.date == today).first()
    if not att:
        raise HTTPException(404, "No check-in found for today")
    if att.check_out:
        raise HTTPException(400, "Already checked out")
    _check_geofence(db, body.latitude, body.longitude)
    att.check_out = datetime.now()
    att.check_out_lat = str(body.latitude) if body.latitude else None
    att.check_out_lng = str(body.longitude) if body.longitude else None
    db.commit()
    db.refresh(att)
    return att


@router.get("/report", response_model=List[AttSchema])
def get_report(employee_id: int = None, month: str = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(Attendance)
    if employee_id:
        q = q.filter(Attendance.employee_id == employee_id)
    if month:
        y, m = map(int, month.split("-"))
        start = date(y, m, 1)
        end = date(y, m + 1, 1) - timedelta(days=1) if m < 12 else date(y + 1, 1, 1) - timedelta(days=1)
        q = q.filter(Attendance.date >= start, Attendance.date <= end)
    return q.all()


@router.post("/", response_model=AttSchema)
def create_attendance(a: AttendanceCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    att = Attendance(**a.model_dump())
    db.add(att)
    db.commit()
    db.refresh(att)
    return att


@router.delete("/{id}")
def delete_attendance(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    att = db.query(Attendance).filter(Attendance.id == id).first()
    if not att:
        raise HTTPException(404, "Not found")
    db.delete(att)
    db.commit()
    return {"message": "Deleted"}
