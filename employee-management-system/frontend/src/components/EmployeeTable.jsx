import Avatar from "./Avatar.jsx";

const money = (n) =>
  n == null ? "—" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export default function EmployeeTable({ employees, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="card">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton-row" />
        ))}
      </div>
    );
  }

  if (!employees.length) {
    return (
      <div className="card empty">
        <div className="empty-icon">👥</div>
        <h3>No employees found</h3>
        <p>Try a different search, or add your first team member.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Job title</th>
            <th className="num">Salary</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td>
                <div className="person">
                  <Avatar first={e.firstName} last={e.lastName} />
                  <div>
                    <div className="name">{e.firstName} {e.lastName}</div>
                    <div className="muted">{e.email}</div>
                  </div>
                </div>
              </td>
              <td><span className="chip">{e.department}</span></td>
              <td>{e.jobTitle}</td>
              <td className="num">{money(e.salary)}</td>
              <td className="actions">
                <button className="icon-btn" title="Edit" onClick={() => onEdit(e)}>✎</button>
                <button className="icon-btn danger" title="Delete" onClick={() => onDelete(e)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
