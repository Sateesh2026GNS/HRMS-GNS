import { useState } from "react";
import Modal from "../components/Modal";

const TABS = [
  { id: "leave", label: "Leave Types" },
  { id: "designation", label: "Designations" },
  { id: "department", label: "Departments" },
  { id: "employment", label: "Employment Types" },
  { id: "expense", label: "Expenses Settings" },
  { id: "branch", label: "Branches" },
  { id: "geo", label: "Geo Fencing" },
];

const LEAVE_TYPES = [
  { name: "Casual Leave", paid: "PAID" },
  { name: "Compensatory Off", paid: "PAID" },
  { name: "Earned Leave", paid: "PAID" },
  { name: "Leave Without Pay", paid: "UNPAID" },
  { name: "Maternity Leave", paid: "PAID" },
  { name: "Paternity Leave", paid: "PAID" },
  { name: "Sabbatical Leave", paid: "PAID" },
  { name: "Sick Leave", paid: "PAID" },
];

export default function OrganizationSetup() {
  const leaveClass = (name) => {
    switch (name) {
      case "Casual Leave":
        return "org-leave-casual";
      case "Compensatory Off":
        return "org-leave-comp";
      case "Earned Leave":
        return "org-leave-earned";
      case "Leave Without Pay":
        return "org-leave-unpaid";
      case "Maternity Leave":
        return "org-leave-maternity";
      case "Paternity Leave":
        return "org-leave-paternity";
      case "Sabbatical Leave":
        return "org-leave-sabbatical";
      case "Sick Leave":
        return "org-leave-sick";
      default:
        return "";
    }
  };
  const [tab, setTab] = useState("leave");
  const [modal, setModal] = useState(null);
  const [showIconPicker, setShowIconPicker] = useState(false);

  const openModal = (type) => {
    setModal(type);
    setShowIconPicker(false);
  };

  const iconFor = (id) => {
    switch (id) {
      case "leave":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="3" y1="9" x2="21" y2="9" />
          </svg>
        );
      case "designation":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="4" y="4" width="16" height="14" rx="2" />
            <line x1="8" y1="20" x2="16" y2="20" />
            <line x1="12" y1="18" x2="12" y2="20" />
          </svg>
        );
      case "department":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="6" height="6" />
            <rect x="15" y="3" width="6" height="6" />
            <rect x="9" y="15" width="6" height="6" />
            <line x1="6" y1="9" x2="12" y2="15" />
            <line x1="18" y1="9" x2="12" y2="15" />
          </svg>
        );
      case "employment":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="8" r="3" />
            <path d="M5 20c0-3.5 3.5-6 7-6s7 2.5 7 6" />
            <rect x="3" y="3" width="18" height="18" rx="3" />
          </svg>
        );
      case "expense":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 3v18" />
            <path d="M8 7h6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h6" />
          </svg>
        );
      case "branch":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M7 16h10" />
            <path d="M7 12h10" />
          </svg>
        );
      case "geo":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="10" r="3" />
            <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="org-setup">
      <div className="org-header">Organization Setup</div>
      <div className="org-tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`org-tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            <span className="org-tab-icon">{iconFor(t.id)}</span>
            <span className="org-tab-label">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="org-panel">
        {(tab === "leave" || tab === "designation" || tab === "department" || tab === "employment" || tab === "branch") && (
          <button className="org-add-btn" onClick={() => openModal(tab === "branch" ? "add-branch" : `add-${tab}`)}>+</button>
        )}

        {tab === "leave" && (
          <div className="org-table-wrap">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Sr. No</th>
                  <th>Leave Type</th>
                  <th>Is Paid</th>
                  <th>Created By</th>
                  <th>Updated By</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {LEAVE_TYPES.map((row, i) => (
                  <tr key={row.name}>
                    <td>{i + 1}.</td>
                    <td>
                      <span className={`org-leave-tag ${leaveClass(row.name)}`}>{row.name}</span>
                    </td>
                    <td>{row.paid}</td>
                    <td>Guguloth Sateesh<div className="org-sub">25 Feb 2026</div></td>
                    <td>--</td>
                    <td>
                      <label className="salary-toggle">
                        <input type="checkbox" defaultChecked />
                        <span />
                      </label>
                    </td>
                    <td><button className="org-edit-btn" onClick={() => openModal("edit-leave")}>✎</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "designation" && (
          <div className="org-table-wrap">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Sr. No</th>
                  <th>Designation</th>
                  <th>Created By</th>
                  <th>Updated By</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1.</td>
                  <td>CEO</td>
                  <td>Guguloth Sateesh<div className="org-sub">25 Feb 2026</div></td>
                  <td>--</td>
                  <td><button className="org-edit-btn" onClick={() => openModal("edit-designation")}>✎</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === "department" && (
          <div className="org-table-wrap">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Sr. No</th>
                  <th>Department</th>
                  <th>Default Weekly Off</th>
                  <th>Created By</th>
                  <th>Updated By</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1.</td>
                  <td>IT</td>
                  <td>Organization<div className="org-sub">Organization Default</div></td>
                  <td>Guguloth Sateesh<div className="org-sub">25 Feb 2026</div></td>
                  <td>--</td>
                  <td><button className="org-edit-btn" onClick={() => openModal("edit-department")}>✎</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === "employment" && (
          <div className="org-table-wrap">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Sr. No</th>
                  <th>Employment Type</th>
                  <th>Created By</th>
                  <th>Updated By</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1.</td>
                  <td>Permanent</td>
                  <td>Guguloth Sateesh<div className="org-sub">25 Feb 2026</div></td>
                  <td>--</td>
                  <td><button className="org-edit-btn" onClick={() => openModal("edit-employment")}>✎</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === "expense" && (
          <div className="org-empty-card">
            <button className="org-add-btn" onClick={() => openModal("add-expense")} aria-label="Add">+</button>
            <div className="org-empty-illustration" aria-hidden="true">
              <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
                <rect x="30" y="20" width="50" height="50" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
                <rect x="38" y="28" width="34" height="6" rx="3" fill="#cbd5e1" />
                <rect x="38" y="40" width="34" height="6" rx="3" fill="#cbd5e1" />
                <circle cx="82" cy="44" r="14" fill="#e0ecff" stroke="#60a5fa" strokeWidth="3" />
                <path d="M82 38v12M76 44h12" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        )}

        {tab === "branch" && (
          <div className="org-table-wrap">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>State</th>
                  <th>District</th>
                  <th>Address</th>
                  <th>Default Weekly Off</th>
                  <th>Created By</th>
                  <th>Updated By</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>developer</td>
                  <td>Telangana</td>
                  <td>Suryapet</td>
                  <td>--</td>
                  <td>Organization<div className="org-sub">Organization Default</div></td>
                  <td>Guguloth Sateesh<div className="org-sub">25 Feb 2026</div></td>
                  <td>--</td>
                  <td><button className="org-edit-btn" onClick={() => openModal("edit-branch")}>✎</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === "geo" && (
          <div className="org-empty-card">
            <button className="org-add-btn" onClick={() => openModal("add-geo")} aria-label="Add">+</button>
            <div className="org-empty-illustration" aria-hidden="true">
              <svg width="120" height="90" viewBox="0 0 120 90" fill="none">
                <rect x="24" y="20" width="56" height="50" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
                <rect x="32" y="30" width="40" height="6" rx="3" fill="#cbd5e1" />
                <rect x="32" y="42" width="40" height="6" rx="3" fill="#cbd5e1" />
                <circle cx="88" cy="42" r="14" fill="#e0ecff" stroke="#60a5fa" strokeWidth="3" />
                <path d="M88 34v16M80 42h16" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        )}
      </div>

      <div className="att-footer">©2024 otuindia.com</div>

      {modal === "add-leave" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Add Leave Type">
          <div className="org-modal-body">
            <div>
              <label className="leave-label">Leave Type</label>
              <input className="leave-input" placeholder="Enter leave name" />
            </div>
            <div>
              <label className="leave-label">Is Paid</label>
              <select className="leave-input">
                <option>Select Leave Type</option>
                <option>Paid</option>
                <option>Unpaid</option>
              </select>
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "edit-leave" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Edit Leave Type">
          <div className="org-modal-body">
            <div>
              <label className="leave-label">Leave Type</label>
              <input className="leave-input" defaultValue="Casual Leave" />
            </div>
            <div>
              <label className="leave-label">Is Paid</label>
              <select className="leave-input">
                <option>Paid</option>
                <option>Unpaid</option>
              </select>
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "add-designation" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Add Designation">
          <div className="org-modal-body">
            <label className="leave-label">Designation</label>
            <input className="leave-input" placeholder="Enter designation" />
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "edit-designation" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Edit Designation">
          <div className="org-modal-body">
            <label className="leave-label">Designation</label>
            <input className="leave-input" defaultValue="CEO" />
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "add-department" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Add Department">
          <div className="org-modal-body org-modal-grid">
            <div>
              <label className="leave-label">Department Name</label>
              <input className="leave-input" placeholder="Enter your department" />
            </div>
            <div>
              <label className="leave-label">Set Default Weekly off</label>
              <select className="leave-input">
                <option>Organization&apos;s Default Weekly Off</option>
              </select>
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "edit-department" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Edit Department">
          <div className="org-modal-body org-modal-grid">
            <div>
              <label className="leave-label">Department Name</label>
              <input className="leave-input" defaultValue="IT" />
            </div>
            <div>
              <label className="leave-label">Set Default Weekly off</label>
              <select className="leave-input">
                <option>Organization&apos;s Default Weekly Off</option>
              </select>
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "add-employment" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Add Employment Type">
          <div className="org-modal-body">
            <label className="leave-label">Employment Type</label>
            <input className="leave-input" placeholder="Enter employment" />
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "edit-employment" && (
        <Modal onClose={() => setModal(null)} className="org-modal" showClose title="Edit Employment Type">
          <div className="org-modal-body">
            <label className="leave-label">Employment Type</label>
            <input className="leave-input" defaultValue="Permanent" />
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "add-expense" && (
        <Modal onClose={() => setModal(null)} className="org-modal org-expense-modal" showClose title="Add Expense Category">
          <div className="org-modal-body">
            <div className="org-modal-grid">
              <div>
                <label className="leave-label">Select Icon*</label>
                <div className="org-icon-select" onClick={() => setShowIconPicker((s) => !s)}>
                  <span>Select Icon</span>
                  <span>⌄</span>
                </div>
                {showIconPicker && (
                  <div className="org-icon-grid">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <span key={i} className="org-icon-dot" />
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label className="leave-label">Expense Name*</label>
                <input className="leave-input" placeholder="Enter Expense Name" />
              </div>
              <div>
                <label className="leave-label">Set Expense Limit*</label>
                <input className="leave-input" placeholder="Enter Expense Limit" />
              </div>
            </div>
            <label className="statutory-check">
              <input type="checkbox" />
              <span />
              Configure approval chain
            </label>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "add-branch" && (
        <Modal onClose={() => setModal(null)} className="org-modal org-branch-modal" showClose title="Add Branch">
          <div className="org-modal-body org-modal-grid-branch">
            <div>
              <label className="leave-label">Branch</label>
              <input className="leave-input" placeholder="Enter your branch" />
            </div>
            <div>
              <label className="leave-label">State</label>
              <select className="leave-input">
                <option>Select State</option>
                <option>Andaman and nicobar islands</option>
                <option>Andhra Pradesh</option>
                <option>Arunachal Pradesh</option>
                <option>Assam</option>
              </select>
            </div>
            <div>
              <label className="leave-label">District</label>
              <select className="leave-input">
                <option>Select District</option>
                <option>Adilabad</option>
                <option>Bhadradri Kothagudem</option>
                <option>Hanamkonda</option>
                <option>Hyderabad</option>
              </select>
            </div>
            <div>
              <label className="leave-label">Set Default Weekly off</label>
              <select className="leave-input">
                <option>Organization&apos;s Default Weekly Off</option>
                <option>Custom Weekly Off</option>
              </select>
            </div>
            <div className="org-branch-address">
              <label className="leave-label">Address</label>
              <textarea className="leave-input" placeholder="Enter Address" />
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "edit-branch" && (
        <Modal onClose={() => setModal(null)} className="org-modal org-branch-modal" showClose title="Edit Branch">
          <div className="org-modal-body org-modal-grid-branch">
            <div>
              <label className="leave-label">Branch</label>
              <input className="leave-input" defaultValue="developer" />
            </div>
            <div>
              <label className="leave-label">State</label>
              <select className="leave-input">
                <option>Telangana</option>
              </select>
            </div>
            <div>
              <label className="leave-label">District</label>
              <select className="leave-input">
                <option>Suryapet</option>
              </select>
            </div>
            <div>
              <label className="leave-label">Set Default Weekly off</label>
              <select className="leave-input">
                <option>Organization&apos;s Default Weekly Off</option>
                <option>Custom Weekly Off</option>
              </select>
            </div>
            <div className="org-branch-address">
              <label className="leave-label">Address</label>
              <textarea className="leave-input" placeholder="Enter Address" />
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "add-geo" && (
        <Modal onClose={() => setModal(null)} className="org-modal org-geo-modal" showClose title="Add Geo fencing">
          <div className="org-modal-body">
            <div className="org-geo-row">
              <div>
                <label className="leave-label">Branch</label>
                <select className="leave-input">
                  <option>Select Branch</option>
                  <option>developer</option>
                </select>
              </div>
              <div className="org-geo-address">
                <label className="leave-label">Address</label>
                <div className="org-geo-search">
                  <input className="leave-input" placeholder="Address" />
                  <button className="org-geo-btn">🔍</button>
                </div>
              </div>
            </div>
            <div className="org-geo-map">
              <div className="org-geo-map-labels">
                <span className="org-geo-chip active">Map</span>
                <span className="org-geo-chip">Satellite</span>
              </div>
              <iframe
                title="Geo map"
                className="org-geo-map-iframe"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.292%2C17.278%2C78.786%2C17.625&layer=mapnik&marker=17.3850%2C78.4867"
              />
            </div>
            <div className="org-modal-actions">
              <button className="employee-save-btn">Save</button>
              <button className="org-cancel-btn" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
