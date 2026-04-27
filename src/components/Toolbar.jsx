import { useLang } from "../hooks";

export function Toolbar({ subMenuName, itemCount, selectedCount, onArchive, onSelectAll, onRefresh }) {
  const { t } = useLang();
  const hasItems    = itemCount > 0;
  const hasSelected = selectedCount > 0;
  const allSelected = selectedCount === itemCount && itemCount > 0;

  return (
    <div style={{ height: 50, background: "var(--surface)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 20px", gap: 10, flexShrink: 0 }}>
      <span style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", flex: 1 }}>
        {subMenuName || t.selectFolder.split(" ").slice(0, 2).join(" ")}
        {subMenuName && itemCount > 0 && (
          <span style={{ fontSize: 12, color: "var(--text3)", fontWeight: 500, marginLeft: 8 }}>{t.items(itemCount)}</span>
        )}
      </span>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {hasSelected && (
          <span style={{ background: "var(--accent)", color: "#fff", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700 }}>
            {t.selected(selectedCount)}
          </span>
        )}

        {hasItems && (
          <Btn onClick={onSelectAll} title={allSelected ? "Desmarcar todos" : t.all}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
            {t.all}
          </Btn>
        )}

        <Btn onClick={onArchive} disabled={!hasSelected} danger>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
          {t.archive}
        </Btn>

        <Btn onClick={onRefresh} title={t.refresh}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>
        </Btn>
      </div>
    </div>
  );
}

function Btn({ children, onClick, disabled, danger, title }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "6px 14px", borderRadius: "var(--radius-sm)",
        border: `1.5px solid ${danger ? (disabled ? "#fca5a5" : "#fca5a5") : "var(--border)"}`,
        background: "var(--surface)",
        color: danger ? "var(--danger)" : "var(--text2)",
        fontFamily: "inherit", fontSize: 12.5, fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition: "all .15s",
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.background = danger ? "#fef2f2" : "var(--surface2)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "var(--surface)"; }}
    >
      {children}
    </button>
  );
}
