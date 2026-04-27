export function EmptyState({ icon, text }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "200px", gap: 12 }}>
      {icon}
      <span style={{ fontSize: 13, color: "var(--text3)", fontWeight: 500 }}>{text}</span>
    </div>
  );
}
