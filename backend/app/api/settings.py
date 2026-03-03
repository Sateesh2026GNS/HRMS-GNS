from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.setting import Setting as SettingModel
from app.schemas.setting import Setting

router = APIRouter(prefix="/api/settings", tags=["settings"])


@router.get("/", response_model=List[Setting])
def get_settings(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    return db.query(SettingModel).all()


@router.post("/", response_model=List[Setting])
def upsert_settings(settings: List[Setting], db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    for item in settings:
        row = db.query(SettingModel).filter(SettingModel.key == item.key).first()
        if row:
            row.value = item.value
        else:
            db.add(SettingModel(key=item.key, value=item.value))
    db.commit()
    return db.query(SettingModel).all()
