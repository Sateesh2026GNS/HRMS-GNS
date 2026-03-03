from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.role import Role, Permission
from app.schemas.role import (
    Role as RoleSchema,
    RoleCreate,
    RoleUpdate,
    Permission as PermissionSchema,
    PermissionBase,
    RolePermissionsUpdate,
)

router = APIRouter(prefix="/api/roles", tags=["roles"])


@router.get("/", response_model=List[RoleSchema])
def list_roles(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    return db.query(Role).all()


@router.post("/", response_model=RoleSchema)
def create_role(data: RoleCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Role(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=RoleSchema)
def get_role(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Role).filter(Role.id == id).first()
    if not obj:
        raise HTTPException(404, "Role not found")
    return obj


@router.put("/{id}", response_model=RoleSchema)
def update_role(id: int, data: RoleUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Role).filter(Role.id == id).first()
    if not obj:
        raise HTTPException(404, "Role not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_role(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Role).filter(Role.id == id).first()
    if not obj:
        raise HTTPException(404, "Role not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}


@router.put("/{id}/permissions", response_model=RoleSchema)
def update_role_permissions(id: int, data: RolePermissionsUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    role = db.query(Role).filter(Role.id == id).first()
    if not role:
        raise HTTPException(404, "Role not found")
    perms = db.query(Permission).filter(Permission.id.in_(data.permission_ids)).all() if data.permission_ids else []
    role.permissions = perms
    db.commit()
    db.refresh(role)
    return role


@router.get("/permissions/all", response_model=List[PermissionSchema])
def list_permissions(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    return db.query(Permission).all()


@router.post("/permissions", response_model=PermissionSchema)
def create_permission(data: PermissionBase, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = Permission(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.put("/permissions/{id}", response_model=PermissionSchema)
def update_permission(id: int, data: PermissionBase, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Permission).filter(Permission.id == id).first()
    if not obj:
        raise HTTPException(404, "Permission not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/permissions/{id}")
def delete_permission(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(Permission).filter(Permission.id == id).first()
    if not obj:
        raise HTTPException(404, "Permission not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
