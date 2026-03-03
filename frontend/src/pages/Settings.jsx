import { useState } from "react";

export default function Settings() {
  const [tab, setTab] = useState("pay");
  const [cycle, setCycle] = useState("last");
  const [startDate, setStartDate] = useState("2026-02-25");

  return (
    <div className="settings-page">
      <div className="settings-header">
        <button className="settings-back">‹</button>
        <h1 className="settings-title">Settings</h1>
      </div>

      <div className="settings-tabs">
        <button className={`settings-tab ${tab === "pay" ? "active" : ""}`} onClick={() => setTab("pay")}>
          Pay Schedule
        </button>
        <button className={`settings-tab ${tab === "tally" ? "active" : ""}`} onClick={() => setTab("tally")}>
          Tally Configuration
        </button>
      </div>

      {tab === "pay" ? (
        <div className="settings-card">
          <div className="settings-card-title">Set salary cycle</div>
          <label className="settings-radio">
            <input type="radio" checked={cycle === "last"} onChange={() => setCycle("last")} />
            <span />
            The last working day of every month
          </label>
          <label className="settings-radio">
            <input type="radio" checked={cycle === "custom"} onChange={() => setCycle("custom")} />
            <span />
            Customize salary cycle
          </label>
          <div className="settings-note">
            <span>Note</span> : Salary cycle 1st jan to 31st jan
          </div>

          <div className="settings-subtitle">Start your payroll from</div>
          <div className="settings-date">
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>

          <div className="settings-actions">
            <button className="employee-save-btn">Save</button>
            <button className="settings-cancel">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="settings-card">
          <div className="settings-tally-row">
            <div>
              <label className="leave-label">Tally Serial Number*</label>
              <input className="leave-input" placeholder="Enter Tally Serial Number" />
            </div>
            <div className="settings-phone">
              <label className="leave-label">Mobile Number*</label>
              <div className="settings-phone-input">
                <span>+91</span>
                <input placeholder="Enter Mobile Number" />
              </div>
            </div>
            <button className="employee-save-btn">Save</button>
          </div>

          <div className="settings-key">
            <label className="leave-label">
              Organization Authentication Key <span>(generate API key)</span>
            </label>
            <button className="settings-generate">Generate</button>
          </div>
        </div>
      )}

      <div className="att-footer">©2024 otuindia.com</div>
    </div>
  );
}
