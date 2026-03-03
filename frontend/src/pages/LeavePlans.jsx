import { useState } from "react";
import Modal from "../components/Modal";

export default function LeavePlans() {
  const [tab, setTab] = useState("plans");
  const [showFilter, setShowFilter] = useState(false);

  return (
    <div className="leave-plans">
      <div className="leave-plans-header">
        <h1 className="leave-plans-title">Leave Plans</h1>
        <button className="leave-request-btn">+ Leave Plan</button>
      </div>

      <div className="leave-plans-tabs">
        <button
          className={`leave-plans-tab ${tab === "plans" ? "active" : ""}`}
          onClick={() => setTab("plans")}
        >
          Leave Plans
        </button>
        <button
          className={`leave-plans-tab ${tab === "assigned" ? "active" : ""}`}
          onClick={() => setTab("assigned")}
        >
          Assigned leave plans
        </button>
        {tab === "assigned" && (
          <button className="leave-adjustment-filter" onClick={() => setShowFilter(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 5h18M6 12h12M10 19h4" />
            </svg>
            Filter
          </button>
        )}
      </div>

      <div className="leave-table-wrap">
        {tab === "plans" ? (
          <table className="leave-table">
            <thead>
              <tr>
                <th>SR No.</th>
                <th>Leave Plan Name</th>
                <th>Effective Duration</th>
                <th>Leave Type</th>
                <th>Created By</th>
                <th>Updated By</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={7} className="leave-empty">No records found</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <table className="leave-table">
            <thead>
              <tr>
                <th>SR No.</th>
                <th>Leave Plan Name</th>
                <th>Effective From</th>
                <th>Effective To</th>
                <th>Branch</th>
                <th>Department</th>
                <th>Leave Type</th>
                <th>Created By</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={9} className="leave-empty">No records found</td>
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
            <label className="leave-label">Leave Plan</label>
            <select className="leave-input">
              <option>Select Leave Plan</option>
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
