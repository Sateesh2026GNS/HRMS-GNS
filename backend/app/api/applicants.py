from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.applicant import Applicant
from app.models.job import Job
from app.models.employee import Employee

router = APIRouter(prefix="/api/applicants", tags=["applicants"])


class ApplicantSchema(BaseModel):
    id: int
    job_id: int
    name: str
    email: str
    phone: Optional[str] = None
    status: str
    applied_date: date
    resume_url: Optional[str] = None
    offer_sent_date: Optional[date] = None
    employee_id: Optional[int] = None
    class Config:
        from_attributes = True


class ApplicantCreate(BaseModel):
    job_id: int
    name: str
    email: str
    phone: Optional[str] = None
    resume_url: Optional[str] = None


@router.get("/", response_model=List[ApplicantSchema])
def list_applicants(job_id: Optional[int] = None, status: Optional[str] = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(Applicant)
    if job_id:
        q = q.filter(Applicant.job_id == job_id)
    if status:
        q = q.filter(Applicant.status == status)
    return q.order_by(Applicant.applied_date.desc()).all()


@router.post("/", response_model=ApplicantSchema)
def create_applicant(data: ApplicantCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    job = db.query(Job).filter(Job.id == data.job_id).first()
    if not job:
        raise HTTPException(404, "Job not found")
    job.applicants = (job.applicants or 0) + 1
    app = Applicant(
        job_id=data.job_id,
        name=data.name,
        email=data.email,
        phone=data.phone,
        resume_url=data.resume_url,
        applied_date=date.today(),
    )
    db.add(app)
    db.commit()
    db.refresh(app)
    return app


@router.put("/{id}/status")
def update_status(id: int, status: str, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    app = db.query(Applicant).filter(Applicant.id == id).first()
    if not app:
        raise HTTPException(404, "Not found")
    app.status = status
    if status == "offered":
        app.offer_sent_date = date.today()
    db.commit()
    return {"message": f"Status updated to {status}"}


@router.post("/{id}/hire")
def hire_applicant(id: int, employee_id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    app = db.query(Applicant).filter(Applicant.id == id).first()
    if not app:
        raise HTTPException(404, "Applicant not found")
    emp = db.query(Employee).filter(Employee.id == employee_id).first()
    if not emp:
        raise HTTPException(404, "Employee not found")
    app.status = "hired"
    app.employee_id = employee_id
    db.commit()
    return {"message": "Applicant hired"}


@router.delete("/{id}")
def delete_applicant(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    app = db.query(Applicant).filter(Applicant.id == id).first()
    if not app:
        raise HTTPException(404, "Not found")
    job = db.query(Job).filter(Job.id == app.job_id).first()
    if job and job.applicants > 0:
        job.applicants -= 1
    db.delete(app)
    db.commit()
    return {"message": "Deleted"}
