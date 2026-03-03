# HRMS - Human Resource Management System

A full-stack HRMS with **JWT authentication**, **role-based access** (Admin, HR, Employee), **React JS** frontend, **FastAPI** backend, and **SQLite** database.

## Features

### Phase 1 (Core)
- **Authentication** – JWT login/signup
- **Roles** – Admin, HR, Employee with RBAC
- **Employee Management** – CRUD, employee_id (EMP001), designation, salary, joining_date, status
- **Departments** – Create, edit, delete
- **Attendance** – Check-in/check-out, manual records, monthly report
- **Leave** – Apply, approve/reject (sick, casual, annual)

### Phase 2
- **Payroll** – Basic salary, allowances, deductions, payslip generation
- **Dashboard** – Total employees, present/absent today, pending leave, payroll summary

### Phase 3 (Extended)
- **Geo-fencing** – Check-in/check-out validated by distance from office location
- **Shift & Overtime** – 24-hour shift cycles, overtime logging & approval
- **Excel Reports** – Export attendance, payroll, employees to Excel
- **Expense Management** – Submit expenses, approve/reject workflow
- **Sales Force Tracking** – Log site visits with geo, purpose, client
- **Hiring Automation** – Applicants, offer letters, bulk employee import

## Project Structure

```
HRMS/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/                   # config, security, database
│   │   ├── models/                 # SQLAlchemy models
│   │   │   ├── user.py
│   │   │   ├── department.py
│   │   │   ├── employee.py
│   │   │   ├── attendance.py
│   │   │   ├── leave.py
│   │   │   ├── payroll.py
│   │   │   ├── office_location.py
│   │   │   ├── shift.py
│   │   │   ├── overtime.py
│   │   │   ├── expense.py
│   │   │   ├── site_visit.py
│   │   │   ├── applicant.py
│   │   │   ├── leave_type.py
│   │   │   ├── designation.py
│   │   │   ├── employment_type.py
│   │   │   ├── expense_category.py
│   │   │   ├── branch.py
│   │   │   ├── geofence.py
│   │   │   ├── announcement.py
│   │   │   ├── role.py
│   │   │   ├── salary_component.py
│   │   │   ├── overtime_setting.py
│   │   │   ├── statutory_setting.py
│   │   │   ├── salary_breakup.py
│   │   │   ├── salary_hold.py
│   │   │   ├── payslip.py
│   │   │   ├── asset_category.py
│   │   │   ├── asset.py
│   │   │   └── asset_allocation.py
│   │   ├── schemas/                # Pydantic schemas
│   │   ├── services/               # business logic
│   │   └── api/                    # FastAPI routers
│   │       ├── auth.py
│   │       ├── dashboard.py
│   │       ├── departments.py
│   │       ├── employees.py
│   │       ├── attendance.py
│   │       ├── leave.py
│   │       ├── payroll.py
│   │       ├── office_locations.py
│   │       ├── shifts.py
│   │       ├── overtime.py
│   │       ├── expenses.py
│   │       ├── site_visits.py
│   │       ├── applicants.py
│   │       ├── reports.py
│   │       ├── leave_types.py
│   │       ├── designations.py
│   │       ├── employment_types.py
│   │       ├── expense_categories.py
│   │       ├── branches.py
│   │       ├── geofences.py
│   │       ├── announcements.py
│   │       ├── roles.py
│   │       ├── salary_components.py
│   │       ├── overtime_settings.py
│   │       ├── statutory_settings.py
│   │       ├── salary_breakups.py
│   │       ├── salary_holds.py
│   │       ├── payslips.py
│   │       ├── asset_categories.py
│   │       ├── assets.py
│   │       ├── asset_allocations.py
│   │       └── monthly_pay.py
│   ├── hrms_v2.db                  # SQLite DB (created on first run)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api.js                  # API client
│   │   ├── App.jsx
│   │   ├── AppPreview.jsx
│   │   ├── components/             # shared UI components
│   │   ├── context/                # auth/context providers
│   │   ├── pages/                  # all screens
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Departments.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── AttendanceApproval.jsx
│   │   │   ├── Leave.jsx
│   │   │   ├── LeaveApprovals.jsx
│   │   │   ├── LeavePlans.jsx
│   │   │   ├── LeaveAdjustment.jsx
│   │   │   ├── Holiday.jsx
│   │   │   ├── Payroll.jsx
│   │   │   ├── ShiftsOvertime.jsx
│   │   │   ├── ManageShifts.jsx
│   │   │   ├── ManageMonthlyShifts.jsx
│   │   │   ├── SetWeeklyOff.jsx
│   │   │   ├── SiteVisits.jsx
│   │   │   ├── Expenses.jsx
│   │   │   ├── MISReports.jsx
│   │   │   ├── AttendanceReport.jsx
│   │   │   ├── LeaveReport.jsx
│   │   │   ├── ExpenseReport.jsx
│   │   │   ├── SiteVisitReport.jsx
│   │   │   ├── EmployeeReport.jsx
│   │   │   ├── Recruitment.jsx
│   │   │   ├── Announcements.jsx
│   │   │   ├── OrganizationSetup.jsx
│   │   │   ├── RolesPermissions.jsx
│   │   │   ├── Settings.jsx
│   │   │   ├── SalaryComponents.jsx
│   │   │   ├── StatutoryComponents.jsx
│   │   │   ├── SalaryBreakup.jsx
│   │   │   ├── MonthlyPay.jsx
│   │   │   ├── SalaryOnHold.jsx
│   │   │   ├── Payslips.jsx
│   │   │   ├── AssetManagement.jsx
│   │   │   ├── Preboarding.jsx
│   │   │   ├── EmployeeOnboarding.jsx
│   │   │   └── Placeholder.jsx
│   │   └── assets/                 # static assets
│   └── package.json
└── README.md
```

## Frontend Pages

- Authentication: Login, Register
- Core: Dashboard, Departments, Employees, Attendance, Leave, Payroll, Recruitment
- Operations: Shifts/Overtime, Site Visits, Expenses
- Reports: MIS Reports, Attendance Report, Leave Report, Expense Report, Site Visit Report, Employee Report
- HR Config: Organization Setup, Roles & Permissions, Settings
- Salary: Salary Components, Statutory Components, Salary Breakup, Monthly Pay, Salary On Hold, Payslips
- Assets: Company Assets, Allocate Assets, Mapped Assets
- Onboarding: Preboarding, Employee Onboarding

## Setup

### 1. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

- API: http://localhost:8001  
- Docs: http://localhost:8001/docs  
- Default admin: `admin@hrms.com` / `admin123` (created on first run)

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

- App: http://localhost:5173

### 3. Database (DB Browser for SQLite)

- File: `backend/hrms_v2.db`
- Tables: `users`, `departments`, `employees`, `attendance`, `leave`, `payroll`, `office_locations`, `shifts`, `overtime_records`, `expenses`, `site_visits`, `applicants`, `leave_types`, `designations`, `employment_types`, `expense_categories`, `branches`, `geofences`, `announcements`, `roles`, `permissions`, `role_permissions`, `salary_components`, `overtime_settings`, `statutory_settings`, `salary_breakups`, `salary_holds`, `payslips`, `asset_categories`, `assets`, `asset_allocations`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register |
| POST | /api/auth/login | Login (returns JWT) |
| GET | /api/dashboard/ | Dashboard stats |
| CRUD | /api/departments/ | Departments |
| CRUD | /api/employees/ | Employees |
| POST | /api/attendance/checkin | Check in |
| POST | /api/attendance/checkout | Check out |
| GET | /api/attendance/report | Monthly report |
| POST | /api/leave/apply | Apply leave |
| PUT | /api/leave/{id}/approve | Approve/reject |
| CRUD | /api/payroll/ |
| CRUD | /api/office-locations/ | Geo-fence settings |
| CRUD | /api/shifts/ | Shift definitions |
| CRUD | /api/overtime/ | Overtime records |
| CRUD | /api/expenses/ | Expense claims |
| CRUD | /api/site-visits/ | Sales visit tracking |
| CRUD | /api/applicants/ | Job applicants |
| POST | /api/employees/bulk-import | Bulk onboard from Excel |
| GET | /api/reports/attendance/excel | Export attendance |
| GET | /api/reports/payroll/excel | Export payroll |
| GET | /api/reports/employees/excel | Export employees | Payroll |
| CRUD | /api/leave-types/ | Leave types |
| CRUD | /api/designations/ | Designations |
| CRUD | /api/employment-types/ | Employment types |
| CRUD | /api/expense-categories/ | Expense categories |
| CRUD | /api/branches/ | Branches |
| CRUD | /api/geofences/ | Geo-fencing locations |
| CRUD | /api/announcements/ | Announcements |
| CRUD | /api/roles/ | Roles |
| CRUD | /api/roles/permissions | Permissions |
| PUT | /api/roles/{id}/permissions | Set role permissions |
| CRUD | /api/salary-components/ | Salary components |
| CRUD | /api/overtime-settings/ | Overtime settings |
| CRUD | /api/statutory-settings/ | PF/PT/ESIC settings |
| CRUD | /api/salary-breakups/ | Salary breakup |
| CRUD | /api/salary-holds/ | Salary on hold |
| CRUD | /api/payslips/ | Payslips |
| GET | /api/monthly-pay?year=YYYY | Monthly pay summary |
| CRUD | /api/asset-categories/ | Asset categories |
| CRUD | /api/assets/ | Assets |
| CRUD | /api/asset-allocations/ | Asset allocations |

## Tech Stack

- **Backend:** FastAPI, SQLAlchemy, JWT (python-jose), bcrypt, openpyxl (Excel)
- **Frontend:** React, Vite
- **Database:** SQLite
