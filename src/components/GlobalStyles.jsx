export function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      html,body,#root{height:100%;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px}
      ::-webkit-scrollbar{width:5px}
      ::-webkit-scrollbar-track{background:transparent}
      ::-webkit-scrollbar-thumb{background:#d0d5e0;border-radius:10px}
      :root{
        --bg:#f0f2f5;--surface:#fff;--surface2:#f7f8fa;
        --sidebar:#1e2235;--sidebar-text:#a0a8c0;--sidebar-active:#fff;
        --sidebar-active-bg:#2d3452;--sidebar-hover:#272d44;
        --accent:#4f6ef7;--accent2:#6c85fa;--accent-dim:rgba(79,110,247,.1);
        --border:#e4e7ef;--text:#1a1d2e;--text2:#5a6070;--text3:#8892a4;
        --danger:#ef4444;--success:#22c55e;
        --ai:#7c3aed;--ai-dim:rgba(124,58,237,.08);--ai-border:rgba(124,58,237,.2);
        --shadow:0 1px 3px rgba(0,0,0,.06),0 4px 16px rgba(0,0,0,.04);
        --shadow-md:0 4px 24px rgba(0,0,0,.10);
        --radius:10px;--radius-sm:6px;
      }
      @keyframes spin{to{transform:rotate(360deg)}}
      @keyframes shimmer{0%{background-position:-300px 0}100%{background-position:300px 0}}
      @keyframes fadeSlideIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
      @keyframes dropIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
      @keyframes blink-cursor{0%,100%{opacity:1}50%{opacity:0}}
      @keyframes chipBounce{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-5px);opacity:1}}
      @keyframes modalIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}

      .card-in{animation:fadeSlideIn .2s ease both}
      .skeleton{
        background:linear-gradient(90deg,#edf0f5 25%,#f5f7fa 50%,#edf0f5 75%);
        background-size:600px 100%;animation:shimmer 1.4s infinite;border-radius:8px
      }

      /* ── Checkbox hover via CSS — fix principal ── */
      .mail-card-row{position:relative}

      /* Owner circle + checkbox wrapper */
      .owner-area{
        width:40px;height:40px;flex-shrink:0;position:relative;
        display:flex;align-items:center;justify-content:center;
      }
      .owner-circle{
        position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
        transition:opacity .15s;
        pointer-events:none;
      }
      .cbx-layer{
        position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
        opacity:0;transition:opacity .15s;
      }

      /* Hover no CARD → mostra checkbox, esconde círculo */
      .mail-card-row:hover .owner-area .owner-circle{ opacity:0; }
      .mail-card-row:hover .owner-area .cbx-layer   { opacity:1; }

      /* Selecionado → checkbox sempre visível */
      .mail-card-row.is-selected .owner-area .owner-circle{ opacity:0; }
      .mail-card-row.is-selected .owner-area .cbx-layer   { opacity:1; }

      /* Custom checkbox */
      .mc-cbx{
        width:20px;height:20px;border-radius:5px;
        border:2px solid #c5cbdb;background:#fff;
        cursor:pointer;appearance:none;-webkit-appearance:none;
        transition:border-color .15s,background .15s;
        flex-shrink:0;
      }
      .mc-cbx:hover{ border-color:var(--accent); }
      .mc-cbx:checked{
        background:var(--accent);border-color:var(--accent);
        background-image:url("data:image/svg+xml,%3Csvg width='11' height='8' viewBox='0 0 11 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3.5L4 6.5L10 1' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat:no-repeat;background-position:center;
      }

      /* User checkboxes */
      .mc-ucbx{
        width:16px;height:16px;border-radius:4px;
        border:2px solid #c5cbdb;background:#fff;
        cursor:pointer;appearance:none;-webkit-appearance:none;
        transition:border-color .15s,background .15s;
      }
      .mc-ucbx:hover{ border-color:var(--accent); }
      .mc-ucbx:checked{
        background:var(--accent);border-color:var(--accent);
        background-image:url("data:image/svg+xml,%3Csvg width='9' height='7' viewBox='0 0 9 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3L3.5 5.5L8 1' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat:no-repeat;background-position:center;
      }

      /* Modal overlay */
      .modal-overlay{
        position:fixed;inset:0;background:rgba(0,0,0,.45);
        display:flex;align-items:center;justify-content:center;
        z-index:9000;padding:16px;
      }
      .modal-box{
        background:var(--surface);border-radius:14px;
        width:100%;max-width:380px;
        box-shadow:0 24px 64px rgba(0,0,0,.2);
        animation:modalIn .18s ease both;
        overflow:hidden;
      }
      .modal-header{
        padding:18px 20px 14px;
        border-bottom:1px solid var(--border);
        display:flex;align-items:center;justify-content:space-between;
      }
      .modal-title{font-size:15px;font-weight:700;color:var(--text)}
      .modal-body{padding:20px}
      .modal-footer{
        padding:14px 20px;border-top:1px solid var(--border);
        display:flex;justify-content:flex-end;gap:8px;
      }
      .modal-input{
        width:100%;padding:10px 13px;border-radius:8px;
        border:1.5px solid var(--border);background:var(--surface2);
        font-family:inherit;font-size:13.5px;color:var(--text);
        outline:none;transition:border-color .2s,box-shadow .2s;
      }
      .modal-input:focus{
        border-color:var(--accent);
        box-shadow:0 0 0 3px var(--accent-dim);
      }
      .modal-label{
        display:block;font-size:11px;font-weight:700;
        color:var(--text3);text-transform:uppercase;
        letter-spacing:.6px;margin-bottom:7px;
      }
      .modal-btn{
        padding:8px 18px;border-radius:8px;border:1.5px solid var(--border);
        background:var(--surface);color:var(--text2);
        font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;
        transition:all .15s;
      }
      .modal-btn:hover{background:var(--surface2)}
      .modal-btn.primary{
        background:var(--accent);border-color:var(--accent);color:#fff;
      }
      .modal-btn.primary:hover{background:var(--accent2);border-color:var(--accent2)}
      .modal-btn.primary:disabled{opacity:.5;cursor:not-allowed}
    `}</style>
  );
}
