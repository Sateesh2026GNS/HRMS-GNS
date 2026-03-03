import { useMemo, useState } from "react";
import { api } from "../api";
import { DEPTS, STATUSES } from "../data/mockData";
import { fmtDate } from "../utils/format";
import Avatar from "../components/Avatar";
import Modal from "../components/Modal";
import Field from "../components/Field";

const emptyEmp = {
  name: "",
  email: "",
  phone: "",
  role: "",
  dept: "Engineering",
  salary: "",
  status: "Active",
  joined: new Date().toISOString().split("T")[0],
};

const emptyAddForm = {
  employeeCode: "",
  firstName: "",
  lastName: "",
  email: "",
  fatherName: "",
  nationality: "Indian",
  bloodGroup: "",
  role: "",
  department: "",
  branch: "",
  designation: "",
  employmentType: "",
  employeeStatus: "",
  sourceOfHire: "",
  dateOfJoining: "",
  currentExperience: "",
  totalExpYear: "",
  totalExpMonth: "",
  probationDuration: "",
  reportingManager: "",
  secondaryReportingManager: "",
  dob: "",
  age: "",
  gender: "",
  maritalStatus: "",
  aboutMe: "",
  uan: "",
  pan: "",
  aadhaar: "",
  ipNumber: "",
  paymentMode: "Cash",
  accountNumber: "",
  ifsc: "",
  bankName: "",
  branchName: "",
  beneficiaryCode: "",
  crnNumber: "",
  workPhone: "",
  personalMobile: "",
  emergencyContact: "",
  personalEmail: "",
  permanentAddress: "",
  localAddress: "",
  weeklyOff: "Organization",
};

export default function Employees({ employees, setEmployees, apiMode, ensureDeptId, refreshFromApi }) {
  const [sel, setSel] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(emptyEmp);
  const [addForm, setAddForm] = useState(emptyAddForm);
  const [showWorkExp, setShowWorkExp] = useState(false);
  const [educationRows, setEducationRows] = useState([
    { id: 1, institute: "", specialization: "", degree: "", completion: "" },
  ]);
  const [showEduValidation, setShowEduValidation] = useState(true);
  const [viewTab, setViewTab] = useState("about");
  const [showPayslips, setShowPayslips] = useState(false);
  const [showOffboarding, setShowOffboarding] = useState(false);
  const [showWeeklyPref, setShowWeeklyPref] = useState(false);
  const [weeklyPref, setWeeklyPref] = useState({ pref: "Organization", effectiveFrom: "" });
  const [tab, setTab] = useState("active");
  const [showFilter, setShowFilter] = useState(false);
  const [empOpen, setEmpOpen] = useState(false);
  const [empQuery, setEmpQuery] = useState("");
  const [empSelected, setEmpSelected] = useState("All Employees");
  const [actionOpenId, setActionOpenId] = useState(null);

  const activeEmployees = useMemo(
    () => employees.filter((e) => (e.status || "Active") === "Active"),
    [employees]
  );
  const offboardedEmployees = useMemo(
    () => employees.filter((e) => (e.status || "Active") !== "Active"),
    [employees]
  );
  const empOptions = useMemo(
    () => ["All Employees", ...employees.map((e) => e.name)],
    [employees]
  );
  const filteredEmpOptions = empOptions.filter((opt) =>
    opt.toLowerCase().includes(empQuery.toLowerCase())
  );
  const visibleEmployees = (tab === "active" ? activeEmployees : offboardedEmployees).filter(
    (e) => empSelected === "All Employees" || e.name === empSelected
  );

  const handleAdd = async () => {
    const fullName = [addForm.firstName, addForm.lastName].filter(Boolean).join(" ").trim();
    const roleValue = addForm.designation || addForm.role || "";
    const deptValue = addForm.department || "Engineering";
    if (!fullName || !addForm.email || !roleValue) return;
    if (apiMode && ensureDeptId && refreshFromApi) {
      const [firstName, ...rest] = fullName.split(" ");
      const lastName = rest.join(" ") || "-";
      const deptId = await ensureDeptId(deptValue);
      await api.employees.create({
        first_name: firstName,
        last_name: lastName,
        email: addForm.email,
        phone: addForm.personalMobile || null,
        department_id: deptId,
        designation: roleValue || null,
        salary: 0,
        joining_date: addForm.dateOfJoining || null,
        status: (addForm.employeeStatus || "Active") === "Active" ? "active" : "inactive",
      });
      await refreshFromApi();
      setShowAdd(false);
      setAddForm(emptyAddForm);
      return;
    }
    setEmployees([
      ...employees,
      {
        id: Date.now(),
        name: fullName,
        email: addForm.email,
        phone: addForm.personalMobile,
        role: roleValue,
        dept: deptValue,
        status: addForm.employeeStatus || "Active",
        joined: addForm.dateOfJoining || new Date().toISOString().split("T")[0],
      },
    ]);
    setShowAdd(false);
    setAddForm(emptyAddForm);
  };

  const handleUpdate = async () => {
    if (apiMode && ensureDeptId && refreshFromApi) {
      const [firstName, ...rest] = form.name.trim().split(" ");
      const lastName = rest.join(" ") || "-";
      const deptId = await ensureDeptId(form.dept);
      await api.employees.update(sel.id, {
        first_name: firstName,
        last_name: lastName,
        email: form.email,
        phone: form.phone || null,
        department_id: deptId,
        designation: form.role || null,
        salary: Number(form.salary) || 0,
        joining_date: form.joined || null,
        status: form.status === "Active" ? "active" : "inactive",
      });
      await refreshFromApi();
      setSel(null);
      setEditMode(false);
      return;
    }
    setEmployees(employees.map((e) => (e.id === sel.id ? { ...e, ...form, salary: Number(form.salary) } : e)));
    setSel(null);
    setEditMode(false);
  };

  const handleDel = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    if (apiMode && refreshFromApi) {
      await api.employees.delete(id);
      await refreshFromApi();
      setSel(null);
      return;
    }
    setEmployees(employees.filter((e) => e.id !== id));
    setSel(null);
  };

  const openEdit = (emp) => {
    setForm({ ...emp, salary: String(emp.salary) });
    setEditMode(true);
    setSel(emp);
  };

  const EmpForm = () => (
    <div className="g2">
      {[
        ["Full Name", "name", "text", "Jane Doe"],
        ["Email", "email", "email", "jane@corp.io"],
        ["Role", "role", "text", "Engineer"],
        ["Phone", "phone", "text", "+1 555-0000"],
      ].map(([l, k, t, p]) => (
        <Field key={k} label={l}>
          <input
            className="fi"
            type={t}
            placeholder={p}
            value={form[k] || ""}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
          />
        </Field>
      ))}
      <Field label="Department">
        <select
          className="fi"
          value={form.dept}
          onChange={(e) => setForm({ ...form, dept: e.target.value })}
        >
          {DEPTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </Field>
      <Field label="Annual Salary ($)">
        <input
          className="fi"
          type="number"
          placeholder="85000"
          value={form.salary}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />
      </Field>
      <Field label="Status">
        <select
          className="fi"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field label="Join Date">
        <input
          className="fi"
          type="date"
          value={form.joined}
          onChange={(e) => setForm({ ...form, joined: e.target.value })}
        />
      </Field>
    </div>
  );

  return (
    <div className="employees-page">
      <div className="employees-header">
        <h1 className="employees-title">All Employees</h1>
      </div>

      <div className="employees-tabs">
        <button
          className={`employees-tab ${tab === "active" ? "active" : ""}`}
          onClick={() => setTab("active")}
        >
          Active Employees
        </button>
        <button
          className={`employees-tab ${tab === "offboarded" ? "active" : ""}`}
          onClick={() => setTab("offboarded")}
        >
          Offboarded Employees
        </button>
      </div>

      <div className="employees-toolbar">
        <div className="leave-approvals-dropdown">
          <button
            className="leave-approvals-select leave-approvals-select-btn employees-emp-select"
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

        <div className="employees-actions">
          <button className="employees-filter-btn" onClick={() => setShowFilter(true)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 5h18M6 12h12M10 19h4" />
            </svg>
            Filter
          </button>
          <button
            className="employees-add-btn"
            onClick={() => {
              setAddForm(emptyAddForm);
              setShowAdd(true);
            }}
          >
            + Add Employee
          </button>
        </div>
      </div>

      <div className="leave-table-wrap">
        <table className="leave-table">
          <thead>
            <tr>
              <th>SR No.</th>
              <th>Employee name</th>
              <th>Designation name</th>
              <th>Reporting To</th>
              <th>Branch</th>
              <th>Department</th>
              <th>{tab === "active" ? "Date of Joining" : "Date of Exit"}</th>
              <th>Created By</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visibleEmployees.length === 0 ? (
              <tr>
                <td colSpan={9} className="leave-empty">No records found</td>
              </tr>
            ) : (
              visibleEmployees.map((e, index) => (
                <tr key={e.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="employees-name">
                      <Avatar name={e.name} dept={e.dept} />
                      <span>{e.name}</span>
                    </div>
                  </td>
                  <td>{e.role || "--"}</td>
                  <td>--</td>
                  <td>{e.branch || "--"}</td>
                  <td>{e.dept || "--"}</td>
                  <td>{fmtDate(e.joined)}</td>
                  <td>--</td>
                  <td className="employees-action-cell">
                    <button
                      className="employees-action-btn"
                      onClick={() => setActionOpenId(actionOpenId === e.id ? null : e.id)}
                    >
                      <span />
                      <span />
                      <span />
                    </button>
                    {actionOpenId === e.id && (
                      <div className="employees-action-menu">
                        <button className="employees-action-item" onClick={() => { setSel(e); setViewTab("about"); setActionOpenId(null); }}>
                          <span className="employees-action-icon">👁</span>
                          View
                        </button>
                        <button className="employees-action-item" onClick={() => { setShowPayslips(true); setActionOpenId(null); }}>
                          <span className="employees-action-icon">🧾</span>
                          Payslip
                        </button>
                        <button className="employees-action-item" onClick={() => { setShowOffboarding(true); setActionOpenId(null); }}>
                          <span className="employees-action-icon">✎</span>
                          Off boarding
                        </button>
                        <button className="employees-action-item" onClick={() => { setShowWeeklyPref(true); setActionOpenId(null); }}>
                          <span className="employees-action-icon">🗓</span>
                          Weekly Off Preferences
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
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
          <div className="leave-pagination">
            {visibleEmployees.length === 0
              ? "Showing 0 to 0 of 0 entries"
              : `Showing 1 to ${visibleEmployees.length} of ${visibleEmployees.length} entries`}
          </div>
          <div className="leave-pager">
            <button>«</button>
            <button>‹</button>
            <button>›</button>
            <button>»</button>
          </div>
        </div>
      </div>

      <div className="att-footer">©2024 otuindia.com</div>

      {sel && !editMode && (
        <Modal
          onClose={() => setSel(null)}
          className="employee-details-modal"
        >
          <div className="employee-details">
            <div className="employee-details-top">
              <button className="employee-details-back" onClick={() => setSel(null)}>‹</button>
              <div className="employee-details-title">Employee Details</div>
            </div>

            <div className="employee-details-cards">
              <div className="employee-details-card employee-profile-card">
                <div className="employee-avatar">
                  <Avatar name={sel.name} dept={sel.dept} />
                </div>
                <div className="employee-profile-name">{sel.name}</div>
                <div className="employee-profile-meta">
                  <span>{sel.role || "CEO"}</span>
                  <span>{sel.branch || "developer"}</span>
                </div>
              </div>
              <div className="employee-details-card">
                <div className="employee-card-head">
                  <span>Identity Information</span>
                  <button className="employee-edit-btn">✎</button>
                </div>
                <div className="employee-kv">
                  <span>UAN</span>
                  <span>---</span>
                </div>
                <div className="employee-kv">
                  <span>IP Number</span>
                  <span>---</span>
                </div>
                <div className="employee-kv">
                  <span>Aadhaar</span>
                  <span>---</span>
                </div>
                <div className="employee-kv">
                  <span>PAN</span>
                  <span>---</span>
                </div>
              </div>
              <div className="employee-details-card">
                <div className="employee-card-head">
                  <span>Hierarchy Information</span>
                  <button className="employee-edit-btn">✎</button>
                </div>
                <div className="employee-muted">No Reporting Manager Assigned</div>
              </div>
              <div className="employee-details-card">
                <div className="employee-card-head">
                  <span>Weekly Off</span>
                </div>
                <div className="employee-kv">
                  <span>Assigning Preference</span>
                  <span>Organization</span>
                </div>
                <div className="employee-kv">
                  <span>Weekly Off Name</span>
                  <span>Organization Def...</span>
                </div>
                <div className="employee-kv">
                  <span>Weekly Off Days</span>
                  <span>All Thu, All Tue, Al...</span>
                </div>
                <div className="employee-kv">
                  <span>Effective From</span>
                  <span>01-02-2026</span>
                </div>
              </div>
            </div>

            <div className="employee-details-body">
              <div className="employee-leaves">
                <div className="employee-leaves-title">My Leaves</div>
                {[
                  "Casual Leave",
                  "Compensatory Off",
                  "Earned Leave",
                  "Maternity Leave",
                  "Paternity Leave",
                  "Sabbatical Leave",
                  "Sick Leave",
                  "Leave Without Pay",
                ].map((label) => (
                  <div key={label} className="employee-leave-row">
                    <div>
                      <div className="employee-leave-name">{label}</div>
                      <div className="employee-leave-sub">Available 0 Days</div>
                    </div>
                    <div className="employee-leave-count">0</div>
                  </div>
                ))}
              </div>

              <div className="employee-details-main">
                <div className="employee-tabs">
                  {[
                    ["about", "About"],
                    ["work", "Work Details"],
                    ["bank", "Bank Details"],
                    ["personal", "Personal Details"],
                    ["contact", "Contact"],
                    ["experience", "Work Experience"],
                    ["education", "Education"],
                    ["documents", "Documents"],
                    ["assets", "Assets"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      className={`employee-tab ${viewTab === key ? "active" : ""}`}
                      onClick={() => setViewTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {viewTab === "about" && (
                  <div className="employee-info-card">
                    <div className="employee-card-head">
                      <span>About</span>
                      <button className="employee-edit-btn">✎</button>
                    </div>
                    {[
                      ["Employee Id", "---"],
                      ["First Name", sel.name.split(" ")[0] || sel.name],
                      ["Last Name", sel.name.split(" ").slice(1).join(" ") || "---"],
                      ["Father/Husband", "---"],
                      ["Email Address", sel.email],
                      ["Nationality", "Indian"],
                    ].map(([k, v]) => (
                      <div key={k} className="employee-kv">
                        <span>{k}</span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {viewTab === "work" && (
                  <div className="employee-info-card">
                    <div className="employee-card-head">
                      <span>Work Details</span>
                      <button className="employee-edit-btn">✎</button>
                    </div>
                    {[
                      ["Role", "Admin"],
                      ["Department", sel.dept || "---"],
                      ["Branch", sel.branch || "developer"],
                      ["Designation", sel.role || "---"],
                      ["Employment Type", "Permanent"],
                      ["Employee Status", sel.status || "Active"],
                      ["Source of Hire", "---"],
                      ["Date of Joining", fmtDate(sel.joined)],
                      ["Current Experience", "8 Months"],
                      ["Total Experience", "---"],
                      ["Probation Duration", "---"],
                    ].map(([k, v]) => (
                      <div key={k} className="employee-kv">
                        <span>{k}</span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {viewTab === "bank" && (
                  <div className="employee-info-card">
                    <div className="employee-card-head">
                      <span>Bank Details</span>
                      <button className="employee-edit-btn">✎</button>
                    </div>
                    {[
                      ["Payment Mode", "Cash"],
                      ["Account Number", "---"],
                      ["IFSC Code", "---"],
                      ["Bank Name", "---"],
                      ["Branch Name", "---"],
                      ["Beneficiary Code", "---"],
                      ["CRN Number", "---"],
                    ].map(([k, v]) => (
                      <div key={k} className="employee-kv">
                        <span>{k}</span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {viewTab === "personal" && (
                  <div className="employee-info-card">
                    <div className="employee-card-head">
                      <span>Personal Details</span>
                      <button className="employee-edit-btn">✎</button>
                    </div>
                    {[
                      ["Date of Birth", "---"],
                      ["Age", "---"],
                      ["Gender", "---"],
                      ["Marital Status", "Select Marital Status"],
                      ["About me", "---"],
                    ].map(([k, v]) => (
                      <div key={k} className="employee-kv">
                        <span>{k}</span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {viewTab === "contact" && (
                  <div className="employee-info-card">
                    <div className="employee-card-head">
                      <span>Contact Details</span>
                      <button className="employee-edit-btn">✎</button>
                    </div>
                    {[
                      ["Work Phone Number", "---"],
                      ["Personal Mobile Number", sel.phone || "---"],
                      ["Emergency Number", "---"],
                      ["Personal Email Address", "---"],
                      ["Permanent Address", "---"],
                      ["Local Residential Address", "---"],
                    ].map(([k, v]) => (
                      <div key={k} className="employee-kv">
                        <span>{k}</span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {viewTab === "experience" && (
                  <div className="employee-info-card employee-empty-card">
                    <div className="employee-card-head">
                      <span>Work Experience</span>
                      <button className="employee-plus-btn">+</button>
                    </div>
                    <div className="employee-empty">
                      <div className="employee-empty-title">No Experience Found</div>
                    </div>
                  </div>
                )}

                {viewTab === "education" && (
                  <div className="employee-info-card employee-empty-card">
                    <div className="employee-card-head">
                      <span>Education Details</span>
                      <button className="employee-plus-btn">+</button>
                    </div>
                    <div className="employee-empty">
                      <div className="employee-empty-title">No Education Details Found</div>
                    </div>
                  </div>
                )}

                {viewTab === "documents" && (
                  <div className="employee-info-card">
                    <div className="employee-card-head">
                      <span>Documents</span>
                    </div>
                    <div className="employee-docs">
                      {[
                        "Education Certificates (0)",
                        "ID Proof (0)",
                        "Experience Letter (0)",
                        "Others (0)",
                      ].map((label) => (
                        <div key={label} className="employee-doc-row">
                          <span>{label}</span>
                          <button className="employee-upload-btn">↑</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {viewTab === "assets" && (
                  <div className="employee-info-card employee-empty-card">
                    <div className="employee-card-head">
                      <span>Assets</span>
                    </div>
                    <div className="employee-empty">
                      <div className="employee-empty-title">No Assets Found</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
      {showAdd && (
        <Modal
          title="Add Employee"
          onClose={() => setShowAdd(false)}
          className="employee-add-modal"
          actions={
            <>
              <button className="employee-cancel-btn" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="employee-save-btn" onClick={handleAdd}>Save</button>
            </>
          }
        >
          <div className="employee-form">
            <div className="employee-section">
              <div className="employee-section-title">Basic Detail</div>
              <div className="employee-grid-3">
                <div>
                  <label className="leave-label">Employee Code*</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Employee code"
                    value={addForm.employeeCode}
                    onChange={(e) => setAddForm({ ...addForm, employeeCode: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">First Name*</label>
                  <input
                    className="leave-input"
                    placeholder="Enter First name"
                    value={addForm.firstName}
                    onChange={(e) => setAddForm({ ...addForm, firstName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Last Name*</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Last name"
                    value={addForm.lastName}
                    onChange={(e) => setAddForm({ ...addForm, lastName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Email Address*</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Email"
                    value={addForm.email}
                    onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Father/Husband</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Father/Husband"
                    value={addForm.fatherName}
                    onChange={(e) => setAddForm({ ...addForm, fatherName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Nationality</label>
                  <select
                    className="leave-input"
                    value={addForm.nationality}
                    onChange={(e) => setAddForm({ ...addForm, nationality: e.target.value })}
                  >
                    <option>Indian</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Blood Group</label>
                  <select
                    className="leave-input"
                    value={addForm.bloodGroup}
                    onChange={(e) => setAddForm({ ...addForm, bloodGroup: e.target.value })}
                  >
                    <option value="">Select Blood Group</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                    <option>O+</option>
                    <option>O-</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-title">Work Information</div>
              <div className="employee-grid-3">
                <div>
                  <label className="leave-label">Role*</label>
                  <select
                    className="leave-input"
                    value={addForm.role}
                    onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
                  >
                    <option value="">Select Role</option>
                    <option>CEO</option>
                    <option>Manager</option>
                    <option>Developer</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Department*</label>
                  <select
                    className="leave-input"
                    value={addForm.department}
                    onChange={(e) => setAddForm({ ...addForm, department: e.target.value })}
                  >
                    <option value="">Select Departments</option>
                    {DEPTS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="leave-label">Branch*</label>
                  <select
                    className="leave-input"
                    value={addForm.branch}
                    onChange={(e) => setAddForm({ ...addForm, branch: e.target.value })}
                  >
                    <option value="">Select Branch</option>
                    <option>developer</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Designation*</label>
                  <select
                    className="leave-input"
                    value={addForm.designation}
                    onChange={(e) => setAddForm({ ...addForm, designation: e.target.value })}
                  >
                    <option value="">Select Designation</option>
                    <option>CEO</option>
                    <option>Manager</option>
                    <option>Developer</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Employment type*</label>
                  <select
                    className="leave-input"
                    value={addForm.employmentType}
                    onChange={(e) => setAddForm({ ...addForm, employmentType: e.target.value })}
                  >
                    <option value="">Employment type</option>
                    <option>Full-time</option>
                    <option>Part-time</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Employee Status*</label>
                  <select
                    className="leave-input"
                    value={addForm.employeeStatus}
                    onChange={(e) => setAddForm({ ...addForm, employeeStatus: e.target.value })}
                  >
                    <option value="">Select Employee Status</option>
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="leave-label">Source of Hire</label>
                  <select
                    className="leave-input"
                    value={addForm.sourceOfHire}
                    onChange={(e) => setAddForm({ ...addForm, sourceOfHire: e.target.value })}
                  >
                    <option value="">Source of Hire</option>
                    <option>Direct</option>
                    <option>Referral</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Date of Joining*</label>
                  <div className="leave-input with-icon">
                    <input
                      type="date"
                      value={addForm.dateOfJoining}
                      onChange={(e) => setAddForm({ ...addForm, dateOfJoining: e.target.value })}
                    />
                    <span className="leave-input-icon">📅</span>
                  </div>
                </div>
                <div>
                  <label className="leave-label">Current Experience</label>
                  <input
                    className="leave-input"
                    placeholder="---"
                    value={addForm.currentExperience}
                    onChange={(e) => setAddForm({ ...addForm, currentExperience: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Total Experience</label>
                  <div className="employee-inline">
                    <select
                      className="leave-input"
                      value={addForm.totalExpYear}
                      onChange={(e) => setAddForm({ ...addForm, totalExpYear: e.target.value })}
                    >
                      <option value="">Year</option>
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                    </select>
                    <select
                      className="leave-input"
                      value={addForm.totalExpMonth}
                      onChange={(e) => setAddForm({ ...addForm, totalExpMonth: e.target.value })}
                    >
                      <option value="">Month</option>
                      <option>1</option>
                      <option>6</option>
                      <option>12</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="leave-label">Probation Duration</label>
                  <div className="employee-probation">
                    <input
                      className="leave-input"
                      placeholder="Enter Probation Duration"
                      value={addForm.probationDuration}
                      onChange={(e) => setAddForm({ ...addForm, probationDuration: e.target.value })}
                    />
                    <span className="employee-probation-suffix">Days</span>
                  </div>
                </div>
              </div>

              <div className="employee-subsection-title">Hierarchy Information</div>
              <div className="employee-grid-2">
                <div>
                  <label className="leave-label">Reporting Manager</label>
                  <select
                    className="leave-input"
                    value={addForm.reportingManager}
                    onChange={(e) => setAddForm({ ...addForm, reportingManager: e.target.value })}
                  >
                    <option value="">No Reporting Manager</option>
                    {employees.map((e) => (
                      <option key={e.id}>{e.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="leave-label">Secondary Reporting Manager</label>
                  <select
                    className="leave-input"
                    value={addForm.secondaryReportingManager}
                    onChange={(e) => setAddForm({ ...addForm, secondaryReportingManager: e.target.value })}
                  >
                    <option value="">No Reporting Manager</option>
                    {employees.map((e) => (
                      <option key={e.id}>{e.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-title">Personal Details</div>
              <div className="employee-grid-3">
                <div>
                  <label className="leave-label">Date of birth*</label>
                  <div className="leave-input with-icon">
                    <input
                      type="date"
                      value={addForm.dob}
                      onChange={(e) => setAddForm({ ...addForm, dob: e.target.value })}
                    />
                    <span className="leave-input-icon">📅</span>
                  </div>
                </div>
                <div>
                  <label className="leave-label">Age</label>
                  <input
                    className="leave-input"
                    placeholder="Age"
                    value={addForm.age}
                    onChange={(e) => setAddForm({ ...addForm, age: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Gender*</label>
                  <select
                    className="leave-input"
                    value={addForm.gender}
                    onChange={(e) => setAddForm({ ...addForm, gender: e.target.value })}
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Marital Status</label>
                  <select
                    className="leave-input"
                    value={addForm.maritalStatus}
                    onChange={(e) => setAddForm({ ...addForm, maritalStatus: e.target.value })}
                  >
                    <option value="">Select Marital Status</option>
                    <option>Single</option>
                    <option>Married</option>
                  </select>
                </div>
                <div className="employee-grid-span-2">
                  <label className="leave-label">About me</label>
                  <textarea
                    className="leave-input employee-textarea"
                    placeholder="About me"
                    value={addForm.aboutMe}
                    onChange={(e) => setAddForm({ ...addForm, aboutMe: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-title">Identity Information</div>
              <div className="employee-grid-3">
                <div>
                  <label className="leave-label">UAN</label>
                  <input
                    className="leave-input"
                    placeholder="Enter UAN"
                    value={addForm.uan}
                    onChange={(e) => setAddForm({ ...addForm, uan: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">PAN</label>
                  <input
                    className="leave-input"
                    placeholder="Enter PAN"
                    value={addForm.pan}
                    onChange={(e) => setAddForm({ ...addForm, pan: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Aadhaar</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Aadhaar Number"
                    value={addForm.aadhaar}
                    onChange={(e) => setAddForm({ ...addForm, aadhaar: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">IP Number</label>
                  <input
                    className="leave-input"
                    placeholder="Enter IP Number"
                    value={addForm.ipNumber}
                    onChange={(e) => setAddForm({ ...addForm, ipNumber: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-title">Bank Detail</div>
              <div className="employee-grid-3">
                <div>
                  <label className="leave-label">Payment Mode</label>
                  <select
                    className="leave-input"
                    value={addForm.paymentMode}
                    onChange={(e) => setAddForm({ ...addForm, paymentMode: e.target.value })}
                  >
                    <option>Cash</option>
                    <option>Bank Transfer</option>
                  </select>
                </div>
                <div>
                  <label className="leave-label">Account Number</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Account Number"
                    value={addForm.accountNumber}
                    onChange={(e) => setAddForm({ ...addForm, accountNumber: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">IFSC Code</label>
                  <input
                    className="leave-input"
                    placeholder="Enter IFSC Code"
                    value={addForm.ifsc}
                    onChange={(e) => setAddForm({ ...addForm, ifsc: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Bank Name</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Bank Name"
                    value={addForm.bankName}
                    onChange={(e) => setAddForm({ ...addForm, bankName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Branch Name</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Branch Name"
                    value={addForm.branchName}
                    onChange={(e) => setAddForm({ ...addForm, branchName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Beneficiary Code</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Beneficiary Code"
                    value={addForm.beneficiaryCode}
                    onChange={(e) => setAddForm({ ...addForm, beneficiaryCode: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">CRN Number</label>
                  <input
                    className="leave-input"
                    placeholder="Enter CRN Number"
                    value={addForm.crnNumber}
                    onChange={(e) => setAddForm({ ...addForm, crnNumber: e.target.value })}
                  />
                </div>
              </div>

              <div className="employee-subsection-title">Contact Details</div>
              <div className="employee-grid-3">
                <div>
                  <label className="leave-label">Work Phone Number</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Work Phone Number"
                    value={addForm.workPhone}
                    onChange={(e) => setAddForm({ ...addForm, workPhone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Personal Mobile Number*</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Personal Mobile Number"
                    value={addForm.personalMobile}
                    onChange={(e) => setAddForm({ ...addForm, personalMobile: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Contact Person - In case of emergency*</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Emergency Number"
                    value={addForm.emergencyContact}
                    onChange={(e) => setAddForm({ ...addForm, emergencyContact: e.target.value })}
                  />
                </div>
                <div>
                  <label className="leave-label">Personal Email Address</label>
                  <input
                    className="leave-input"
                    placeholder="Enter Personal Email Address"
                    value={addForm.personalEmail}
                    onChange={(e) => setAddForm({ ...addForm, personalEmail: e.target.value })}
                  />
                </div>
                <div className="employee-grid-span-1">
                  <label className="leave-label">Permanent Address*</label>
                  <textarea
                    className="leave-input employee-textarea"
                    placeholder="Enter Permanent Address"
                    value={addForm.permanentAddress}
                    onChange={(e) => setAddForm({ ...addForm, permanentAddress: e.target.value })}
                  />
                </div>
                <div className="employee-grid-span-1">
                  <label className="leave-label">Local Residential Address</label>
                  <textarea
                    className="leave-input employee-textarea"
                    placeholder="Enter Local Residential Address"
                    value={addForm.localAddress}
                    onChange={(e) => setAddForm({ ...addForm, localAddress: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-title">Assign Weekly Off</div>
              <div className="employee-grid-2">
                <div>
                  <label className="leave-label">Assigning Preferences</label>
                  <select
                    className="leave-input"
                    value={addForm.weeklyOff}
                    onChange={(e) => setAddForm({ ...addForm, weeklyOff: e.target.value })}
                  >
                    <option>Organization</option>
                    <option>Employee Specific</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-header">
                <div className="employee-section-title">Work Experience</div>
                <button className="employee-plus-btn" onClick={() => setShowWorkExp(true)}>+</button>
              </div>
            </div>

            <div className="employee-section">
              <div className="employee-section-header">
                <div className="employee-section-title">Education Details</div>
              </div>
              <div className="employee-edu-table">
                <div className="employee-edu-row employee-edu-head">
                  <span>SR No.</span>
                  <span>Institute Name</span>
                  <span>Specialization</span>
                  <span>Degree</span>
                  <span>Date of Completion</span>
                  <span />
                </div>
                {educationRows.map((row, idx) => (
                  <div key={row.id} className="employee-edu-row">
                    <span>{idx + 1}</span>
                    <div className="employee-edu-cell">
                      <input
                        className="employee-edu-input"
                        placeholder="Enter institute name"
                        value={row.institute}
                        onChange={(e) => {
                          const next = educationRows.map((r) =>
                            r.id === row.id ? { ...r, institute: e.target.value } : r
                          );
                          setEducationRows(next);
                        }}
                      />
                      {showEduValidation && !row.institute && (
                        <div className="employee-edu-error">This field is required.</div>
                      )}
                    </div>
                    <div className="employee-edu-cell">
                      <input
                        className="employee-edu-input"
                        placeholder="Enter specialization"
                        value={row.specialization}
                        onChange={(e) => {
                          const next = educationRows.map((r) =>
                            r.id === row.id ? { ...r, specialization: e.target.value } : r
                          );
                          setEducationRows(next);
                        }}
                      />
                      {showEduValidation && !row.specialization && (
                        <div className="employee-edu-error">This field is required.</div>
                      )}
                    </div>
                    <div className="employee-edu-cell">
                      <input
                        className="employee-edu-input"
                        placeholder="Enter degree"
                        value={row.degree}
                        onChange={(e) => {
                          const next = educationRows.map((r) =>
                            r.id === row.id ? { ...r, degree: e.target.value } : r
                          );
                          setEducationRows(next);
                        }}
                      />
                      {showEduValidation && !row.degree && (
                        <div className="employee-edu-error">This field is required.</div>
                      )}
                    </div>
                    <div className="employee-edu-cell">
                      <div className="employee-edu-date">
                        <input
                          type="month"
                          className="employee-edu-input"
                          placeholder="Select Month"
                          value={row.completion}
                          onChange={(e) => {
                            const next = educationRows.map((r) =>
                              r.id === row.id ? { ...r, completion: e.target.value } : r
                            );
                            setEducationRows(next);
                          }}
                        />
                        <span className="employee-edu-icon">📅</span>
                      </div>
                      {showEduValidation && !row.completion && (
                        <div className="employee-edu-error">This field is required.</div>
                      )}
                    </div>
                    <div className="employee-edu-actions">
                      <button
                        className="employee-edu-btn employee-edu-remove"
                        onClick={() => setEducationRows(educationRows.filter((r) => r.id !== row.id))}
                      >
                        ✕
                      </button>
                      <button className="employee-edu-btn employee-edu-ok" onClick={() => setShowEduValidation(true)}>✓</button>
                    </div>
                  </div>
                ))}
                <div className="employee-edu-add">
                  <button
                    className="employee-plus-btn"
                    onClick={() => setEducationRows([...educationRows, { id: Date.now(), institute: "", specialization: "", degree: "", completion: "" }])}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
      {editMode && (
        <Modal
          title="Edit Employee"
          sub="Update employee information"
          onClose={() => {
            setEditMode(false);
            setSel(null);
          }}
          actions={
            <>
              <button
                className="btn bo"
                onClick={() => {
                  setEditMode(false);
                  setSel(null);
                }}
              >
                Cancel
              </button>
              <button className="btn bp" onClick={handleUpdate}>
                Save Changes
              </button>
            </>
          }
        >
          <EmpForm />
        </Modal>
      )}

      {showWorkExp && (
        <Modal
          title="Work Experience"
          onClose={() => setShowWorkExp(false)}
          className="employee-workexp-modal"
          showClose
          actions={
            <>
              <button className="employee-cancel-btn" onClick={() => setShowWorkExp(false)}>Close</button>
              <button className="employee-save-btn" onClick={() => setShowWorkExp(false)}>Save</button>
            </>
          }
        >
          <div className="employee-workexp-body">
            <label className="leave-label">Company Name*</label>
            <input className="leave-input" placeholder="Enter Company Name" />
            <label className="leave-label">Role Name*</label>
            <input className="leave-input" placeholder="Enter Role Name" />
            <div className="employee-grid-2">
              <div>
                <label className="leave-label">Start Date*</label>
                <div className="leave-input with-icon">
                  <input type="date" />
                  <span className="leave-input-icon">📅</span>
                </div>
              </div>
              <div>
                <label className="leave-label">End Date*</label>
                <div className="leave-input with-icon">
                  <input type="date" />
                  <span className="leave-input-icon">📅</span>
                </div>
              </div>
            </div>
            <label className="leave-label">Responsibility*</label>
            <div className="employee-richtext">
              <div className="employee-richtext-toolbar">
                <button>B</button>
                <button>I</button>
                <button>U</button>
                <button>S</button>
                <button>1.</button>
                <button>•</button>
              </div>
              <textarea className="employee-richtext-area" placeholder="Insert text here ..." />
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

      {showPayslips && (
        <Modal onClose={() => setShowPayslips(false)} className="employee-payslips-modal">
          <div className="employee-payslips-header">
            <button className="employee-details-back" onClick={() => setShowPayslips(false)}>‹</button>
            <div className="employee-payslips-title">My Payslips</div>
            <select className="employee-payslips-year">
              <option>2026</option>
              <option>2025</option>
            </select>
          </div>
          <div className="employee-payslips-empty">
            <div className="employee-payslips-icon">📄</div>
            <div className="employee-payslips-text">No Records Found</div>
          </div>
        </Modal>
      )}

      {showOffboarding && (
        <Modal
          onClose={() => setShowOffboarding(false)}
          className="employee-offboarding-modal"
          showClose
          title="Off boarding"
        >
          <div className="employee-modal-wave" />
          <div className="employee-offboarding-body">
            <label className="leave-label">Date of Exit*</label>
            <div className="leave-input with-icon">
              <input type="date" />
              <span className="leave-input-icon">📅</span>
            </div>
            <label className="leave-label">Employee Status*</label>
            <select className="leave-input">
              <option value="">Select Employee Status</option>
              <option>Inactive</option>
              <option>Resigned</option>
            </select>
            <label className="leave-label">Exit Reason*</label>
            <textarea className="leave-input employee-textarea" />
            <label className="leave-label">Final Process Details*</label>
            <textarea className="leave-input employee-textarea" />
            <div className="employee-offboarding-actions">
              <button className="employee-save-btn" onClick={() => setShowOffboarding(false)}>Save</button>
            </div>
          </div>
        </Modal>
      )}

      {showWeeklyPref && (
        <Modal
          onClose={() => setShowWeeklyPref(false)}
          className="employee-weeklypref-modal"
          showClose
          title="Weekly Off Preference"
        >
          <div className="employee-modal-wave" />
          <div className="employee-weeklypref-body">
            <label className="leave-label">Assigning Preferences</label>
            <select
              className="leave-input"
              value={weeklyPref.pref}
              onChange={(e) => setWeeklyPref({ ...weeklyPref, pref: e.target.value })}
            >
              <option>Organization</option>
              <option>Branch</option>
              <option>Department</option>
              <option>Branch + Department</option>
              <option>Custom</option>
            </select>
            <label className="leave-label">Effective From</label>
            <div className="leave-input with-icon">
              <input
                type="month"
                value={weeklyPref.effectiveFrom}
                onChange={(e) => setWeeklyPref({ ...weeklyPref, effectiveFrom: e.target.value })}
              />
              <span className="leave-input-icon">📅</span>
            </div>
            <button
              className={`employee-save-btn ${weeklyPref.effectiveFrom ? "" : "disabled"}`}
              onClick={() => setShowWeeklyPref(false)}
            >
              Save
            </button>

            <div className="employee-weeklypref-history">
              <div className="employee-weeklypref-history-title">History</div>
              <div className="employee-weeklypref-card">
                <div className="employee-weeklypref-date">Effective From: Feb 2026</div>
                <div className="employee-weeklypref-grid">
                  <div>
                    <div className="employee-weeklypref-label">Assigned Preference</div>
                    <div className="employee-weeklypref-value">Organization</div>
                  </div>
                  <div>
                    <div className="employee-weeklypref-label">Weekly Off Name</div>
                    <div className="employee-weeklypref-value">Organization Default</div>
                  </div>
                </div>
                <div className="employee-weeklypref-label">Weekly Off Days</div>
                <div className="employee-weeklypref-value">All Thu, All Tue, All Sat, All Wed, All Fri, All Sun, All Mon</div>
                <div className="employee-weeklypref-footer">
                  <span>Updated By</span>
                  <span>Guguloth Sateesh</span>
                  <span>25 Feb 2026</span>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
