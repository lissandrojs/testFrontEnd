// src/components/atoms/Avatar.jsx
import { colorFor } from "../../constants/theme";

export function Avatar({ initials = "?", size = 36, color, style = {} }) {
  const bg = color ?? colorFor(initials);
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg, flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: Math.round(size * 0.33), fontWeight: 700, color: "#fff",
      fontFamily: "inherit", letterSpacing: ".3px",
      ...style,
    }}>
      {initials}
    </div>
  );
}
