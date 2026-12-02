import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import EmployeeTable from "./components/EmployeeTable.jsx";
import EmployeeForm from "./components/EmployeeForm.jsx";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = useCallback(async (q) => {
    setLoading(true);
    setLoadError("");
    try {
      setEmployees(await api.list(q));
    } catch {
      setLoadError("Could not reach the server. Make sure the Spring Boot API is running on port 8080.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    const t = setTimeout(() => load(query), 250);
    return () => clearTimeout(t);
  }, [query, load]);

  const stats = useMemo(() => {
    const depts = new Set(employees.map((e) => e.department));
    const salaries = employees.map((e) => e.salary).filter((s) => s != null);
    const avg = salaries.length ? salaries.reduce((a, b) => a + b, 0) / salaries.length : 0;
    return { total: employees.length, depts: depts.size, avg };
  }, [employees]);

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (emp) => { setEditing(emp); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };

  const save = async (data) => {
    if (editing) {
      await api.update(editing.id, data);
      showToast("Employee updated");
    } else {
      await api.create(data);
      showToast("Employee added");
    }
    closeForm();
    load(query);
  };

  const confirmDelete = async () => {
    try {
      await api.remove(toDelete.id);
      showToast("Employee deleted");
      load(query);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setToDelete(null);
    }
  };

  const avgLabel = stats.avg
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0, notation: "compact" }).format(stats.avg)
    : "—";

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="logo">E</div>
          <div>
            <h1>Team Directory</h1>
            <p>Employee Management System</p>
          </div>
        </div>
        <button className="btn primary" onClick={openAdd}>+ Add employee</button>
      </header>

      <main>
        <section className="stats">
          <div className="stat"><span>Total employees</span><strong>{stats.total}</strong></div>
          <div className="stat"><span>Departments</span><strong>{stats.depts}</strong></div>
          <div className="stat"><span>Average salary</span><strong>{avgLabel}</strong></div>
        </section>

        <div className="toolbar">
          <div className="search">
            <span>🔍</span>
            <input
              placeholder="Search by name, email or department…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {loadError ? (
          <div className="card empty">
            <div className="empty-icon">⚠️</div>
            <h3>Connection problem</h3>
            <p>{loadError}</p>
            <button className="btn primary" onClick={() => load(query)}>Retry</button>
          </div>
        ) : (
          <EmployeeTable employees={employees} loading={loading} onEdit={openEdit} onDelete={setToDelete} />
        )}
      </main>

      {formOpen && <EmployeeForm employee={editing} onSubmit={save} onClose={closeForm} />}

      {toDelete && (
        <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setToDelete(null)}>
          <div className="modal small">
            <h2>Delete employee?</h2>
            <p className="muted">
              This will permanently remove <b>{toDelete.firstName} {toDelete.lastName}</b>. This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn ghost" onClick={() => setToDelete(null)}>Cancel</button>
              <button className="btn danger-solid" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </div>
  );
}
