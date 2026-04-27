import { useState, useEffect, useRef } from "react";
import { useLang } from "../hooks";

export function NewFolderModal({ accounts, onConfirm, onClose }) {
  const { t } = useLang();
  const [name, setName]       = useState("");
  const [accountId, setAccId] = useState(accounts[0]?.id ?? null);
  const [icon, setIcon]       = useState("inbox");
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const ICONS = [
    { id: "inbox",  label: "Entrada",  svg: <InboxSvg /> },
    { id: "outbox", label: "Saída",    svg: <OutSvg /> },
    { id: "vip",    label: "VIP",      svg: <VipSvg /> },
    { id: "trash",  label: "Lixo",     svg: <TrashSvg /> },
    { id: "folder", label: "Pasta",    svg: <FolderSvg /> },
  ];

  const handleSubmit = () => {
    if (!name.trim()) return;
    onConfirm({ name: name.trim(), accountId, icon });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        {/* Header */}
        <div className="modal-header">
          <span className="modal-title" id="modal-title">
            Nova Pasta
          </span>
          <button
            onClick={onClose}
            style={{ width: 28, height: 28, borderRadius: 7, border: "none", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text3)" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "none"}
            aria-label="Fechar"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <label className="modal-label">Conta</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {accounts.map((acc) => (
                <button
                  key={acc.id}
                  onClick={() => setAccId(acc.id)}
                  style={{
                    padding: "6px 14px", borderRadius: 20,
                    border: `1.5px solid ${accountId === acc.id ? "var(--accent)" : "var(--border)"}`,
                    background: accountId === acc.id ? "var(--accent-dim)" : "var(--surface2)",
                    color: accountId === acc.id ? "var(--accent)" : "var(--text2)",
                    fontFamily: "inherit", fontSize: 12.5, fontWeight: 600,
                    cursor: "pointer", transition: "all .15s",
                  }}
                >
                  {acc.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="modal-label" htmlFor="folder-name">Nome da pasta</label>
            <input
              ref={inputRef}
              id="folder-name"
              className="modal-input"
              type="text"
              placeholder="Ex: Projetos, Urgente, Clientes…"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              maxLength={40}
            />
          </div>

          <div>
            <label className="modal-label">Ícone</label>
            <div style={{ display: "flex", gap: 8 }}>
              {ICONS.map((ic) => (
                <button
                  key={ic.id}
                  title={ic.label}
                  onClick={() => setIcon(ic.id)}
                  style={{
                    width: 40, height: 40, borderRadius: 9,
                    border: `1.5px solid ${icon === ic.id ? "var(--accent)" : "var(--border)"}`,
                    background: icon === ic.id ? "var(--accent-dim)" : "var(--surface2)",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all .15s", color: icon === ic.id ? "var(--accent)" : "var(--text3)",
                  }}
                >
                  {ic.svg}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-btn" onClick={onClose}>Cancelar</button>
          <button
            className="modal-btn primary"
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            Criar pasta
          </button>
        </div>
      </div>
    </div>
  );
}

const strokeProps = { fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" };
const InboxSvg  = () => <svg width="15" height="15" viewBox="0 0 24 24" {...strokeProps}><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>;
const OutSvg    = () => <svg width="15" height="15" viewBox="0 0 24 24" {...strokeProps}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const VipSvg    = () => <svg width="15" height="15" viewBox="0 0 24 24" {...strokeProps}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const TrashSvg  = () => <svg width="15" height="15" viewBox="0 0 24 24" {...strokeProps}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>;
const FolderSvg = () => <svg width="15" height="15" viewBox="0 0 24 24" {...strokeProps}><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>;
