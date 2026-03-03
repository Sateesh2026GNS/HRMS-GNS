import { useState } from "react";
import Modal from "../components/Modal";

export default function LeaveApprovals() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [showApply, setShowApply] = useState(false);
  const [form, setForm] = useState({ type: "", from: "", to: "", reason: "" });

  const navMonth = (delta) => {
    const [y, m] = month.split("-").map(Number);
    const next = new Date(y, m - 1 + delta, 1);
    setMonth(next.toISOString().slice(0, 7));
  };

  const [empOpen, setEmpOpen] = useState(false);
  const [empQuery, setEmpQuery] = useState("");
  const [empSelected, setEmpSelected] = useState("All Employees");
  const [leaveTypeOpen, setLeaveTypeOpen] = useState(false);
  const empOptions = ["All Employees", "Guguloth Sateesh"];
  const filteredEmp = empOptions.filter((o) =>
    o.toLowerCase().includes(empQuery.toLowerCase())
  );
  const leaveTypes = [
    "Casual Leave",
    "Compensatory Off",
    "Earned Leave",
    "Leave Without Pay",
    "Maternity Leave",
    "Paternity Leave",
    "Sabbatical Leave",
    "Sick Leave",
  ];

  return (
    <div className="leave-approvals">
      <div className="leave-approvals-header">
        <h1 className="leave-approvals-title">Leave Approvals</h1>
        <div className="leave-approvals-month">
          <button className="leave-nav-btn" onClick={() => navMonth(-1)}>‹</button>
          <span>{new Date(month + "-01").toLocaleString("default", { month: "short", year: "numeric" })}</span>
          <button className="leave-nav-btn" onClick={() => navMonth(1)}>›</button>
        </div>
      </div>

      <div className="leave-approvals-filters">
        <div className="leave-approvals-dropdown">
          <button
            className="leave-approvals-select leave-approvals-select-btn"
            onClick={() => setEmpOpen((o) => !o)}
            type="button"
          >
            {empSelected}
            <span className="leave-approvals-caret">⌄</span>
          </button>
          {empOpen && (
            <div className="leave-approvals-dropdown-panel">
              <div className="leave-approvals-search">
                <span className="leave-approvals-search-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="20" y1="20" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search Employee"
                  value={empQuery}
                  onChange={(e) => setEmpQuery(e.target.value)}
                />
              </div>
                  {filteredEmp.map((opt) => (
                <div
                  key={opt}
                      className={`leave-approvals-option ${opt === empSelected ? "active" : ""}`}
                      onClick={() => { setEmpSelected(opt); setEmpOpen(false); }}
                >
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="leave-approvals-dropdown">
          <button
            className="leave-approvals-select leave-approvals-select-btn"
            onClick={() => setLeaveTypeOpen((o) => !o)}
            type="button"
          >
            Leave Type
            <span className="leave-approvals-caret">⌄</span>
          </button>
          {leaveTypeOpen && (
            <div className="leave-approvals-dropdown-panel">
              {leaveTypes.map((opt) => (
                <div key={opt} className="leave-approvals-option">
                  {opt}
                </div>
              ))}
            </div>
          )}
        </div>
        <select className="leave-approvals-select">
          <option>Status</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <button className="leave-request-btn" onClick={() => setShowApply(true)}>
          + Leave Request
        </button>
      </div>

      <div className="leave-table-wrap">
        <table className="leave-table">
          <thead>
            <tr>
              <th>SR No.</th>
              <th>Employee</th>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>No Of Days</th>
              <th>Reason</th>
              <th>Attachment</th>
              <th>Created by</th>
              <th>Updated by</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={11} className="leave-empty">No records found</td>
            </tr>
          </tbody>
        </table>
        <div className="leave-table-footer">
          <div className="leave-entries">
            Show
            <select defaultValue="25">
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
            Entries
          </div>
          <div className="leave-pagination">Showing 0 to 0 of 0 entries</div>
          <div className="leave-pager">
            <button>«</button>
            <button>‹</button>
            <button>›</button>
            <button>»</button>
          </div>
        </div>
      </div>

      <div className="att-footer">©2024 otuindia.com</div>

      {showApply && (
        <Modal
          title="Leave Request"
          onClose={() => setShowApply(false)}
          className="leave-modal"
          showClose
          actions={
            <button className="leave-send-btn" onClick={() => setShowApply(false)}>
              Save
            </button>
          }
        >
          <div className="leave-modal-header-wave" />
          <div className="leave-modal-body">
            <label className="leave-label">Leave Type*</label>
            <select
              className="leave-input"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="" disabled>Leave Type</option>
              {[
                "Casual Leave",
                "Compensatory Off",
                "Earned Leave",
                "Leave Without Pay",
                "Maternity Leave",
                "Paternity Leave",
                "Sabbatical Leave",
                "Sick Leave",
              ].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>

            <div className="leave-row">
              <div className="leave-col">
                <label className="leave-label">From*</label>
                <div className="leave-input with-icon">
                  <input
                    type="date"
                    value={form.from}
                    onChange={(e) => setForm({ ...form, from: e.target.value })}
                  />
                  <span className="leave-input-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="leave-col">
                <label className="leave-label">To*</label>
                <div className="leave-input with-icon">
                  <input
                    type="date"
                    value={form.to}
                    onChange={(e) => setForm({ ...form, to: e.target.value })}
                  />
                  <span className="leave-input-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <div className="leave-metrics">
              <div>Number of days : 0</div>
              <div>Remaining Leaves : 0</div>
            </div>

            <label className="leave-label">Reason for taking leave*</label>
            <textarea
              className="leave-input leave-textarea"
              placeholder="Enter Reason"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
            />

            <label className="leave-label">Attachment</label>
            <div className="leave-upload">
              <div className="leave-upload-btn">
                <span>＋</span> Upload Document
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
