import { useState, useEffect, useRef } from "react";
import { useLang, useToast } from "../hooks";
import { generateSmartReplies } from "../api/claude";
import { colorFor } from "../constants/theme";
import { sleep } from "../utils/helpers";

/* ── Typing effect for the summary ── */
async function typeInto(setText, text) {
  for (let i = 1; i <= text.length; i++) {
    setText(text.slice(0, i));
    await sleep(16);
  }
}

export function SmartReplyPanel({ item, onClose }) {
  const { lang, t }   = useLang();
  const { show }      = useToast();
  const [draft, setDraft]     = useState("");
  const [summary, setSummary] = useState("");
  const [typing, setTyping]   = useState(false);
  const [chips, setChips]     = useState(null); // null = loading
  const textareaRef = useRef(null);
  const isEn = lang === "en";

  useEffect(() => {
    if (!item) return;
    setSummary("");
    setChips(null);
    setDraft("");
    setTyping(true);

    generateSmartReplies(item, lang)
      .then(async (data) => {
        const sumText = isEn ? data.summary : data.resumo;
        await typeInto(setSummary, sumText ?? "—");
        setTyping(false);
        setChips([
          { label: t.formal,  text: data.formal  ?? "—" },
          { label: t.casual,  text: data.casual  ?? "—" },
          { label: t.brief,   text: isEn ? data.brief : data.breve ?? "—" },
        ]);
      })
      .catch(() => {
        setTyping(false);
        setSummary("Não foi possível gerar o resumo.");
        setChips([]);
      });
  }, [item?.id]);

  const useChip = (text) => {
    setDraft(text);
    textareaRef.current?.focus();
    show(t.useSuggestion, "ai");
  };

  const copyChip = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => show(t.copied, "success"))
      .catch(() => show(t.copyFail, "danger"));
  };

  const handleSend = () => {
    if (!draft.trim()) { show(t.emptyDraft, "danger"); return; }
    show(t.sent, "success");
    setDraft("");
    onClose();
  };

  if (!item) return null;

  return (
    <div style={{ width: 360, flexShrink: 0, background: "var(--surface)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "16px 18px 12px", borderBottom: "1px solid var(--border)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
          <p style={{ fontSize: 12, color: "var(--text3)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 2 }}>{item.subject}</p>
        </div>
        <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: "none", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text3)", flexShrink: 0, transition: "background .15s" }}
          onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 18 }}>

        <Section label={t.participants} icon={<PeopleIcon />} iconColor="var(--text3)">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {(item.users ?? []).map((u, i) => (
              <div key={i} title={u} style={{ width: 30, height: 30, borderRadius: "50%", background: colorFor(u), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff", cursor: "default", position: "relative" }}>
                {u}
              </div>
            ))}
          </div>
        </Section>

        <Section label={t.aiSummary} icon={<SparkleIcon />} iconColor="var(--ai)" accent>
          <div style={{ background: "var(--ai-dim)", border: "1px solid var(--ai-border)", borderRadius: "var(--radius)", padding: "12px 14px", fontSize: 12.5, color: "var(--text2)", lineHeight: 1.6, minHeight: 52, display: "flex", alignItems: typing && !summary ? "center" : "flex-start", justifyContent: typing && !summary ? "center" : "flex-start" }}>
            {typing && !summary
              ? <BounceDots />
              : <>{summary}{typing && <span style={{ display: "inline-block", width: 2, height: 13, background: "var(--ai)", marginLeft: 2, animation: "blink-cursor .8s steps(1) infinite", verticalAlign: "middle" }} />}</>
            }
          </div>
        </Section>

        <Section label={t.aiSuggestions} icon={<SparkleIcon />} iconColor="var(--ai)" accent>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {chips === null
              ? [0, 1, 2].map((i) => (
                  <div key={i} style={{ background: "var(--ai-dim)", border: "1px solid var(--ai-border)", borderRadius: "var(--radius)", padding: "12px 14px", minHeight: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <BounceDots />
                  </div>
                ))
              : chips.map((chip, i) => (
                  <ReplyChip key={i} chip={chip} onUse={useChip} onCopy={copyChip} delay={i * 60} />
                ))
            }
          </div>
        </Section>
      </div>

      <div style={{ borderTop: "1px solid var(--border)", padding: "14px 18px", flexShrink: 0 }}>
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".5px", color: "var(--text3)", marginBottom: 8 }}>{t.draft}</p>
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t.draftPlaceholder}
          rows={3}
          style={{ width: "100%", padding: "10px 12px", borderRadius: "var(--radius-sm)", border: "1.5px solid var(--border)", fontFamily: "inherit", fontSize: 13, color: "var(--text)", resize: "none", outline: "none", background: "var(--surface2)", lineHeight: 1.5, transition: "border-color .2s" }}
          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
        />
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <button onClick={handleSend} style={{ flex: 1, padding: 8, borderRadius: "var(--radius-sm)", border: "none", background: "var(--accent)", color: "#fff", fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "background .15s" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent2)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "var(--accent)"}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M22 2L15 22 11 13 2 9 22 2Z" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            {t.send}
          </button>
          <button onClick={() => setDraft("")} style={{ padding: "8px 14px", borderRadius: "var(--radius-sm)", border: "1.5px solid var(--border)", background: "none", color: "var(--text2)", fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "background .15s" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
            {t.clear}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ label, icon, iconColor = "var(--text3)", accent = false, children }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
        {accent
          ? <div style={{ width: 16, height: 16, borderRadius: 4, background: "var(--ai)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
          : <span style={{ color: iconColor, display: "flex" }}>{icon}</span>
        }
        <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".6px", color: accent ? "var(--ai)" : "var(--text3)" }}>{label}</span>
      </div>
      {children}
    </div>
  );
}

function ReplyChip({ chip, onUse, onCopy, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(124,58,237,.12)" : "var(--ai-dim)",
        border: `1.5px solid ${hovered ? "var(--ai)" : "var(--ai-border)"}`,
        borderRadius: "var(--radius)", padding: "10px 12px",
        cursor: "pointer", position: "relative", overflow: "hidden",
        transition: "border-color .15s, background .15s, transform .12s",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
        animation: "fadeSlideIn .25s ease both",
        animationDelay: `${delay}ms`,
      }}
      onClick={() => onUse(chip.text)}
    >
      <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".5px", color: "var(--ai)", marginBottom: 4, display: "flex", alignItems: "center", gap: 4 }}>
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--ai)" strokeWidth="2.5" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        {chip.label}
      </div>
      <div style={{ fontSize: 12.5, color: "var(--text2)", lineHeight: 1.5 }}>{chip.text}</div>
      {hovered && (
        <div style={{ position: "absolute", top: 8, right: 8, display: "flex", gap: 4 }}>
          <ChipBtn title="Usar" onClick={(e) => { e.stopPropagation(); onUse(chip.text); }}>↵</ChipBtn>
          <ChipBtn title="Copiar" onClick={(e) => { e.stopPropagation(); onCopy(chip.text); }}>⎘</ChipBtn>
        </div>
      )}
    </div>
  );
}

function ChipBtn({ children, title, onClick }) {
  return (
    <button onClick={onClick} title={title} style={{ width: 22, height: 22, borderRadius: 5, border: "none", background: "rgba(124,58,237,.15)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ai)", fontSize: 12, transition: "background .12s" }}
      onMouseEnter={(e) => e.currentTarget.style.background = "rgba(124,58,237,.28)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "rgba(124,58,237,.15)"}>
      {children}
    </button>
  );
}

function BounceDots() {
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
      {[0, 150, 300].map((d) => (
        <span key={d} style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--ai)", display: "block", animation: `chipBounce .9s ${d}ms ease-in-out infinite` }} />
      ))}
    </div>
  );
}

function PeopleIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>;
}

function SparkleIcon() {
  return <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
}
