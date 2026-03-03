import { useState } from "react";
import { api } from "../api";

export default function MISReports({ apiMode }) {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [loading, setLoading] = useState(false);

  const exportReport = async (type) => {
    if (!apiMode) return;
    setLoading(true);
    try {
      if (type === "attendance") await api.reports.attendanceExcel(month);
      else if (type === "payroll") await api.reports.payrollExcel(month);
      else if (type === "employees") await api.reports.employeesExcel();
    } catch (e) {
      alert(e.message || "Export failed");
    }
    setLoading(false);
  };

  return (
    <div className="fa">
      <div className="card">
        <div className="ct">MIS Reports</div>
        <div className="cs">Export reports to Excel</div>
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <select
              className="fi"
              style={{ width: 140 }}
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
                <option key={m} value={`${new Date().getFullYear()}-${String(m).padStart(2, "0")}`}>
                  {new Date(2000, m - 1).toLocaleString("default", { month: "long" })} {new Date().getFullYear()}
                </option>
              ))}
            </select>
            <button className="btn bp" onClick={() => exportReport("attendance")} disabled={loading}>
              Attendance Report
            </button>
            <button className="btn bp" onClick={() => exportReport("payroll")} disabled={loading}>
              Payroll Report
            </button>
            <button className="btn bp" onClick={() => exportReport("employees")} disabled={loading}>
              Employee List
            </button>
          </div>
          {!apiMode && (
            <div className="notice">Connect to API to export Excel reports.</div>
          )}
        </div>
      </div>
    </div>
  );
}
