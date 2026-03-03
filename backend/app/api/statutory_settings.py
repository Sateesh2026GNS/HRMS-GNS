from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import json

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.statutory_setting import StatutorySetting
from app.schemas.statutory_setting import StatutorySetting as StatutorySettingSchema, StatutorySettingCreate, StatutorySettingUpdate

router = APIRouter(prefix="/api/statutory-settings", tags=["statutory-settings"])


def _serialize(obj: StatutorySetting):
    data = {}
    if obj.data:
        try:
            data = json.loads(obj.data)
        except Exception:
            data = {}
    return {
        "id": obj.id,
        "setting_type": obj.setting_type,
        "data": data,
        "is_active": obj.is_active,
    }


@router.get("/", response_model=List[StatutorySettingSchema])
def list_settings(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return [_serialize(s) for s in db.query(StatutorySetting).all()]


@router.get("/{setting_type}", response_model=StatutorySettingSchema)
def get_setting(setting_type: str, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(StatutorySetting).filter(StatutorySetting.setting_type == setting_type).first()
    if not obj:
        raise HTTPException(404, "Setting not found")
    return _serialize(obj)


@router.post("/", response_model=StatutorySettingSchema)
def create_setting(data: StatutorySettingCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = StatutorySetting(
        setting_type=data.setting_type,
        data=json.dumps(data.data or {}),
        is_active=data.is_active,
    )
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return _serialize(obj)


@router.put("/{setting_type}", response_model=StatutorySettingSchema)
def update_setting(setting_type: str, data: StatutorySettingUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(StatutorySetting).filter(StatutorySetting.setting_type == setting_type).first()
    if not obj:
        raise HTTPException(404, "Setting not found")
    if data.data is not None:
        obj.data = json.dumps(data.data)
    if data.is_active is not None:
        obj.is_active = data.is_active
    db.commit()
    db.refresh(obj)
    return _serialize(obj)


@router.delete("/{setting_type}")
def delete_setting(setting_type: str, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(StatutorySetting).filter(StatutorySetting.setting_type == setting_type).first()
    if not obj:
        raise HTTPException(404, "Setting not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
