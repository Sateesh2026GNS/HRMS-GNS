from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.overtime_setting import OvertimeSetting
from app.schemas.overtime_setting import OvertimeSetting as OvertimeSettingSchema, OvertimeSettingCreate, OvertimeSettingUpdate

router = APIRouter(prefix="/api/overtime-settings", tags=["overtime-settings"])


@router.get("/", response_model=List[OvertimeSettingSchema])
def list_settings(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(OvertimeSetting).all()


@router.post("/", response_model=OvertimeSettingSchema)
def create_setting(data: OvertimeSettingCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = OvertimeSetting(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.put("/{id}", response_model=OvertimeSettingSchema)
def update_setting(id: int, data: OvertimeSettingUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(OvertimeSetting).filter(OvertimeSetting.id == id).first()
    if not obj:
        raise HTTPException(404, "Overtime setting not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_setting(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(OvertimeSetting).filter(OvertimeSetting.id == id).first()
    if not obj:
        raise HTTPException(404, "Overtime setting not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
