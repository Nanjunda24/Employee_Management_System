const COLORS = [
  ["#6366f1", "#818cf8"],
  ["#0ea5e9", "#38bdf8"],
  ["#10b981", "#34d399"],
  ["#f59e0b", "#fbbf24"],
  ["#ec4899", "#f472b6"],
  ["#8b5cf6", "#a78bfa"],
];

export default function Avatar({ first = "", last = "", size = 40 }) {
  const initials = `${first[0] || ""}${last[0] || ""}`.toUpperCase();
  const idx = (first.charCodeAt(0) + (last.charCodeAt(0) || 0)) % COLORS.length;
  const [a, b] = COLORS[idx] || COLORS[0];
  return (
    <div
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      {initials}
    </div>
  );
}
