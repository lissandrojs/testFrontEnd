import { useState, useEffect } from "react";
import { useLang, useToast }   from "../hooks";
import { SubMenuIcon, Spinner } from "../components/atoms";
import { NewFolderModal }       from "../components/NewFolderModal";
import { colorFor } from "../constants/theme";
import MailService  from "../services/MailService";

let _nextSubId = 100;

export function Sidebar({ selectedSubMenuId, onSelect }) {
  const { t }    = useLang();
  const { show } = useToast();

  const [menus, setMenus]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    MailService.getMenus()
      .then((data) => {
        setMenus(data);
        if (data.length) setExpanded({ [data[0].id]: true });
      })
      .catch(() => {
        const fb = MailService.fallbackMenus();
        setMenus(fb);
        if (fb.length) setExpanded({ [fb[0].id]: true });
        show(t.apiError, "danger");
      })
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  const handleCreateFolder = ({ name, accountId, icon }) => {
    const newSub = { id: ++_nextSubId, name, _icon: icon };
    setMenus((prev) =>
      prev.map((m) =>
        m.id === accountId
          ? { ...m, subMenus: [...m.subMenus, newSub] }
          : m
      )
    );

    setExpanded((p) => ({ ...p, [accountId]: true }));
    setShowModal(false);
    show(`Pasta "${name}" criada com sucesso!`, "success");
  };

  return (
    <>
      <nav style={{
        width: 230, flexShrink: 0, background: "var(--sidebar)",
        display: "flex", flexDirection: "column", overflow: "hidden",
      }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 14px 6px",
          borderBottom: "1px solid rgba(255,255,255,.06)",
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".8px", color: "#3d4460" }}>
            Contas
          </span>
          <button
            onClick={() => setShowModal(true)}
            title="Nova pasta"
            style={{
              display: "flex", alignItems: "center", gap: 5,
              padding: "4px 9px", borderRadius: 6,
              border: "1px solid rgba(255,255,255,.1)",
              background: "rgba(255,255,255,.06)",
              color: "#8892a4", fontSize: 11, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit",
              transition: "all .15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.12)"; e.currentTarget.style.color = "#c8cfe0"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.color = "#8892a4"; }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Nova pasta
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          <style>{`nav ::-webkit-scrollbar-thumb{background:#2e3550}`}</style>

          {loading
            ? <div style={{ display: "flex", justifyContent: "center", padding: 32 }}>
                <Spinner color="#4f6ef7" trackColor="#2e3550" />
              </div>
            : menus.map((menu) => (
                <MenuGroup
                  key={menu.id}
                  menu={menu}
                  isOpen={!!expanded[menu.id]}
                  selectedSubMenuId={selectedSubMenuId}
                  onToggle={() => toggle(menu.id)}
                  onSelectSub={onSelect}
                />
              ))
          }
        </div>
      </nav>

      {showModal && (
        <NewFolderModal
          accounts={menus.map((m) => ({ id: m.id, name: m.name }))}
          onConfirm={handleCreateFolder}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

function MenuGroup({ menu, isOpen, selectedSubMenuId, onToggle, onSelectSub }) {
  const initials = menu.name.match(/\b\w/g)?.slice(0, 2).join("").toUpperCase() ?? menu.name.slice(0, 2).toUpperCase();

  return (
    <div style={{ marginBottom: 2 }}>
      <button
        onClick={onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 9, padding: "9px 14px",
          cursor: "pointer", border: "none", background: "none",
          width: "calc(100% - 12px)", margin: "0 6px", fontFamily: "inherit",
          color: "var(--sidebar-text)", fontSize: 13, fontWeight: 600,
          transition: "background .12s, color .12s", borderRadius: 6,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--sidebar-hover)"; e.currentTarget.style.color = "#c8cfe0"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--sidebar-text)"; }}
      >
        <div style={{ width: 22, height: 22, borderRadius: 6, background: colorFor(menu.name), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
          {initials}
        </div>
        <span style={{ flex: 1, textAlign: "left" }}>{menu.name}</span>
        <svg
          width="12" height="12" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          style={{ transition: "transform .22s", transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", flexShrink: 0 }}
        >
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>

      <div style={{ overflow: "hidden", maxHeight: isOpen ? 600 : 0, transition: "max-height .25s ease" }}>
        {menu.subMenus.map((sub) => {
          const active = selectedSubMenuId === sub.id;
          return (
            <button
              key={sub.id}
              onClick={() => onSelectSub(sub.id, sub.name)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "7px 14px 7px 36px", cursor: "pointer",
                border: "none", background: active ? "var(--sidebar-active-bg)" : "none",
                width: "calc(100% - 12px)", margin: "1px 6px", fontFamily: "inherit",
                color: active ? "var(--sidebar-active)" : "var(--sidebar-text)",
                fontSize: 12.5, fontWeight: active ? 600 : 500,
                transition: "background .12s, color .12s", borderRadius: 6,
                position: "relative",
              }}
              onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = "var(--sidebar-hover)"; e.currentTarget.style.color = "#c8cfe0"; } }}
              onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--sidebar-text)"; } }}
            >
              {active && (
                <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: "60%", background: "var(--accent2)", borderRadius: "0 3px 3px 0" }} />
              )}
              <SubMenuIcon name={sub.name} color={active ? "var(--accent2)" : "#5a6480"} />
              <span style={{ flex: 1, textAlign: "left" }}>{sub.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
