import { useState, useCallback } from "react";
import { useAuth, useLang, useToast } from "../hooks";
import { Sidebar }         from "../panels/Sidebar";
import { MailList }        from "../panels/MailList";
import { Toolbar }         from "../components/Toolbar";
import { SmartReplyPanel } from "../components/SmartReplyPanel";
import MailService         from "../services/MailService";

export function MainScreen() {
  const { user, logout }     = useAuth();
  const { lang, setLang, t } = useLang();
  const { show }             = useToast();

  const [subMenuId, setSubMenuId]     = useState(null);
  const [subMenuName, setSubMenuName] = useState("");
  const [items, setItems]             = useState([]);
  const [loading, setLoading]         = useState(false);

  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectedUsers, setSelectedUsers] = useState({});
  const [activeDetailId, setActiveDetailId] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSelectSubMenu = useCallback(async (id, name) => {
    setSubMenuId(id);
    setSubMenuName(name);
    setItems([]);
    setSelectedItems(new Set());
    setSelectedUsers({});
    setActiveDetailId(null);
    setLoading(true);
    try {
      const data = await MailService.getItems(id);
      setItems(data);
    } catch {
      const fallback = MailService.fallbackItems();
      setItems(fallback);
      show(t.apiError, "danger");
    }
    setLoading(false);
  }, []);

  const handleCardClick = useCallback((itemId) => {
    setActiveDetailId((prev) => (prev === itemId ? null : itemId));
  }, []);

  const handleToggleSelect = useCallback((itemId) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
        setSelectedUsers((u) => { const n = { ...u }; delete n[itemId]; return n; });
      } else {
        next.add(itemId);
      }
      return next;
    });
  }, []);

  const handleToggleUser = useCallback((itemId, userInitials) => {
    setSelectedUsers((prev) => {
      const set = new Set(prev[itemId] ?? []);
      set.has(userInitials) ? set.delete(userInitials) : set.add(userInitials);
      return { ...prev, [itemId]: set };
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set());
      setSelectedUsers({});
    } else {
      setSelectedItems(new Set(items.map((i) => i.id)));
    }
  }, [items, selectedItems]);

  const handleArchive = useCallback(() => {
    const cnt = selectedItems.size;
    setItems((prev) => prev.filter((i) => !selectedItems.has(i.id)));
    if (activeDetailId && selectedItems.has(activeDetailId)) setActiveDetailId(null);
    setSelectedItems(new Set());
    setSelectedUsers({});
    show(t.archived(cnt), "success");
  }, [selectedItems, activeDetailId]);

  const handleRefresh = useCallback(() => {
    if (subMenuId) handleSelectSubMenu(subMenuId, subMenuName);
  }, [subMenuId, subMenuName]);

  const activeItem = items.find((i) => i.id === activeDetailId) ?? null;

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg)" }}>
      <Header
        user={user}
        lang={lang}
        setLang={setLang}
        t={t}
        logout={logout}
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        userMenuOpen={userMenuOpen}
        setUserMenuOpen={setUserMenuOpen}
      />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar selectedSubMenuId={subMenuId} onSelect={handleSelectSubMenu} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
          <Toolbar
            subMenuName={subMenuName}
            itemCount={items.length}
            selectedCount={selectedItems.size}
            onArchive={handleArchive}
            onSelectAll={handleSelectAll}
            onRefresh={handleRefresh}
          />

          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <MailList
              items={items}
              loading={loading}
              hasFolder={!!subMenuId}
              searchQuery={searchQuery}
              selectedItems={selectedItems}
              selectedUsers={selectedUsers}
              activeDetailId={activeDetailId}
              onCardClick={handleCardClick}
              onToggleSelect={handleToggleSelect}
              onToggleUser={handleToggleUser}
            />

            <div style={{ width: activeItem ? 360 : 0, flexShrink: 0, transition: "width .3s cubic-bezier(.4,0,.2,1)", overflow: "hidden" }}>
              {activeItem && (
                <SmartReplyPanel
                  item={activeItem}
                  onClose={() => setActiveDetailId(null)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ user, lang, setLang, t, logout, searchQuery, onSearch, userMenuOpen, setUserMenuOpen }) {
  return (
    <header style={{ height: 52, background: "var(--surface)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 20px", gap: 12, flexShrink: 0, zIndex: 100, position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <span style={{ fontWeight: 800, fontSize: 17, color: "var(--text)", letterSpacing: "-.4px" }}>{t.appName}</span>
      </div>

      <div style={{ flex: 1, maxWidth: 400, margin: "0 auto", position: "relative" }}>
        <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </span>
        <input value={searchQuery} onChange={(e) => onSearch(e.target.value)} placeholder={t.search}
          style={{ width: "100%", padding: "7px 12px 7px 34px", borderRadius: 20, border: "1.5px solid var(--border)", background: "var(--surface2)", fontSize: 13, fontFamily: "inherit", color: "var(--text)", outline: "none", transition: "border-color .2s" }}
          onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "0 0 0 3px var(--accent-dim)"; }}
          onBlur={(e)  => { e.target.style.borderColor = "var(--border)";  e.target.style.boxShadow = "none"; }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }}>
        <IconBtn>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
        </IconBtn>

        <div style={{ position: "relative" }}>
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 10px 4px 4px", borderRadius: 20, cursor: "pointer", border: "none", background: userMenuOpen ? "var(--surface2)" : "none", fontFamily: "inherit", transition: "background .15s" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
            onMouseLeave={(e) => { if (!userMenuOpen) e.currentTarget.style.background = "none"; }}
          >
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>
              {user?.[0]?.toUpperCase() ?? "U"}
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{user}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="2.5" strokeLinecap="round" style={{ transition: "transform .2s", transform: userMenuOpen ? "rotate(180deg)" : "rotate(0deg)" }}><polyline points="6 9 12 15 18 9"/></svg>
          </button>

          {userMenuOpen && (
            <>
              <div style={{ position: "fixed", inset: 0, zIndex: 998 }} onClick={() => setUserMenuOpen(false)} />
              <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", boxShadow: "var(--shadow-md)", minWidth: 200, zIndex: 999, overflow: "hidden", animation: "dropIn .15s ease both" }}>
                <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid var(--border)" }}>
                  <p style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{user}</p>
                  <p style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{t.admin}</p>
                </div>
                <DropItem onClick={() => setUserMenuOpen(false)} icon={<PersonIcon />}>{t.profile}</DropItem>
                <DropItem onClick={() => setUserMenuOpen(false)} icon={<SettingsIcon />}>{t.settings}</DropItem>
                <DropItem onClick={() => setUserMenuOpen(false)} icon={<LangIcon />} onClickFn={() => setLang(lang === "pt" ? "en" : "pt")}>
                  {lang === "pt" ? "Switch to English" : "Mudar para Português"}
                </DropItem>
                <div style={{ height: 1, background: "var(--border)", margin: "4px 0" }} />
                <DropItem onClick={() => { setUserMenuOpen(false); logout(); }} icon={<LogoutIcon />} danger>{t.logout}</DropItem>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function IconBtn({ children }) {
  return (
    <button style={{ width: 34, height: 34, borderRadius: 8, border: "none", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text2)", transition: "background .15s" }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
      {children}
    </button>
  );
}

function DropItem({ children, onClick, icon, danger, onClickFn }) {
  return (
    <button onClick={onClickFn ?? onClick}
      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", cursor: "pointer", fontSize: 13, color: danger ? "var(--danger)" : "var(--text2)", transition: "background .12s, color .12s", border: "none", background: "none", width: "100%", fontFamily: "inherit", textAlign: "left" }}
      onMouseEnter={(e) => { e.currentTarget.style.background = danger ? "#fef2f2" : "var(--surface2)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}>
      {icon}{children}
    </button>
  );
}

const PersonIcon   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const SettingsIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>;
const LangIcon     = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>;
const LogoutIcon   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
