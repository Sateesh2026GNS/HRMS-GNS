import React, { useState } from "react";
import Modal from "../components/Modal";

export default function LeaveAdjustment() {
  const [showFilter, setShowFilter] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const employeeName = "Guguloth Sateesh";

  return (
    <div className="leave-adjustment">
      <div className="leave-adjustment-header">
        <h1 className="leave-adjustment-title">Leave Adjustment</h1>
        <button className="leave-adjustment-save">Save</button>
      </div>

      <div className="leave-adjustment-filters">
        <select className="leave-adjustment-select">
          <option>All Employees</option>
        </select>
        <button className="leave-adjustment-filter" onClick={() => setShowFilter(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 5h18M6 12h12M10 19h4" />
          </svg>
          Filter
        </button>
      </div>

      <div className="leave-adjustment-table-wrap">
        <div className="leave-adjustment-scroll">
          <table className="leave-adjustment-table">
          <thead>
            <tr>
              <th rowSpan={2}>Employee</th>
              <th colSpan={3}>Casual Leave</th>
              <th colSpan={3}>Compensatory Off</th>
              <th colSpan={3}>Earned Leave</th>
              <th colSpan={3}>Maternity Leave</th>
              <th colSpan={3}>Paternity Leave</th>
              <th colSpan={3}>Sabbatical Leave</th>
              <th colSpan={3}>Sick Leave</th>
              <th colSpan={3}>Leave Without Pay</th>
              <th rowSpan={2}>Action</th>
            </tr>
            <tr>
              {[
                "Casual Leave",
                "Compensatory Off",
                "Earned Leave",
                "Maternity Leave",
                "Paternity Leave",
                "Sabbatical Leave",
                "Sick Leave",
                "Leave Without Pay",
              ].map((label) => (
                <React.Fragment key={label}>
                  <th>Consumed</th>
                  <th>Available</th>
                  <th>Total Leave</th>
                </React.Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="leave-adjustment-emp">
                <span className="leave-adjustment-avatar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                  </svg>
                </span>
                {employeeName}
              </td>
              {Array.from({ length: 24 }).map((_, i) => (
                <td key={i}><input className="leave-adjustment-input" value="0" readOnly /></td>
              ))}
              <td className="leave-adjustment-action">
                <button className="leave-adjustment-history" onClick={() => setShowHistory(true)}>
                  Version History
                </button>
                <button className="leave-adjustment-icon" onClick={() => setShowHistory(true)}>
                  📋
                </button>
              </td>
            </tr>
          </tbody>
          </table>
        </div>
      </div>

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
        <div className="leave-pagination">Showing 1 to 1 of 1 entries</div>
        <div className="leave-pager">
          <button>«</button>
          <button>‹</button>
          <button className="active">1</button>
          <button>›</button>
          <button>»</button>
        </div>
      </div>

      <div className="att-footer">©2024 otuindia.com</div>

      {showFilter && (
        <Modal
          title="Filter"
          onClose={() => setShowFilter(false)}
          className="leave-modal leave-filter-modal"
          showClose
          actions={
            <button className="leave-send-btn" onClick={() => setShowFilter(false)}>
              Apply
            </button>
          }
        >
          <div className="leave-modal-body">
            <label className="leave-label">Branch</label>
            <select className="leave-input">
              <option>Select Branch</option>
            </select>
            <label className="leave-label">Department</label>
            <select className="leave-input">
              <option>Select Department</option>
            </select>
          </div>
        </Modal>
      )}

      {showHistory && (
        <Modal
          title="Version History"
          onClose={() => setShowHistory(false)}
          className="leave-history-modal"
          showClose
        >
          <div className="leave-history-body">
            <div className="leave-history-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <rect x="14" y="10" width="30" height="40" rx="4" fill="#e5e7eb" />
                <path d="M38 10v8h8" fill="#d1d5db" />
                <circle cx="40" cy="38" r="12" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
                <line x1="34" y1="32" x2="46" y2="44" stroke="#ef4444" strokeWidth="2" />
              </svg>
            </div>
            <div className="leave-history-text">No Data Found</div>
          </div>
        </Modal>
      )}
    </div>
  );
}
