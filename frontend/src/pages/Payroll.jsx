import { useState, useEffect } from "react";
import { api } from "../api";
import { DEPT_COLORS, MONTHS } from "../data/mockData";
import { fmtMoney } from "../utils/format";
import Avatar from "../components/Avatar";

export default function Payroll({ employees, apiMode }) {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [apiRecords, setApiRecords] = useState([]);
  const [records, setRecords] = useState(() =>
    employees
      .filter((e) => e.status === "Active")
      .map((e) => {
        const base = e.salary / 12;
        const bonus = 300 + Math.floor(Math.random() * 900);
        const ded = 200 + Math.floor(Math.random() * 300);
        return {
          id: e.id,
          employee: e,
          base: Math.round(base),
          bonus,
          ded,
          net: Math.round(base + bonus - ded),
          status: "Processed",
        };
      })
  );

  useEffect(() => {
    if (apiMode) api.payroll.list().then(setApiRecords).catch(() => setApiRecords([]));
  }, [apiMode]);

  const ym = `${year}-${String(month).padStart(2, "0")}`;
  const apiRows = apiRecords.filter((r) => r.month === ym);

  const generate = async () => {
    if (apiMode && employees) {
      for (const emp of employees.filter((e) => e.status === "Active")) {
        await api.payroll.create({
          employee_id: emp.id,
          month: ym,
          basic_salary: emp.salary || 0,
          allowances: 0,
          deductions: 0,
        });
      }
      const data = await api.payroll.list();
      setApiRecords(data);
      return;
    }
    const nextRecords = employees
      .filter((e) => e.status === "Active")
      .map((e) => {
        const base = e.salary / 12;
        const bonus = 300 + Math.floor(Math.random() * 900);
        const ded = 200 + Math.floor(Math.random() * 300);
        return {
          id: e.id,
          employee: e,
          base: Math.round(base),
          bonus,
          ded,
          net: Math.round(base + bonus - ded),
          status: "Processed",
        };
      });
    setRecords(nextRecords);
  };

  const displayRecords = apiMode
    ? apiRows.map((p) => {
        const emp = employees?.find((e) => e.id === p.employee_id);
        return {
          id: p.id,
          employee: emp || { name: `Emp ${p.employee_id}`, dept: "", role: "" },
          base: p.basic_salary || 0,
          bonus: p.allowances || 0,
          ded: p.deductions || 0,
          net: p.net_salary || 0,
        };
      })
    : records;
  const totalBase = displayRecords.reduce((a, p) => a + p.base, 0);
  const totalBonus = displayRecords.reduce((a, p) => a + p.bonus, 0);
  const totalDed = displayRecords.reduce((a, p) => a + p.ded, 0);
  const totalNet = displayRecords.reduce((a, p) => a + p.net, 0);

  const deptPay = {};
  displayRecords.forEach((p) => {
    const d = p.employee?.dept || "Other";
    deptPay[d] = (deptPay[d] || 0) + p.net;
  });
  const maxDp = Math.max(...Object.values(deptPay), 1);

  return (
    <div className="fa">
      <div style={{ display: "flex", gap: 9, marginBottom: 14, alignItems: "center" }}>
        <select
          className="fi"
          style={{ width: 110 }}
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {MONTHS.map((m, i) => (
            <option key={i + 1} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
        <select
          className="fi"
          style={{ width: 95 }}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        >
          {[2023, 2024, 2025, 2026].map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
        <button className="btn bp" onClick={generate}>
          ⚡ Generate Payroll
        </button>
        {apiMode && (
          <button className="btn bo bsm" onClick={() => api.reports.payrollExcel(ym)}>
            📥 Export Excel
          </button>
        )}
        <span style={{ fontSize: 10, color: "var(--muted)", marginLeft: "auto" }}>
          {apiMode ? apiRows.length : records.length} employees processed
        </span>
      </div>

      <div className="g4 mb18">
        {[
          ["Base Salaries", fmtMoney(totalBase), "var(--accent)"],
          ["Bonuses", fmtMoney(totalBonus), "var(--green)"],
          ["Deductions", fmtMoney(totalDed), "var(--red)"],
          ["Net Payroll", fmtMoney(totalNet), "var(--accent2)"],
        ].map(([l, v, c]) => (
          <div key={l} className="sc" style={{ "--ac": c }}>
            <div className="sl">{l}</div>
            <div className="sv" style={{ color: c, fontSize: 20 }}>
              {v}
            </div>
            <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 3 }}>
              {MONTHS[month - 1]} {year}
            </div>
          </div>
        ))}
      </div>

      <div className="g2">
        <div className="card">
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Dept</th>
                  <th>Base</th>
                  <th>Bonus</th>
                  <th>Deduct</th>
                  <th>Net</th>
                </tr>
              </thead>
              <tbody>
                {displayRecords.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <Avatar name={p.employee.name} dept={p.employee.dept} size={26} />
                        <div>
                          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 11 }}>
                            {p.employee.name.split(" ")[0]}
                          </div>
                          <div style={{ fontSize: 9, color: "var(--muted)" }}>{p.employee.role}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          color: DEPT_COLORS[p.employee.dept] || "var(--accent)",
                          fontSize: 10,
                        }}
                      >
                        {p.employee.dept.slice(0, 4)}
                      </span>
                    </td>
                    <td style={{ fontSize: 10 }}>{fmtMoney(p.base)}</td>
                    <td style={{ fontSize: 10, color: "var(--green)" }}>
                      +{fmtMoney(p.bonus)}
                    </td>
                    <td style={{ fontSize: 10, color: "var(--red)" }}>
                      -{fmtMoney(p.ded)}
                    </td>
                    <td
                      style={{
                        fontFamily: "Syne",
                        fontWeight: 800,
                        color: "var(--accent)",
                        fontSize: 12,
                      }}
                    >
                      {fmtMoney(p.net)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="ct">Payroll by Department</div>
          <div className="cs">Net distribution</div>
          {Object.entries(deptPay).map(([dept, amt]) => (
            <div key={dept} style={{ marginBottom: 13 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 10,
                  marginBottom: 4,
                }}
              >
                <span style={{ color: DEPT_COLORS[dept] || "var(--accent)" }}>{dept}</span>
                <span style={{ fontFamily: "Syne", fontWeight: 700 }}>
                  {fmtMoney(amt)}
                </span>
              </div>
              <div className="pb">
                <div
                  className="pf"
                  style={{
                    width: `${(amt / maxDp) * 100}%`,
                    background: DEPT_COLORS[dept] || "var(--accent)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
