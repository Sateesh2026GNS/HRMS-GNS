import { useState } from "react";
import Modal from "../components/Modal";

export default function Preboarding() {
  const [tab, setTab] = useState("manage");
  const [step, setStep] = useState("offers");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  return (
    <div className="preboarding">
      <div className="preboarding-header">
        <h1 className="preboarding-title">Preboarding</h1>
        <button className="leave-request-btn" onClick={() => setShowAdd(true)}>
          + Add Candidate
        </button>
      </div>

      <div className="preboarding-tabs">
        <button
          className={`leave-plans-tab ${tab === "manage" ? "active" : ""}`}
          onClick={() => setTab("manage")}
        >
          Manage Candidates
        </button>
        <button
          className={`leave-plans-tab ${tab === "archived" ? "active" : ""}`}
          onClick={() => setTab("archived")}
        >
          Archived Candidates
        </button>
        <button className="leave-adjustment-filter" onClick={() => setShowFilter(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 5h18M6 12h12M10 19h4" />
          </svg>
          Filter
        </button>
      </div>

      {tab === "manage" && (
        <div className="preboarding-steps">
          <button
            className={`preboarding-step ${step === "offers" ? "active" : ""}`}
            onClick={() => setStep("offers")}
          >
            Manage Offers
          </button>
          <button
            className={`preboarding-step ${step === "docs" ? "active" : ""}`}
            onClick={() => setStep("docs")}
          >
            Manage Document
          </button>
          <button
            className={`preboarding-step ${step === "joiners" ? "active" : ""}`}
            onClick={() => setStep("joiners")}
          >
            New Joiners
          </button>
        </div>
      )}

      <div className="preboarding-actions">
        <div className="preboarding-search">
          <span className="leave-approvals-search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input type="text" placeholder="Search" />
        </div>
      </div>

      <div className="leave-table-wrap">
        {tab === "manage" ? (
          <table className="leave-table">
            <thead>
              {step === "joiners" ? (
                <tr>
                  <th>SR No.</th>
                  <th>Candidate Name</th>
                  <th>Designation</th>
                  <th>Branch</th>
                  <th>Department</th>
                  <th>Contact Info</th>
                  <th>Date of Joining</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              ) : step === "docs" ? (
                <tr>
                  <th>SR No.</th>
                  <th>Candidate Name</th>
                  <th>Designation</th>
                  <th>Branch</th>
                  <th>Department</th>
                  <th>Contact Info</th>
                  <th>Date of Joining</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              ) : (
                <tr>
                  <th>SR No.</th>
                  <th>Candidate Name</th>
                  <th>Designation</th>
                  <th>Branch</th>
                  <th>Department</th>
                  <th>Contact Info</th>
                  <th>Date of Joining</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              )}
            </thead>
            <tbody>
              <tr>
                <td colSpan={step === "joiners" ? 9 : 10} className="leave-empty">
                  Showing 0 to 0 of 0 entries
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <table className="leave-table">
            <thead>
              <tr>
                <th>SR No.</th>
                <th>Candidate Name</th>
                <th>Designation</th>
                <th>Branch</th>
                <th>Department</th>
                <th>Contact Info</th>
                <th>Status</th>
                <th>Achieved By</th>
                <th>Reason</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={10} className="leave-empty">Showing 0 to 0 of 0 entries</td>
              </tr>
            </tbody>
          </table>
        )}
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

      {showAdd && (
        <Modal
          title="Add Candidate"
          onClose={() => setShowAdd(false)}
          className="preboarding-modal"
          showClose
          actions={<button className="leave-send-btn" onClick={() => setShowAdd(false)}>Save</button>}
        >
          <div className="preboarding-form">
            <div className="preboarding-col">
              <label className="leave-label">First Name*</label>
              <input className="leave-input" placeholder="Enter First name" />
              <label className="leave-label">Last Name*</label>
              <input className="leave-input" placeholder="Enter last name" />
              <label className="leave-label">Gender*</label>
              <select className="leave-input">
                <option>Select Gender</option>
              </select>
              <label className="leave-label">Designation*</label>
              <select className="leave-input">
                <option>Select Designation</option>
              </select>
              <label className="leave-label">Email*</label>
              <input className="leave-input" placeholder="Enter Email" />
              <label className="leave-label">Mobile Number*</label>
              <input className="leave-input" placeholder="Enter Mobile Number" />
            </div>
            <div className="preboarding-col">
              <label className="leave-label">Employment Type*</label>
              <select className="leave-input">
                <option>Select Employment Type</option>
              </select>
              <label className="leave-label">Branch*</label>
              <select className="leave-input">
                <option>Select Branch</option>
              </select>
              <label className="leave-label">Department*</label>
              <select className="leave-input">
                <option>Select Department</option>
              </select>
              <label className="leave-label">Date of Joining</label>
              <div className="leave-input with-icon">
                <input type="date" />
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
        </Modal>
      )}

      {showFilter && (
        <Modal
          title="Filter"
          onClose={() => setShowFilter(false)}
          className="leave-modal leave-filter-modal"
          showClose
          actions={<button className="leave-send-btn" onClick={() => setShowFilter(false)}>Apply</button>}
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
    </div>
  );
}
