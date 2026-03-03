from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import date

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.expense import Expense

router = APIRouter(prefix="/api/expenses", tags=["expenses"])


class ExpenseSchema(BaseModel):
    id: int
    employee_id: int
    amount: float
    category: str
    date: date
    description: Optional[str] = None
    receipt_url: Optional[str] = None
    status: str
    class Config:
        from_attributes = True


class ExpenseCreate(BaseModel):
    employee_id: int
    amount: float
    category: str
    date: date
    description: Optional[str] = None
    receipt_url: Optional[str] = None


@router.get("/", response_model=List[ExpenseSchema])
def list_expenses(employee_id: Optional[int] = None, month: Optional[str] = None, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = db.query(Expense)
    if employee_id:
        q = q.filter(Expense.employee_id == employee_id)
    if month:
        y, m = map(int, month.split("-"))
        start = date(y, m, 1)
        from datetime import timedelta
        end = date(y, m + 1, 1) - timedelta(days=1) if m < 12 else date(y + 1, 1, 1) - timedelta(days=1)
        q = q.filter(Expense.date >= start, Expense.date <= end)
    return q.all()


@router.post("/", response_model=ExpenseSchema)
def create_expense(data: ExpenseCreate, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    exp = Expense(**data.model_dump())
    db.add(exp)
    db.commit()
    db.refresh(exp)
    return exp


@router.put("/{id}/approve")
def approve_expense(id: int, status: str = "approved", db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    exp = db.query(Expense).filter(Expense.id == id).first()
    if not exp:
        raise HTTPException(404, "Not found")
    exp.status = status
    db.commit()
    return {"message": f"Expense {status}"}


@router.delete("/{id}")
def delete_expense(id: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr"))):
    exp = db.query(Expense).filter(Expense.id == id).first()
    if not exp:
        raise HTTPException(404, "Not found")
    db.delete(exp)
    db.commit()
    return {"message": "Deleted"}
