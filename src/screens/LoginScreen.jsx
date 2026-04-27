import { useState } from "react";
import { useAuth, useLang } from "../hooks";
import { Spinner } from "../components/atoms";

export function LoginScreen() {
  const { login }            = useAuth();
  const { lang, setLang, t } = useLang();
  const [user, setUser]  = useState("");
  const [pass, setPass]  = useState("");
  const [err, setErr]    = useState("");
  const [busy, setBusy]  = useState(false);

  const attempt = async () => {
    if (busy) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 650));
    if (user === "Admin" && pass === "Admin") login(user);
    else setErr(t.loginError);
    setBusy(false);
  };

  const inp = (hasErr) => ({
    width: "100%", padding: "11px 14px", borderRadius: 10,
    background: "var(--surface2)", border: `1.5px solid ${hasErr ? "#ef4444" : "var(--border)"}`,
    color: "var(--text)", fontSize: 14, outline: "none", fontFamily: "inherit",
    transition: "border-color .2s",
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, position: "relative", overflow: "hidden" }}>
      {[{ top: "-18%", right: "-8%", s: 480 }, { bottom: "-12%", left: "-6%", s: 300 }].map((b, i) => (
        <div key={i} style={{ position: "absolute", width: b.s, height: b.s, borderRadius: "50%", background: "radial-gradient(circle, rgba(79,110,247,.12) 0%, transparent 68%)", top: b.top, right: b.right, bottom: b.bottom, left: b.left, pointerEvents: "none" }} />
      ))}

      <button onClick={() => setLang(lang === "pt" ? "en" : "pt")}
        style={{ position: "absolute", top: 20, right: 20, background: "var(--surface)", border: "1.5px solid var(--border)", borderRadius: 8, color: "var(--text2)", padding: "5px 12px", cursor: "pointer", fontSize: 11, fontWeight: 700, fontFamily: "inherit" }}>
        {lang === "pt" ? "EN" : "PT"}
      </button>

      <div style={{ background: "var(--surface)", borderRadius: 20, padding: "44px 40px", width: "100%", maxWidth: 400, border: "1px solid var(--border)", boxShadow: "0 20px 60px rgba(0,0,0,.10)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, borderRadius: 15, background: "var(--accent)", margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(79,110,247,.4)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "var(--text)", letterSpacing: "-.4px" }}>{t.appName}</h1>
          <p style={{ color: "var(--text3)", fontSize: 13, marginTop: 4 }}>{t.welcome}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: t.username, value: user, set: setUser, type: "text",     ph: "Admin"    },
            { label: t.password, value: pass, set: setPass, type: "password", ph: "••••••••" },
          ].map(({ label, value, set, type, ph }) => (
            <div key={label}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--text3)", marginBottom: 7, textTransform: "uppercase", letterSpacing: ".6px" }}>{label}</label>
              <input type={type} value={value} placeholder={ph} style={inp(!!err)}
                onChange={(e) => { set(e.target.value); setErr(""); }}
                onKeyDown={(e) => e.key === "Enter" && attempt()}
                onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.boxShadow = "0 0 0 3px var(--accent-dim)"; }}
                onBlur={(e)  => { e.target.style.borderColor = err ? "#ef4444" : "var(--border)"; e.target.style.boxShadow = "none"; }}
              />
            </div>
          ))}

          {err && <p role="alert" style={{ color: "#ef4444", fontSize: 12, textAlign: "center" }}>{err}</p>}

          <button onClick={attempt} disabled={busy}
            style={{ padding: 13, borderRadius: 12, background: busy ? "var(--text3)" : "var(--accent)", color: "#fff", fontWeight: 700, fontSize: 14, border: "none", cursor: busy ? "not-allowed" : "pointer", fontFamily: "inherit", boxShadow: busy ? "none" : "0 4px 18px rgba(79,110,247,.45)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4, transition: "background .2s" }}
            onMouseEnter={(e) => { if (!busy) e.currentTarget.style.background = "var(--accent2)"; }}
            onMouseLeave={(e) => { if (!busy) e.currentTarget.style.background = "var(--accent)"; }}>
            {busy ? <><Spinner size={16} color="#fff" trackColor="rgba(255,255,255,.3)" /> {t.signIn}…</> : t.signIn}
          </button>

          <p style={{ textAlign: "center", color: "var(--text3)", fontSize: 11 }}>{t.demoHint}</p>
        </div>
      </div>
    </div>
  );
}
