from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Dict

from app.core.database import get_db
from app.core.security import require_roles
from app.models.user import User
from app.models.payroll import Payroll

router = APIRouter(prefix="/api/monthly-pay", tags=["monthly-pay"])


@router.get("/", response_model=List[Dict])
def monthly_pay_summary(year: int, db: Session = Depends(get_db), user: User = Depends(require_roles("admin", "hr", "employee"))):
    q = (
        db.query(Payroll.month, func.sum(Payroll.net_salary).label("total_net"))
        .filter(Payroll.month.like(f"{year}-%"))
        .group_by(Payroll.month)
        .order_by(Payroll.month)
    )
    return [{"month": row[0], "total_net": float(row[1] or 0)} for row in q.all()]
