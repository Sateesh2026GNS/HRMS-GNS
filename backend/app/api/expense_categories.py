from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.expense_category import ExpenseCategory
from app.schemas.expense_category import ExpenseCategory as ExpenseCategorySchema, ExpenseCategoryCreate, ExpenseCategoryUpdate

router = APIRouter(prefix="/api/expense-categories", tags=["expense-categories"])


@router.get("/", response_model=List[ExpenseCategorySchema])
def list_expense_categories(db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    return db.query(ExpenseCategory).all()


@router.post("/", response_model=ExpenseCategorySchema)
def create_expense_category(data: ExpenseCategoryCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = ExpenseCategory(**data.model_dump())
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


@router.get("/{id}", response_model=ExpenseCategorySchema)
def get_expense_category(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    obj = db.query(ExpenseCategory).filter(ExpenseCategory.id == id).first()
    if not obj:
        raise HTTPException(404, "Expense category not found")
    return obj


@router.put("/{id}", response_model=ExpenseCategorySchema)
def update_expense_category(id: int, data: ExpenseCategoryUpdate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(ExpenseCategory).filter(ExpenseCategory.id == id).first()
    if not obj:
        raise HTTPException(404, "Expense category not found")
    for k, v in data.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.commit()
    db.refresh(obj)
    return obj


@router.delete("/{id}")
def delete_expense_category(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    obj = db.query(ExpenseCategory).filter(ExpenseCategory.id == id).first()
    if not obj:
        raise HTTPException(404, "Expense category not found")
    db.delete(obj)
    db.commit()
    return {"message": "Deleted"}
