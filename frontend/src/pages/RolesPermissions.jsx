import { useState } from "react";

const ROLE_LIST = ["Account", "Admin", "Employee", "Manager", "Top Management"];
const PERMISSIONS = [
  {
    title: "Attendance",
    items: [
      "View Attendance",
      "Enable Check In - Check out",
      "Add / Edit Regularization request",
      "Allow Check-In Check-Out With Selfie",
      "View Regularization Request",
    ],
  },
  {
    title: "Overtime",
    items: [
      "Allow Overtime Start-Stop",
      "Add / Edit Overtime request",
      "View Overtime Request",
    ],
  },
  {
    title: "Leave Tracker",
    items: [
      "Add Edit Leave Request",
      "My Leave",
      "View Holidays",
    ],
  },
  {
    title: "Employee Management",
    items: [
      "View Employee Profile",
    ],
  },
  {
    title: "Payroll",
    items: [
      "Manage Payroll",
      "View Payslip",
      "Tally Configuration",
    ],
  },
  {
    title: "Announcement",
    items: [
      "View Announcement",
    ],
  },
  {
    title: "Expense",
    items: [
      "My Expense",
      "Self Request Approve/Reject",
      "Self Expense Add-Edit",
      "Manage expense for team (Reimbursement/ADD,EDIT,APPROVE,REJECT for TEAM)",
    ],
  },
  {
    title: "Site Visit",
    items: [
      "View Site Visit",
      "Add Edit Site Visit For Self",
    ],
  },
  {
    title: "Asset Management",
    items: [
      "View Asset",
      "Manage Asset",
    ],
  },
];

export default function RolesPermissions() {
  const [role, setRole] = useState("Account");

  return (
    <div className="roles-page">
      <div className="roles-title">Roles and Permissions</div>
      <div className="roles-grid">
        <div className="roles-card">
          <div className="roles-card-title">Roles</div>
          <div className="roles-list">
            {ROLE_LIST.map((r) => (
              <button
                key={r}
                className={`roles-item ${role === r ? "active" : ""}`}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="roles-card">
          <div className="roles-card-title">Users</div>
          <div className="roles-user-search">
            <span>🔍</span>
            <input placeholder="Search user" />
          </div>
          <div className="roles-empty">No user found</div>
        </div>

        <div className="roles-permissions">
          {PERMISSIONS.map((section) => (
            <div key={section.title} className="roles-permission-card">
              <div className="roles-permission-head">
                <span>{section.title}</span>
                <label className="roles-toggle">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>
              <div className="roles-permission-items">
                {section.items.map((item) => (
                  <div key={item} className="roles-permission-item">
                    <span>{item}</span>
                    <label className="roles-toggle">
                      <input type="checkbox" defaultChecked />
                      <span />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="roles-actions">
            <button className="employee-save-btn">Save</button>
            <button className="org-cancel-btn">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
