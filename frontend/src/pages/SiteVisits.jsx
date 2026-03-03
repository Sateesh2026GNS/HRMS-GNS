import { useState, useEffect } from "react";
import { api } from "../api";
import Modal from "../components/Modal";

const VISIT_TYPES = ["Sales", "Support", "Demo", "Site Survey", "Client Meeting"];

export default function SiteVisits({ employees, apiMode }) {
  const [visits, setVisits] = useState([]);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [showFilter, setShowFilter] = useState(false);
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
      api.siteVisits.list({ month }).then(setVisits).catch(() => setVisits([]));
    }
  }, [apiMode, month]);

  return (
    <div className="site-visit">
      <div className="site-visit-header">
        <h1 className="site-visit-title">Site Visit</h1>
        <div className="site-visit-month">
          <button className="leave-nav-btn" onClick={() => navMonth(-1)}>‹</button>
          <span>{new Date(month + "-01").toLocaleString("default", { month: "short", year: "numeric" })}</span>
          <button className="leave-nav-btn" onClick={() => navMonth(1)}>›</button>
        </div>
      </div>

      <div className="site-visit-toolbar">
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

        <button className="employees-filter-btn" onClick={() => setShowFilter(true)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 5h18M6 12h12M10 19h4" />
          </svg>
          Filter
        </button>
      </div>

      <div className="leave-table-wrap">
        <table className="leave-table">
          <thead>
            <tr>
              <th>SR No.</th>
              <th>Employee</th>
              <th>Branch</th>
              <th>Department</th>
              <th>Type of Visit</th>
              <th>Visitee Name</th>
              <th>Company Name</th>
              <th>Date</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>Duration</th>
              <th>Check-In Address</th>
              <th>Check-Out Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={14} className="leave-empty">No visit found</td>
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
            <label className="leave-label">Type of Visit</label>
            <select className="leave-input">
              <option>Select Type of Visit</option>
              {VISIT_TYPES.map((t) => <option key={t}>{t}</option>)}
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
    </div>
  );
}
