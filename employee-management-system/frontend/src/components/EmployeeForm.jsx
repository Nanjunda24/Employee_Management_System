import { useEffect, useState } from "react";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  department: "",
  jobTitle: "",
  salary: "",
};

const DEPARTMENTS = ["Engineering", "Design", "Product", "Marketing", "Sales", "HR", "Finance", "Operations"];

export default function EmployeeForm({ employee, onSubmit, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const isEdit = Boolean(employee);

  useEffect(() => {
    setForm(employee ? { ...EMPTY, ...employee, salary: employee.salary ?? "" } : EMPTY);
    setErrors({});
    setServerError("");
  }, [employee]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.firstName.trim()) er.firstName = "First name is required";
    if (!form.lastName.trim()) er.lastName = "Last name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address";
    if (!form.department.trim()) er.department = "Department is required";
    if (!form.jobTitle.trim()) er.jobTitle = "Job title is required";
    if (form.salary !== "" && Number(form.salary) < 0) er.salary = "Salary cannot be negative";
    return er;
  };

  const submit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setSaving(true);
    setServerError("");
    try {
      await onSubmit({ ...form, salary: form.salary === "" ? null : Number(form.salary) });
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      else setServerError(err.message);
      setSaving(false);
    }
  };

  // Called as a plain function (not a component) so inputs keep focus while typing.
  const field = ({ name, label, type = "text", placeholder, children }) => (
    <div className={`field ${errors[name] ? "has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children || (
        <input id={name} name={name} type={type} value={form[name]} onChange={change} placeholder={placeholder} />
      )}
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} noValidate>
        <div className="modal-head">
          <div>
            <h2>{isEdit ? "Edit employee" : "Add new employee"}</h2>
            <p>{isEdit ? "Update the details below." : "Fill in the details to add someone to the team."}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {serverError && <div className="banner-error">{serverError}</div>}

        <div className="grid-2">
          {field({ name: "firstName", label: "First name", placeholder: "Asha" })}
          {field({ name: "lastName", label: "Last name", placeholder: "Rao" })}
        </div>
        {field({ name: "email", label: "Work email", type: "email", placeholder: "asha.rao@company.com" })}
        <div className="grid-2">
          {field({
            name: "department",
            label: "Department",
            children: (
              <select id="department" name="department" value={form.department} onChange={change}>
                <option value="">Select…</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
                {form.department && !DEPARTMENTS.includes(form.department) && (
                  <option value={form.department}>{form.department}</option>
                )}
              </select>
            ),
          })}
          {field({ name: "jobTitle", label: "Job title", placeholder: "Software Engineer" })}
        </div>
        {field({ name: "salary", label: "Annual salary (optional)", type: "number", placeholder: "900000" })}

        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Save changes" : "Add employee"}
          </button>
        </div>
      </form>
    </div>
  );
}
