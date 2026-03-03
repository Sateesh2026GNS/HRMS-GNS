import { useState } from "react";
import Modal from "../components/Modal";

export default function Holiday() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", from: "", to: "", branch: "" });

  return (
    <div className="holiday-page">
      <div className="holiday-header">
        <h1 className="holiday-title">Holiday List</h1>
        <div className="holiday-year-nav">
          <button className="holiday-nav-btn" onClick={() => setYear((y) => y - 1)}>‹</button>
          <span>{year}</span>
          <button className="holiday-nav-btn" onClick={() => setYear((y) => y + 1)}>›</button>
        </div>
        <button className="holiday-add-btn" onClick={() => setShowAdd(true)}>
          + Add Holiday
        </button>
      </div>

      <div className="holiday-table-wrap">
        <table className="holiday-table">
          <thead>
            <tr>
              <th>SR No.</th>
              <th>Name of Holiday</th>
              <th>Date</th>
              <th>No. of Days</th>
              <th>Branch</th>
              <th>Created By</th>
              <th>Updated By</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className="holiday-empty">No records found</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="att-footer">©2024 otuindia.com</div>

      {showAdd && (
        <Modal
          title="Add Holiday"
          onClose={() => setShowAdd(false)}
          className="leave-modal"
          showClose
          actions={
            <button className="leave-send-btn" onClick={() => setShowAdd(false)}>
              Save
            </button>
          }
        >
          <div className="leave-modal-header-wave" />
          <div className="leave-modal-body">
            <label className="leave-label">Holiday Name*</label>
            <input
              className="leave-input"
              placeholder="Enter holiday name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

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

            <label className="leave-label">Branch*</label>
            <select
              className="leave-input"
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
            >
              <option value="" disabled>Select Branch</option>
              <option>Head Office</option>
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
}
