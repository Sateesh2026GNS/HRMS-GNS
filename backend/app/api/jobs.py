from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.job import Job as JobModel
from app.schemas.job import Job, JobCreate, JobUpdate

router = APIRouter(prefix="/api/jobs", tags=["jobs"])


@router.get("/", response_model=List[Job])
def list_jobs(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(JobModel).all()


@router.post("/", response_model=Job)
def create_job(body: JobCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    job = JobModel(**body.model_dump())
    db.add(job)
    db.commit()
    db.refresh(job)
    return job


@router.put("/{job_id}", response_model=Job)
def update_job(job_id: int, body: JobUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    job = db.query(JobModel).filter(JobModel.id == job_id).first()
    if not job:
        raise HTTPException(404, "Job not found")
    for k, v in body.model_dump(exclude_unset=True).items():
        setattr(job, k, v)
    db.commit()
    db.refresh(job)
    return job


@router.delete("/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin"))):
    job = db.query(JobModel).filter(JobModel.id == job_id).first()
    if not job:
        raise HTTPException(404, "Job not found")
    db.delete(job)
    db.commit()
    return {"message": "Deleted"}
