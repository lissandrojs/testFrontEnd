export function Spinner({ size = 24, color = "var(--accent)", trackColor = "var(--border)" }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      border: `3px solid ${trackColor}`, borderTopColor: color,
      animation: "spin .7s linear infinite", flexShrink: 0,
    }} />
  );
}
