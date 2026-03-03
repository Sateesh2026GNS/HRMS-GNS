import { useState, useEffect } from "react";
import { api } from "../api";
import { fmtDate } from "../utils/format";
import Badge from "../components/Badge";
import Modal from "../components/Modal";
import Field from "../components/Field";

const CATEGORIES = ["Travel", "Meals", "Office Supplies", "Client Entertainment", "Software", "Other"];

export default function Expenses({ employees, apiMode, refreshFromApi, view }) {
  const [expenses, setExpenses] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [form, setForm] = useState({ employee_id: "", amount: "", category: "Travel", date: new Date().toISOString().slice(0, 10), description: "" });
  const [empOpen, setEmpOpen] = useState(false);
  const [empQuery, setEmpQuery] = useState("");
  const [empSelected, setEmpSelected] = useState("All Employees");
  const empOptions = ["All Employees", ...((employees || []).map((e) => e.name))];
  const filteredEmpOptions = empOptions.filter((opt) =>
    opt.toLowerCase().includes(empQuery.toLowerCase())
  );

  const navMonth = (delta) => {
    const [y, m] = month.split("-").map(Number);
    const next = new Date(y, m - 1 + delta, 1);
    setMonth(next.toISOString().slice(0, 7));
  };

  useEffect(() => {
    if (apiMode) {
      api.expenses.list({ month }).then(setExpenses).catch(() => setExpenses([]));
    }
  }, [apiMode, month]);

  const handleAdd = async () => {
    if (!form.employee_id || !form.amount || !form.date) return;
    if (apiMode) {
      await api.expenses.create({
        employee_id: Number(form.employee_id),
        amount: Number(form.amount),
        category: form.category,
        date: form.date,
        description: form.description || null,
      });
      await refreshFromApi?.();
      api.expenses.list({ month }).then(setExpenses);
      setShowAdd(false);
      setForm({ employee_id: "", amount: "", category: "Travel", date: new Date().toISOString().slice(0, 10), description: "" });
      return;
    }
  };

  const approve = async (id, status) => {
    if (apiMode) {
      await api.expenses.approve(id, status);
      api.expenses.list({ month }).then(setExpenses);
    }
  };

  const fmtMoney = (n) => `$${Number(n).toLocaleString()}`;
  const empMap = Object.fromEntries((employees || []).map((e) => [e.id, e.name]));

  if (view === "expenses-overview") {
    return (
      <div className="expenses-overview">
        <div className="expenses-overview-header">
          <h1 className="expenses-overview-title">Overview</h1>
          <div className="expenses-overview-month">
            <button className="leave-nav-btn" onClick={() => navMonth(-1)}>‹</button>
            <span>{new Date(month + "-01").toLocaleString("default", { month: "short", year: "numeric" })}</span>
            <button className="leave-nav-btn" onClick={() => navMonth(1)}>›</button>
          </div>
        </div>
        <div className="expenses-overview-card">
          <div className="expenses-overview-illustration" aria-hidden="true">
            <svg width="86" height="86" viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="43" cy="43" r="34" fill="#E9F2FF" />
              <rect x="28" y="22" width="30" height="42" rx="6" fill="#5B84FF" />
              <rect x="33" y="30" width="20" height="4" rx="2" fill="#DDE7FF" />
              <rect x="33" y="38" width="20" height="4" rx="2" fill="#DDE7FF" />
              <rect x="33" y="46" width="20" height="4" rx="2" fill="#DDE7FF" />
              <circle cx="60" cy="28" r="14" fill="#F59E0B" />
              <path d="M57 24h6M60 21v14" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="expenses-overview-empty">No Expenses Found</div>
        </div>
        <div className="att-footer">©2024 otuindia.com</div>
      </div>
    );
  }

  if (view === "expenses-my") {
    return (
      <div className="expenses-my">
        <div className="expenses-my-header">
          <h1 className="expenses-my-title">My Expenses</h1>
          <div className="expenses-my-month">
            <button className="leave-nav-btn" onClick={() => navMonth(-1)}>‹</button>
            <span>{new Date(month + "-01").toLocaleString("default", { month: "short", year: "numeric" })}</span>
            <button className="leave-nav-btn" onClick={() => navMonth(1)}>›</button>
          </div>
        </div>

        <div className="expenses-my-summary">
          <div className="expenses-my-summary-card">
            <div className="expenses-my-summary-title">Expense Summary</div>
            <div className="expenses-my-donut">
              <div className="expenses-my-donut-inner">
                <div className="expenses-my-donut-val">₹ 0</div>
                <div className="expenses-my-donut-sub">Amount</div>
              </div>
            </div>
          </div>
          <div className="expenses-my-summary-card">
            <div className="expenses-my-summary-title">Yearly Expenses</div>
            <div className="expenses-my-chart">
              <div className="expenses-my-chart-grid">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} />
                ))}
              </div>
              <div className="expenses-my-chart-axis">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="expenses-my-table">
          <div className="expenses-my-table-head">
            <h2>All Expenses</h2>
            <div className="expenses-my-table-actions">
              <select className="leave-approvals-select">
                <option>Expenses Type</option>
              </select>
              <select className="leave-approvals-select">
                <option>Status</option>
              </select>
              <button className="employees-add-btn" onClick={() => setShowAdd(true)}>+ Add Expense</button>
            </div>
          </div>

          <div className="leave-table-wrap">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>SR No.</th>
                  <th>Expense Category</th>
                  <th>Expenses Name</th>
                  <th>Expense Date</th>
                  <th>Details</th>
                  <th>Amount</th>
                  <th>Created By</th>
                  <th>Updated By</th>
                  <th>Status</th>
                  <th>Waiting On</th>
                  <th>Action</th>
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
        </div>

        <div className="att-footer">©2024 otuindia.com</div>

        {showAdd && (
          <Modal
            onClose={() => setShowAdd(false)}
            className="expenses-add-modal"
            showClose
            title="Add Expense"
          >
            <div className="employee-modal-wave" />
            <div className="expenses-add-body">
              <label className="leave-label">Expense Category*</label>
              <select className="leave-input">
                <option>Select Expense Category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <label className="leave-label">Expense Name*</label>
              <input className="leave-input" placeholder="Enter Expense Name" />
              <label className="leave-label">Expense Date*</label>
              <div className="leave-input with-icon">
                <input type="date" placeholder="dd-mmm-yyyy" />
                <span className="leave-input-icon">📅</span>
              </div>
              <label className="leave-label">Amount*</label>
              <div className="leave-input with-icon">
                <span className="leave-input-icon">₹</span>
                <input type="number" placeholder="Enter Amount" />
              </div>
              <label className="leave-label">Details*</label>
              <textarea className="leave-input employee-textarea" placeholder="Enter Detail" />
              <div className="expenses-attach">
                <div className="expenses-attach-title">Attachment</div>
                <div className="expenses-attach-sub">Maximum file size: 10MB.</div>
                <button className="expenses-attach-btn">
                  <span className="expenses-attach-plus">+</span>
                  Upload Document
                </button>
              </div>
              <div className="expenses-add-actions">
                <button className="employee-save-btn" onClick={() => setShowAdd(false)}>Save</button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    );
  }

  if (view === "expenses-approvals") {
    return (
      <div className="expenses-approvals">
        <div className="expenses-approvals-header">
          <h1 className="expenses-approvals-title">Expense Approvals</h1>
          <div className="expenses-approvals-month">
            <button className="leave-nav-btn" onClick={() => navMonth(-1)}>‹</button>
            <span>{new Date(month + "-01").toLocaleString("default", { month: "short", year: "numeric" })}</span>
            <button className="leave-nav-btn" onClick={() => navMonth(1)}>›</button>
          </div>
          <button className="expenses-approvals-ghost">Click Here To Approve</button>
        </div>

        <div className="expenses-approvals-toolbar">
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
              <div className="leave-approvals-dropdown-panel leave-approvals-dropdown-left">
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
                {filteredEmpOptions.map((opt) => (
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

          <div className="expenses-approvals-actions">
            <button className="employees-filter-btn" onClick={() => setShowFilter(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 5h18M6 12h12M10 19h4" />
              </svg>
              Filter
            </button>
            <button className="employees-add-btn" onClick={() => setShowAdd(true)}>+ Add Expense</button>
          </div>
        </div>

        <div className="leave-table-wrap">
          <table className="leave-table">
            <thead>
              <tr>
                <th />
                <th>Employee</th>
                <th>Branch</th>
                <th>Department</th>
                <th>Expense Category</th>
                <th>Expense Name</th>
                <th>Expense Date</th>
                <th>Amount</th>
                <th>Created By</th>
                <th>Updated By</th>
                <th>Status</th>
                <th>Waiting On</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={13} className="leave-empty">No records found</td>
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

        {showFilter && (
          <Modal
            title="Filter"
            onClose={() => setShowFilter(false)}
            className="leave-modal leave-filter-modal"
            showClose
            actions={<button className="leave-send-btn" onClick={() => setShowFilter(false)}>Apply</button>}
          >
            <div className="leave-modal-body">
              <label className="leave-label">Expense Category</label>
              <select className="leave-input">
                <option>Select Expense Category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <label className="leave-label">Status</label>
              <select className="leave-input">
                <option>Select Status</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Rejected</option>
              </select>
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

        {showAdd && (
          <Modal
            onClose={() => setShowAdd(false)}
            className="expenses-add-modal"
            showClose
            title="Add Expense"
          >
            <div className="employee-modal-wave" />
            <div className="expenses-add-body">
              <select className="leave-input">
                {(employees || []).length ? (
                  employees.map((emp) => <option key={emp.id}>{emp.name}</option>)
                ) : (
                  <option>Guguloth Sateesh</option>
                )}
              </select>
              <label className="leave-label">Expense Category*</label>
              <select className="leave-input">
                <option>Select Expense Category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <label className="leave-label">Expense Name*</label>
              <input className="leave-input" placeholder="Enter Expense Name" />
              <label className="leave-label">Expense Date*</label>
              <div className="leave-input with-icon">
                <input type="date" placeholder="dd-mmm-yyyy" />
                <span className="leave-input-icon">📅</span>
              </div>
              <label className="leave-label">Amount*</label>
              <div className="leave-input with-icon">
                <span className="leave-input-icon">₹</span>
                <input type="number" placeholder="Enter Amount" />
              </div>
              <label className="leave-label">Details*</label>
              <textarea className="leave-input employee-textarea" placeholder="Enter Detail" />
              <div className="expenses-attach">
                <div className="expenses-attach-title">Attachment</div>
                <div className="expenses-attach-sub">Maximum file size: 10MB.</div>
                <button className="expenses-attach-btn">
                  <span className="expenses-attach-plus">+</span>
                  Upload Document
                </button>
              </div>
              <div className="expenses-add-actions">
                <button className="employee-save-btn" onClick={() => setShowAdd(false)}>Save</button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    );
  }

  return (
    <div className="fa">
      <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 14, flexWrap: "wrap" }}>
        <select className="fi" style={{ width: 120 }} value={month} onChange={(e) => setMonth(e.target.value)}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
            <option key={m} value={`${new Date().getFullYear()}-${String(m).padStart(2, "0")}`}>
              {new Date(2000, m - 1).toLocaleString("default", { month: "short" })} {new Date().getFullYear()}
            </option>
          ))}
        </select>
        <button className="btn bp" onClick={() => setShowAdd(true)}>+ Add Expense</button>
        <span style={{ fontSize: 10, color: "var(--muted)", marginLeft: "auto" }}>{expenses.length} records</span>
      </div>

      <div className="card">
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((e) => (
                <tr key={e.id}>
                  <td style={{ fontFamily: "Syne", fontWeight: 600 }}>{empMap[e.employee_id] || e.employee_id}</td>
                  <td>{fmtDate(e.date)}</td>
                  <td style={{ fontSize: 10, color: "var(--muted)" }}>{e.category}</td>
                  <td style={{ fontWeight: 700, color: "var(--accent)" }}>{fmtMoney(e.amount)}</td>
                  <td style={{ fontSize: 10, maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis" }}>{e.description || "—"}</td>
                  <td><Badge status={e.status} /></td>
                  <td>
                    {e.status === "pending" && apiMode && (
                      <div style={{ display: "flex", gap: 5 }}>
                        <button className="btn bg2c bsm" onClick={() => approve(e.id, "approved")}>✓</button>
                        <button className="btn bd bsm" onClick={() => approve(e.id, "rejected")}>✕</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <Modal title="Add Expense" sub="Submit expense for approval" onClose={() => setShowAdd(false)}
          actions={<><button className="btn bo" onClick={() => setShowAdd(false)}>Cancel</button><button className="btn bp" onClick={handleAdd}>Submit</button></>}>
          <Field label="Employee">
            <select className="fi" value={form.employee_id} onChange={(e) => setForm({ ...form, employee_id: e.target.value })}>
              <option value="">Select...</option>
              {(employees || []).map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Category">
            <select className="fi" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <div className="g2">
            <Field label="Amount ($)"><input className="fi" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></Field>
            <Field label="Date"><input className="fi" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></Field>
          </div>
          <Field label="Description"><textarea className="fi" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
        </Modal>
      )}
    </div>
  );
}
