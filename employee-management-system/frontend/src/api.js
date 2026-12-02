const BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1/employees";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Request failed");
    err.fieldErrors = data.errors || null;
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  list: (q = "") => request(q ? `${BASE}?q=${encodeURIComponent(q)}` : BASE),
  create: (emp) => request(BASE, { method: "POST", body: JSON.stringify(emp) }),
  update: (id, emp) => request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(emp) }),
  remove: (id) => request(`${BASE}/${id}`, { method: "DELETE" }),
};
