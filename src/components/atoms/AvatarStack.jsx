import { colorFor } from "../../constants/theme";

export function AvatarStack({ users = [], size = 24, max = 4, borderColor = "var(--surface)" }) {
  const visible  = users.slice(0, max);
  const overflow = users.length - max;
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {visible.map((u, i) => (
        <div key={i} style={{ width: size, height: size, borderRadius: "50%", background: colorFor(u + i), display: "flex", alignItems: "center", justifyContent: "center", fontSize: Math.round(size * 0.36), fontWeight: 700, color: "#fff", marginLeft: i ? -6 : 0, border: `2px solid ${borderColor}`, zIndex: visible.length - i, position: "relative", flexShrink: 0 }}>
          {u}
        </div>
      ))}
      {overflow > 0 && (
        <div style={{ width: size, height: size, borderRadius: "50%", background: "#888", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "#fff", marginLeft: -6, border: `2px solid ${borderColor}`, flexShrink: 0 }}>
          +{overflow}
        </div>
      )}
    </div>
  );
}
