import { useState } from "react";
import Modal from "../components/Modal";

const EARNINGS = [
  { id: 1, name: "Basic", type: "Percentage of CTC", value: "50 %", active: true, calc: "percent" },
  { id: 2, name: "DA", type: "Flat Amount", value: "₹ 0.00", active: true, calc: "flat" },
  { id: 3, name: "HRA", type: "Percentage of basic", value: "40 %", active: true, calc: "percent" },
  { id: 4, name: "Other Allowance", type: "Flat Amount", value: "₹ 0.00", active: false, calc: "flat" },
];

export default function SalaryComponents() {
  const [tab, setTab] = useState("earnings");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("new-earning");
  const [selected, setSelected] = useState(null);
  const [calcType, setCalcType] = useState("flat");
  const [overtimeMode, setOvertimeMode] = useState("fixed");

  const openNew = () => {
    if (tab === "overtime") return;
    setSelected(null);
    setCalcType("flat");
    setModalType(tab === "deductions" ? "new-deduction" : "new-earning");
    setShowModal(true);
  };

  const openEdit = (item) => {
    setSelected(item);
    setCalcType(item.calc === "percent" ? "percent" : "flat");
    setModalType("update-earning");
    setShowModal(true);
  };

  return (
    <div className="salary-components">
      <div className="salary-header">
        <h1 className="salary-title">Salary Components</h1>
        <button className="salary-add-btn" onClick={openNew} disabled={tab === "overtime"}>
          + Add Component
        </button>
      </div>

      <div className="salary-tabs">
        <button className={`salary-tab ${tab === "earnings" ? "active" : ""}`} onClick={() => setTab("earnings")}>
          Earnings
        </button>
        <button className={`salary-tab ${tab === "deductions" ? "active" : ""}`} onClick={() => setTab("deductions")}>
          Deductions
        </button>
        <button className={`salary-tab ${tab === "overtime" ? "active" : ""}`} onClick={() => setTab("overtime")}>
          Overtime
        </button>
      </div>

      {tab === "overtime" ? (
        <div className="salary-overtime">
          <div className="salary-overtime-title">Set Calculation for overtime</div>
          <div className="salary-overtime-option">
            <label className="salary-radio">
              <input
                type="radio"
                checked={overtimeMode === "fixed"}
                onChange={() => setOvertimeMode("fixed")}
              />
              <span />
              Fixed amount of
            </label>
            <div className="salary-inline-input">
              <span>₹</span>
              <input type="text" />
            </div>
            <span className="salary-inline-text">is paid per overtime hour</span>
          </div>
          <div className="salary-overtime-hint">Enter a specific amount to be paid for each overtime hours</div>

          <div className="salary-overtime-option">
            <label className="salary-radio">
              <input
                type="radio"
                checked={overtimeMode === "gross"}
                onChange={() => setOvertimeMode("gross")}
              />
              <span />
              <div className="salary-inline-input">
                <input type="text" />
              </div>
              <span className="salary-inline-text">Times of hourly gross pay is paid per overtime hour</span>
            </label>
          </div>
          <div className="salary-overtime-hint">
            Set the multiplier to calculate overtime pay based on the employee&apos;s gross pay.
            Formula: [(Gross Salary / Total Shift Hours) × Approved Overtime Hours] × Multiplier
          </div>

          <div className="salary-overtime-option">
            <label className="salary-radio">
              <input
                type="radio"
                checked={overtimeMode === "basic"}
                onChange={() => setOvertimeMode("basic")}
              />
              <span />
              <div className="salary-inline-input">
                <input type="text" />
              </div>
              <span className="salary-inline-text">Times of hourly basic pay is paid per overtime hour</span>
            </label>
          </div>
          <div className="salary-overtime-hint">
            Set the multiplier to calculate overtime pay based on the employee&apos;s Basic Pay + DA.
            Formula: [(Basic Pay + DA) / Total shift hours) × Approved Overtime Hours] × Multiplier
          </div>

          <div className="salary-overtime-actions">
            <button className="employee-save-btn">Save</button>
          </div>
        </div>
      ) : (
        <div className="salary-table-card">
          <table className="leave-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Calculation Type</th>
                <th>Calculation Value</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tab === "deductions" ? (
                <tr>
                  <td colSpan={5} className="leave-empty">No records found</td>
                </tr>
              ) : (
                EARNINGS.map((row) => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{row.type}</td>
                    <td>{row.value}</td>
                    <td>
                      <label className="salary-toggle">
                        <input type="checkbox" defaultChecked={row.active} />
                        <span />
                      </label>
                    </td>
                    <td className="salary-actions">
                      <button className="salary-icon-btn" onClick={() => openEdit(row)}>✎</button>
                      <button className="salary-icon-btn">🗑</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal
          onClose={() => setShowModal(false)}
          className="salary-modal"
          showClose
          title={
            modalType === "new-deduction" ? "New Deductions" :
            modalType === "new-earning" ? "New Earning" : "Update Earning"
          }
        >
          <div className="employee-modal-wave" />
          <div className="salary-modal-body">
            <label className="leave-label">
              {modalType === "new-deduction" ? "Deduction Name*" : "Earning Name*"}
            </label>
            <input className="leave-input" placeholder={modalType === "new-deduction" ? "Enter Deduction Name" : "Enter Earning Name"} defaultValue={selected?.name || ""} />

            <div className="salary-radio-group">
              <div className="salary-radio-title">Calculation Type</div>
              <label className="salary-radio">
                <input type="radio" checked={calcType === "flat"} onChange={() => setCalcType("flat")} />
                <span />
                Flat Amount
              </label>
              <label className="salary-radio">
                <input type="radio" checked={calcType === "percent"} onChange={() => setCalcType("percent")} />
                <span />
                {selected?.name === "Basic" ? "Percentage of CTC" : "Percentage of Basic"}
              </label>
            </div>

            {calcType === "percent" ? (
              <>
                <label className="leave-label">Enter Percentage*</label>
                <div className="leave-input with-icon">
                  <input type="number" defaultValue={selected?.value?.replace("%", "").trim() || ""} />
                  <span className="leave-input-icon">%</span>
                </div>
              </>
            ) : (
              <>
                <label className="leave-label">Enter Amount*</label>
                <div className="leave-input with-icon">
                  <span className="leave-input-icon">₹</span>
                  <input type="number" defaultValue={selected?.value?.replace("₹", "").trim() || ""} />
                </div>
              </>
            )}

            {modalType !== "update-earning" && (
              <div className="salary-checkboxes">
                <label className="salary-check">
                  <input type="checkbox" />
                  <span />
                  Mark this as Active
                </label>
                <label className="salary-check">
                  <input type="checkbox" />
                  <span />
                  <div>
                    Mark as Fixed Amount
                    <div className="salary-check-sub">This amount will not change across pay periods</div>
                  </div>
                </label>
              </div>
            )}

            <div className="salary-modal-actions">
              <button className="employee-save-btn">Save</button>
            </div>
          </div>
        </Modal>
      )}

      <div className="att-footer">©2024 otuindia.com</div>
    </div>
  );
}
