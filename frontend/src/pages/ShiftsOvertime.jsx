import { useState, useEffect } from "react";
import { api } from "../api";
import { fmtDate } from "../utils/format";
import Badge from "../components/Badge";
import Modal from "../components/Modal";
import Field from "../components/Field";

export default function ShiftsOvertime({ employees, apiMode, initialTab = "shifts" }) {
  const [shifts, setShifts] = useState([]);
  const [overtime, setOvertime] = useState([]);
  const [tab, setTab] = useState(initialTab);
  const [viewMode, setViewMode] = useState("week");
  const [showShift, setShowShift] = useState(false);
  const [showOT, setShowOT] = useState(false);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [shiftForm, setShiftForm] = useState({ name: "General", start_time: "09:00", end_time: "18:00", is_night_shift: 0 });
  const [otForm, setOtForm] = useState({ employee_id: "", date: new Date().toISOString().slice(0, 10), hours: "", notes: "" });

  useEffect(() => {
    if (apiMode) {
      api.shifts.list().then(setShifts).catch(() => setShifts([]));
    }
  }, [apiMode]);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (apiMode) {
      api.overtime.list({ month }).then(setOvertime).catch(() => setOvertime([]));
    }
  }, [apiMode, month]);

  const addShift = async () => {
    if (!shiftForm.name) return;
    if (apiMode) {
      await api.shifts.create({
        name: shiftForm.name,
        start_time: shiftForm.start_time,
        end_time: shiftForm.end_time,
        is_night_shift: Number(shiftForm.is_night_shift),
      });
      api.shifts.list().then(setShifts);
      setShowShift(false);
      setShiftForm({ name: "General", start_time: "09:00", end_time: "18:00", is_night_shift: 0 });
    }
  };

  const addOvertime = async () => {
    if (!otForm.employee_id || !otForm.hours || !otForm.date) return;
    if (apiMode) {
      await api.overtime.create({
        employee_id: Number(otForm.employee_id),
        date: otForm.date,
        hours: Number(otForm.hours),
        notes: otForm.notes || null,
      });
      api.overtime.list({ month }).then(setOvertime);
      setShowOT(false);
      setOtForm({ employee_id: "", date: new Date().toISOString().slice(0, 10), hours: "", notes: "" });
    }
  };

  const approveOT = async (id, status) => {
    await api.overtime.approve(id, status);
    api.overtime.list({ month }).then(setOvertime);
  };

  const fmtMoney = (n) => `$${Number(n).toLocaleString()}`;
  const empMap = Object.fromEntries((employees || []).map((e) => [e.id, e.name]));

  return (
    <div className="fa">
      <div className="tabs" style={{ marginBottom: 14 }}>
        {["Shifts", "Overtime"].map((t) => (
          <div key={t} className={`tab ${tab === t ? "on" : ""}`} onClick={() => setTab(t)}>{t}</div>
        ))}
      </div>

      {tab === "shifts" && (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 10, color: "var(--muted)" }}>24-hour cycle support</span>
            <button className="btn bp bsm" onClick={() => setShowShift(true)}>+ Add Shift</button>
          </div>
          <div className="card">
            <div className="tw">
              <table>
                <thead><tr><th>Shift</th><th>Start</th><th>End</th><th>Night Shift</th></tr></thead>
                <tbody>
                  {shifts.map((s) => (
                    <tr key={s.id}>
                      <td style={{ fontFamily: "Syne", fontWeight: 600 }}>{s.name}</td>
                      <td>{s.start_time}</td>
                      <td>{s.end_time}</td>
                      <td>{s.is_night_shift ? "Yes" : "No"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === "overtime" && (
        <div className="ot-wrap">
          <div className="ot-header">
            <h1 className="ot-title">Overtime</h1>
            <div className="ot-view-toggle pill">
              <button className={`ot-view-btn ${viewMode === "week" ? "active" : ""}`} onClick={() => setViewMode("week")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Week View
              </button>
              <button className={`ot-view-btn ${viewMode === "month" ? "active" : ""}`} onClick={() => setViewMode("month")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Month View
              </button>
            </div>
          </div>

          <div className="ot-filters">
            <select className="ot-select">
              <option>All Employees</option>
            </select>
            <select className="ot-select">
              <option>Status</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
            <div className="ot-range">
              <button className="ot-nav">‹</button>
              <span>Feb 2026</span>
              <button className="ot-nav">›</button>
            </div>
            <div className="ot-actions">
              <button className="ot-outline">
                <span className="ot-clock">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v6l4 2" />
                  </svg>
                </span>
                Click To Approve / Reject
              </button>
              <button className="ot-primary">Overtime Request</button>
              <button className="ot-filter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 5h18M6 12h12M10 19h4" />
                </svg>
                Filter
              </button>
            </div>
          </div>

          <div className="ot-grid">
            <div className="ot-card">
              <table className="ot-table">
                <thead>
                  <tr className="ot-head">
                    <th><input type="checkbox" /></th>
                    <th>Employee</th>
                    <th>Date</th>
                    <th>Total Hours</th>
                    <th>Approval Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(overtime.length ? overtime.slice(0, 1) : [null]).map((o, i) => (
                    <tr key={o?.id || i}>
                      <td><input type="checkbox" defaultChecked /></td>
                      <td>
                        <span className="ot-emp">
                          <span className="ot-emp-avatar">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="8" r="4" />
                              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                            </svg>
                          </span>
                          {o ? (empMap[o.employee_id] || o.employee_id) : (employees?.[0]?.name || "Guguloth Sateesh")}
                        </span>
                      </td>
                      <td>{o ? fmtDate(o.date) : "25 Feb 2026"}</td>
                      <td>{o ? `${o.hours} Hr` : "00 : 00 Hr"}</td>
                      <td><span className="ot-pill pending">Pending</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="ot-table-footer">
                <div className="ot-show">
                  Show
                  <select defaultValue="25">
                    <option>25</option>
                    <option>50</option>
                    <option>100</option>
                  </select>
                  Entries
                </div>
                <div className="ot-pagination">
                  <span>1-1 of 1</span>
                  <button>‹</button>
                  <button className="active">1</button>
                  <button>›</button>
                </div>
              </div>
            </div>

            <div className="ot-card">
              <table className="ot-table detail">
                <thead>
                  <tr className="ot-head">
                    <th><input type="checkbox" defaultChecked /></th>
                    <th>Check-In</th>
                    <th>Check-Out</th>
                    <th>Total Hours</th>
                    <th>Created By</th>
                    <th>Updated By</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><input type="checkbox" defaultChecked /></td>
                    <td>07:02 PM</td>
                    <td>07:02 PM</td>
                    <td>00 : 00 Hr</td>
                    <td>{employees?.[0]?.name || "Guguloth Sateesh"}</td>
                    <td>-</td>
                    <td><span className="ot-pill pending">Pending</span></td>
                    <td className="ot-actions-row">
                      <button className="ot-icon ok" title="Approve">✓</button>
                      <button className="ot-icon no" title="Reject">✕</button>
                      <button className="ot-icon warn" title="Hold">–</button>
                      <button className="ot-icon edit" title="Edit">✎</button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="ot-detail-footer">
                <div className="ot-total">
                  Total Hours
                  <div>00 : 00 Hr</div>
                </div>
                <div className="ot-approve-actions">
                  <button className="ot-primary">Approve All</button>
                  <button className="ot-outline danger">Reject All</button>
                </div>
              </div>
            </div>
          </div>

          <div className="att-footer">©2024 otuindia.com</div>
        </div>
      )}

      {showShift && (
        <Modal title="Add Shift" onClose={() => setShowShift(false)}
          actions={<><button className="btn bo" onClick={() => setShowShift(false)}>Cancel</button><button className="btn bp" onClick={addShift}>Add</button></>}>
          <Field label="Name"><input className="fi" value={shiftForm.name} onChange={(e) => setShiftForm({ ...shiftForm, name: e.target.value })} /></Field>
          <div className="g2">
            <Field label="Start (24h)"><input className="fi" type="time" value={shiftForm.start_time} onChange={(e) => setShiftForm({ ...shiftForm, start_time: e.target.value })} /></Field>
            <Field label="End (24h)"><input className="fi" type="time" value={shiftForm.end_time} onChange={(e) => setShiftForm({ ...shiftForm, end_time: e.target.value })} /></Field>
          </div>
          <Field label="Night Shift (spans midnight)">
            <select className="fi" value={shiftForm.is_night_shift} onChange={(e) => setShiftForm({ ...shiftForm, is_night_shift: e.target.value })}>
              <option value={0}>No</option><option value={1}>Yes</option>
            </select>
          </Field>
        </Modal>
      )}

      {showOT && (
        <Modal title="Log Overtime" onClose={() => setShowOT(false)}
          actions={<><button className="btn bo" onClick={() => setShowOT(false)}>Cancel</button><button className="btn bp" onClick={addOvertime}>Submit</button></>}>
          <Field label="Employee">
            <select className="fi" value={otForm.employee_id} onChange={(e) => setOtForm({ ...otForm, employee_id: e.target.value })}>
              <option value="">Select...</option>
              {(employees || []).map((emp) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
            </select>
          </Field>
          <div className="g2">
            <Field label="Date"><input className="fi" type="date" value={otForm.date} onChange={(e) => setOtForm({ ...otForm, date: e.target.value })} /></Field>
            <Field label="Hours"><input className="fi" type="number" step="0.5" value={otForm.hours} onChange={(e) => setOtForm({ ...otForm, hours: e.target.value })} /></Field>
          </div>
          <Field label="Notes"><textarea className="fi" value={otForm.notes} onChange={(e) => setOtForm({ ...otForm, notes: e.target.value })} /></Field>
        </Modal>
      )}
    </div>
  );
}
