import { useState } from "react";
import { api } from "../api";
import { LTYPES } from "../data/mockData";
import { fmtDate } from "../utils/format";
import Badge from "../components/Badge";
import Modal from "../components/Modal";

export default function Leave({ employees, leaves, setLeaves, apiMode, refreshFromApi }) {
  const [showApply, setShowApply] = useState(false);
  const [form, setForm] = useState({
    employeeId: "",
    type: "",
    from: "",
    to: "",
    reason: "",
  });
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));

  const computeDays = (f, t) =>
    !f || !t ? 0 : Math.max(1, Math.ceil((new Date(t) - new Date(f)) / 86400000) + 1);

  const navMonth = (delta) => {
    const [y, m] = month.split("-").map(Number);
    const next = new Date(y, m - 1 + delta, 1);
    setMonth(next.toISOString().slice(0, 7));
  };

  const handleApply = async () => {
    if (!form.from || !form.to) return;
    const emp = employees.find((e) => String(e.id) === String(form.employeeId)) || employees[0];
    const days = computeDays(form.from, form.to);
    if (apiMode && refreshFromApi) {
      await api.leave.apply({
        employee_id: emp.id,
        leave_type: form.type,
        start_date: form.from,
        end_date: form.to,
        reason: form.reason || null,
        status: "pending",
      });
      await refreshFromApi();
      setShowApply(false);
      return;
    }
    setLeaves([{ id: Date.now(), employeeId: emp.id, employee: emp.name, type: form.type, from: form.from, to: form.to, days, status: "Pending", reason: form.reason }, ...leaves]);
    setShowApply(false);
  };

  const updateStatus = async (id, status) => {
    if (apiMode && refreshFromApi) {
      await api.leave.approve(id, status.toLowerCase());
      await refreshFromApi();
      return;
    }
    setLeaves(leaves.map((l) => (l.id === id ? { ...l, status } : l)));
  };
  const del = async (id) => {
    if (apiMode && refreshFromApi) {
      await api.leave.delete(id);
      await refreshFromApi();
      return;
    }
    setLeaves(leaves.filter((l) => l.id !== id));
  };

  return (
    <div className="leave-page">
      <div className="leave-header">
        <h1 className="leave-title">My Leaves</h1>
      </div>

      <div className="leave-topbar">
        <div className="leave-month-nav">
          <button type="button" className="leave-nav-btn" onClick={() => navMonth(-1)}>‹</button>
          <span>{new Date(month + "-01").toLocaleString("default", { month: "short", year: "numeric" })}</span>
          <button type="button" className="leave-nav-btn" onClick={() => navMonth(1)}>›</button>
        </div>
        <button
          className="leave-request-btn"
          onClick={() => {
            setForm({
              employeeId: String(employees[0]?.id || ""),
              type: "",
              from: "",
              to: "",
              reason: "",
            });
            setShowApply(true);
          }}
        >
          + Leave Request
        </button>
      </div>

      <div className="leave-cards">
        <button className="leave-card-nav">‹</button>
        {[
          { label: "Casual Leave", icon: "🍃" },
          { label: "Compensatory Off", icon: "🧿" },
          { label: "Earned Leave", icon: "🧾" },
          { label: "Maternity Leave", icon: "🤱" },
          { label: "Paternity Leave", icon: "🤝" },
          { label: "Sabbatical Leave", icon: "🧳" },
          { label: "Sick Leave", icon: "🩺" },
          { label: "Leave Without Pay", icon: "⭕" },
        ].map((c) => (
          <div key={c.label} className="leave-card">
            <div className="leave-card-icon">{c.icon}</div>
            <div className="leave-card-title">{c.label}</div>
            <div className="leave-card-metrics">
              <div>
                <div className="leave-card-label">Balance</div>
                <div className="leave-card-value">0</div>
              </div>
              <div className="leave-card-divider" />
              <div>
                <div className="leave-card-label">Consumed</div>
                <div className="leave-card-value">0</div>
              </div>
            </div>
          </div>
        ))}
        <button className="leave-card-nav">›</button>
      </div>

      <div className="leave-table-wrap">
        <table className="leave-table">
          <thead>
            <tr>
              <th>SR No.</th>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>No of Days</th>
              <th>Reason</th>
              <th>Attachment</th>
              <th>Created by</th>
              <th>Updated by</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length ? (
              leaves.map((l, i) => (
                <tr key={l.id}>
                  <td>{i + 1}</td>
                  <td>{l.type}</td>
                  <td>{fmtDate(l.from)}</td>
                  <td>{fmtDate(l.to)}</td>
                  <td>{l.days}</td>
                  <td>{l.reason || "—"}</td>
                  <td>—</td>
                  <td>{l.employee || "—"}</td>
                  <td>—</td>
                  <td><Badge status={l.status} /></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="leave-empty">No records found</td>
              </tr>
            )}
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
            <button className="leave-send-btn" onClick={handleApply}>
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
              <div>Number of days : {form.from && form.to ? computeDays(form.from, form.to) : 0}</div>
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
