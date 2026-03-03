from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import date
import json

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.salary_breakup import SalaryBreakup
from app.schemas.salary_breakup import SalaryBreakup as SalaryBreakupSchema, SalaryBreakupCreate, SalaryBreakupUpdate

router = APIRouter(prefix="/api/salary-breakups", tags=["salary-breakups"])


def _serialize(obj: SalaryBreakup):
    data = {}
    if obj.data:
        try:
            data = json.loads(obj.data)
        except Exception:
            data = {}
    return {
        "id": obj.id,
        "employee_id": obj.employee_id,
        "department_id": obj.department_id,
        "ctc_annual": obj.ctc_annual,
        "effective_from": obj.effective_from,
        "created_by": obj.created_by,
        "updated_by": obj.updated_by,
        "data": data,
        "created_at": obj.created_at,
    }


@router.get("/", response_model=List[SalaryBreakupSchema])
def list_breakups(employee_id: int = None, department_id: int = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    q = db.query(SalaryBreakup)
    if employee_id:
        q = q.filter(SalaryBreakup.employee_id == employee_id)
    if department_id:
        q = q.filter(SalaryBreakup.department_id == department_id)
    return [_serialize(s) for s in q.all()]


@router.post("/", response_model=SalaryBreakupSchema)
def create_breakup(data: SalaryBreakupCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = SalaryBreakup(
        employee_id=data.employee_id,
        department_id=data.department_id,
        ctc_annual=data.ctc_annual or 0,
        effective_from=data.effective_from,
        created_by=data.created_by or user.email,
        updated_by=data.updated_by or user.email,
        data=json.dumps(data.data or {}),
        created_at=data.created_at or date.today(),
    )
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return _serialize(obj)


@router.get("/{id}", response_model=SalaryBreakupSchema)
def get_breakup(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryBreakup).filter(SalaryBreakup.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary breakup not found")
    return _serialize(obj)


@router.put("/{id}", response_model=SalaryBreakupSchema)
def update_breakup(id: int, data: SalaryBreakupUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryBreakup).filter(SalaryBreakup.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary breakup not found")
    payload = data.model_dump(exclude_unset=True)
    if "data" in payload:
        obj.data = json.dumps(payload.pop("data") or {})
    for k, v in payload.items():
        setattr(obj, k, v)
    obj.updated_by = data.updated_by or user.email
    db.commit()
    db.refresh(obj)
    return _serialize(obj)


@router.delete("/{id}")
def delete_breakup(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(SalaryBreakup).filter(SalaryBreakup.id == id).first()
    if not obj:
        raise HTTPException(404, "Salary breakup not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
