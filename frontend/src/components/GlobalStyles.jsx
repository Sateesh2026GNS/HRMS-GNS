export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      :root{
        --bg:#0a0a0c;--bg2:#111116;--bg3:#18181f;--border:#252530;
        --text:#e8e8f0;--muted:#6b6b80;
        --accent:#00d4ff;--accent2:#a78bfa;
        --green:#34d399;--red:#f87171;--yellow:#facc15;--orange:#fb923c;
      }
      .hrms{display:flex;height:100vh;overflow:hidden;background:var(--bg);font-family:'JetBrains Mono',monospace;color:var(--text)}
      /* SIDEBAR */
      .sb{width:220px;min-width:220px;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column}
      .sb-logo{padding:22px 20px 16px;border-bottom:1px solid var(--border);font-family:'Syne',sans-serif;font-size:20px;font-weight:800}
      .sb-logo span{color:var(--accent)}
      .sb-tag{font-size:8px;color:var(--muted);letter-spacing:2px;text-transform:uppercase;margin-top:2px}
      .sb-sec{padding:14px 10px 4px;font-size:8px;color:var(--muted);letter-spacing:2px;text-transform:uppercase}
      .nav{display:flex;align-items:center;gap:9px;padding:9px 10px;margin:2px 6px;border-radius:8px;cursor:pointer;transition:all 0.15s;font-size:11px;color:var(--muted);font-family:'Syne',sans-serif;font-weight:600;border:1px solid transparent}
      .nav:hover{background:var(--bg3);color:var(--text)}
      .nav.on{background:rgba(0,212,255,0.1);color:var(--accent);border-color:rgba(0,212,255,0.2)}
      .sb-bot{margin-top:auto;padding:14px;border-top:1px solid var(--border)}
      .uchip{display:flex;align-items:center;gap:9px;padding:7px;border-radius:8px}
      .uav{width:30px;height:30px;border-radius:7px;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#000;font-family:'Syne',sans-serif;flex-shrink:0}
      /* MAIN */
      .main{flex:1;display:flex;flex-direction:column;overflow:hidden}
      .topbar{height:56px;background:var(--bg2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 20px;gap:14px}
      .tb-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;flex:1}
      .sb-box{display:flex;align-items:center;gap:7px;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:6px 11px;width:200px}
      .sb-box input{background:transparent;border:none;outline:none;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:11px;width:100%}
      .sb-box input::placeholder{color:var(--muted)}
      .content{flex:1;overflow-y:auto;padding:20px}
      .content::-webkit-scrollbar{width:3px}
      .content::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}
      /* CARDS */
      .card{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:18px}
      .card-sm{padding:13px}
      .ct{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;margin-bottom:2px}
      .cs{font-size:9px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:14px}
      /* GRIDS */
      .g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
      .g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
      .g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
      /* STAT */
      .sc{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:18px;position:relative;overflow:hidden}
      .sc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--ac,var(--accent))}
      .sl{font-size:9px;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase}
      .sv{font-family:'Syne',sans-serif;font-size:30px;font-weight:800;line-height:1;margin:7px 0 3px}
      .si{position:absolute;right:14px;top:14px;font-size:26px;opacity:0.12}
      /* BTN */
      .btn{padding:7px 14px;border-radius:8px;cursor:pointer;font-family:'Syne',sans-serif;font-size:11px;font-weight:600;border:none;transition:all 0.15s;display:inline-flex;align-items:center;gap:5px}
      .bp{background:var(--accent);color:#000}.bp:hover{filter:brightness(1.12)}
      .bo{background:transparent;color:var(--text);border:1px solid var(--border)}.bo:hover{border-color:var(--accent);color:var(--accent)}
      .bd{background:rgba(248,113,113,0.15);color:var(--red);border:1px solid rgba(248,113,113,0.2)}.bd:hover{background:rgba(248,113,113,0.25)}
      .bg2c{background:rgba(52,211,153,0.15);color:var(--green);border:1px solid rgba(52,211,153,0.2)}.bg2c:hover{background:rgba(52,211,153,0.25)}
      .bsm{padding:4px 9px;font-size:10px;border-radius:6px}
      /* TABLE */
      .tw{overflow-x:auto}
      table{width:100%;border-collapse:collapse;font-size:11px}
      th{text-align:left;padding:9px 11px;color:var(--muted);font-size:9px;letter-spacing:1.5px;text-transform:uppercase;border-bottom:1px solid var(--border);font-weight:500}
      td{padding:11px;border-bottom:1px solid rgba(37,37,48,0.5);vertical-align:middle}
      tr:last-child td{border-bottom:none}
      tr:hover td{background:rgba(255,255,255,0.02)}
      .av{width:30px;height:30px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-family:'Syne',sans-serif;flex-shrink:0}
      /* BADGE */
      .badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:4px;font-size:9px;font-weight:600;letter-spacing:0.5px;font-family:'Syne',sans-serif}
      .bg{background:rgba(52,211,153,0.15);color:var(--green)}
      .br{background:rgba(248,113,113,0.15);color:var(--red)}
      .by{background:rgba(250,204,21,0.15);color:var(--yellow)}
      .bb{background:rgba(0,212,255,0.15);color:var(--accent)}
      .bp2{background:rgba(167,139,250,0.15);color:var(--accent2)}
      .bgr{background:rgba(107,107,128,0.2);color:var(--muted)}
      /* FORM */
      .fg{margin-bottom:13px}
      .fl{font-size:9px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:5px;display:block}
      .fi{width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:8px 11px;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:11px;outline:none;transition:border-color 0.15s}
      .fi:focus{border-color:var(--accent)}
      select.fi{appearance:none;cursor:pointer}
      textarea.fi{resize:vertical;min-height:72px}
      /* MODAL */
      .mo{position:fixed;inset:0;background:rgba(0,0,0,0.82);backdrop-filter:blur(4px);z-index:100;display:flex;align-items:center;justify-content:center}
      .md{background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:24px;width:480px;max-height:85vh;overflow-y:auto}
      .md::-webkit-scrollbar{width:3px}
      .md::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}
      .mt2{font-family:'Syne',sans-serif;font-size:17px;font-weight:800;margin-bottom:3px}
      .ms{font-size:10px;color:var(--muted);margin-bottom:20px}
      .ma{display:flex;gap:9px;justify-content:flex-end;margin-top:20px}
      /* TABS */
      .tabs{display:flex;gap:3px;margin-bottom:16px;background:var(--bg3);border-radius:9px;padding:3px;width:fit-content}
      .tab{padding:6px 14px;border-radius:7px;cursor:pointer;font-size:11px;font-family:'Syne',sans-serif;font-weight:600;transition:all 0.15s;color:var(--muted)}
      .tab.on{background:var(--bg2);color:var(--text);box-shadow:0 2px 8px rgba(0,0,0,0.3)}
      /* PROGRESS */
      .pb{height:3px;background:var(--bg3);border-radius:2px;overflow:hidden;margin-top:5px}
      .pf{height:100%;border-radius:2px;transition:width 0.5s ease}
      /* NOTICE */
      .notice{background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.2);border-radius:8px;padding:10px 14px;font-size:10px;color:var(--accent);margin-bottom:14px}
      /* ATT */
      .ag{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
      .ac{aspect-ratio:1;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:8px;cursor:pointer;transition:transform 0.1s}
      .ac:hover{transform:scale(1.1)}
      .aP{background:rgba(52,211,153,0.25);color:var(--green)}
      .aA{background:rgba(248,113,113,0.2);color:var(--red)}
      .aL{background:rgba(250,204,21,0.2);color:var(--yellow)}
      .aW{background:var(--bg3);color:var(--border)}
      .aF{background:rgba(255,255,255,0.03);color:var(--border)}
      /* CHART */
      .cbars{display:flex;align-items:flex-end;gap:7px;height:90px}
      .bar{flex:1;border-radius:4px 4px 0 0;transition:opacity 0.2s;cursor:pointer}
      .bar:hover{opacity:0.75}
      /* DOT */
      .dot{width:5px;height:5px;border-radius:50%;background:var(--yellow);display:inline-block;margin-left:5px}
      /* ANIM */
      @keyframes fi2{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
      .fa{animation:fi2 0.22s ease}
      /* UTILS */
      .mb14{margin-bottom:14px}.mb18{margin-bottom:18px}.mt14{margin-top:14px}.mt18{margin-top:18px}
      .flex{display:flex}.items-c{align-items:center}.jb{justify-content:space-between}.f1{flex:1}
      .gap8{gap:8px}.gap10{gap:10px}.gap12{gap:12px}
      /* OTU HR PLUS layout - light main area */
      .hrms-otu{background:#f5f6f8}
      .main-otu{background:#fff}
      .topbar-otu{background:#fff;border-bottom:1px solid #e8eaed;box-shadow:0 1px 3px rgba(0,0,0,0.04)}
      .topbar-otu .tb-title{color:#1a1a2e}
      .content{background:#fff}
      .hrms-otu .card{background:#fff;border-color:#e8eaed}
      .hrms-otu .sc{background:#fff;border-color:#e8eaed}
      .hrms-otu .sc .sl,.hrms-otu .ct,.hrms-otu .card .ct{color:#1a1a2e}
      .hrms-otu .cs,.hrms-otu .sc .sl{color:#6b7280}
      .hrms-otu .content{color:#374151}
      .hrms-otu table th{color:#6b7280}
      .hrms-otu table td{color:#374151;border-color:#e5e7eb}
      .hrms-otu .fi{background:#f9fafb;border-color:#e5e7eb;color:#1f2937}
      .hrms-otu .fi::placeholder{color:#9ca3af}
      /* DASHBOARD OTU */
      .dashboard-otu{padding:0 0 32px;font-family:'Syne',sans-serif}
      .dash-welcome-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:20px 24px;margin-bottom:20px}
      .dash-welcome{display:flex;justify-content:space-between;align-items:center}
      .dash-welcome-title{font-size:30px;font-weight:700;color:#1f57d6;margin:0}
      .dash-welcome-illus{opacity:0.95}
      .dash-welcome-illus img{display:block;height:96px;width:auto}
      .dash-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:18px}
      .dash-grid-3{grid-template-columns:repeat(3,1fr)}
      .dash-grid-2{grid-template-columns:1fr 2fr}
      .dash-grid-top{grid-template-columns:2fr 1.2fr 1fr}
      .dash-side-col{display:flex;flex-direction:column;gap:18px}
      .dash-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:18px;box-shadow:0 1px 3px rgba(0,0,0,0.04)}
      .dash-card-title{font-size:15px;font-weight:700;color:#1a1a2e;margin-bottom:12px}
      .dash-card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
      .dash-tag{font-size:11px;color:#6b7280;background:#f3f4f6;padding:4px 10px;border-radius:6px}
      .dash-work{grid-column:span 1}
      .dash-date{font-size:12px;color:#6b7280;margin-bottom:8px}
      .dash-timer{font-size:24px;font-weight:700;color:#1a1a2e;font-family:'JetBrains Mono',monospace;margin-bottom:8px}
      .dash-progress{height:6px;background:#e5e7eb;border-radius:3px;overflow:hidden;margin-bottom:16px}
      .dash-progress-bar{height:100%;background:#14b8a6;border-radius:3px;transition:width 0.3s}
      .dash-work-btns{display:flex;gap:10px;flex-wrap:wrap}
      .dash-btn-teal{background:#14b8a6;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;font-family:'Syne',sans-serif}
      .dash-btn-teal:hover{background:#0d9488}
      .dash-analytics-row{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:12px}
      .dash-analytics-row2{margin-top:12px}
      .dash-analytics-item{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:70px}
      .dash-ai-icon{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px}
      .dash-ai-icon-sm{font-size:16px;opacity:0.8}
      .dash-ai-green{background:rgba(34,197,94,0.15);color:#16a34a}
      .dash-ai-blue{background:rgba(59,130,246,0.15);color:#2563eb}
      .dash-ai-red{background:rgba(239,68,68,0.15);color:#ef4444}
      .dash-ai-yellow{background:rgba(234,179,8,0.2);color:#a16207}
      .dash-ai-gray{background:#f3f4f6;color:#6b7280}
      .dash-ai-label{font-size:11px;color:#6b7280}
      .dash-ai-val{font-size:18px;font-weight:700;color:#1a1a2e}
      .dash-tabs-row{display:flex;gap:6px}
      .dash-tab-btn{padding:6px 14px;border-radius:6px;border:1px solid #e5e7eb;background:#fff;font-size:12px;color:#6b7280;cursor:pointer;font-family:'Syne',sans-serif}
      .dash-tab-btn:hover{background:#f9fafb}
      .dash-tab-btn.active{background:#eff6ff;color:#2563eb;border-color:#93c5fd}
      .dash-celebration,.dash-donut-card{display:flex;flex-direction:column;align-items:center;text-align:center}
      .dash-empty-illus{font-size:48px;margin:16px 0 8px;opacity:0.7}
      .dash-illus-beach{font-size:56px}
      .dash-empty-text{font-size:13px;color:#6b7280}
      .dash-empty-state{display:flex;flex-direction:column;align-items:center;padding:24px 0;text-align:center}
      .dash-donut-wrap{display:flex;justify-content:center;margin-top:8px}
      .dash-donut{position:relative;width:120px;height:120px}
      .dash-donut svg{width:100%;height:100%}
      .dash-donut-num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:#1a1a2e}
      .dash-donut-legend{display:flex;gap:14px;justify-content:center;margin-top:6px;font-size:11px;color:#6b7280}
      .dash-donut-legend i{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:6px;vertical-align:middle}
      .dot-blue{background:#1e3a8a}
      .dot-gray{background:#9ca3af}
      .dash-shifts{display:flex;flex-direction:column;gap:14px}
      .dash-shift-item{display:flex;gap:12px;align-items:flex-start}
      .dash-shift-avatar{width:36px;height:36px;border-radius:50%;background:#dbeafe;color:#2563eb;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0}
      .dash-shift-label{font-size:13px;font-weight:600;color:#1a1a2e}
      .dash-shift-meta{font-size:11px;color:#6b7280;margin-top:4px}
      .dash-expenses{display:flex;flex-direction:column;align-items:center}
      .dash-expenses-donut{position:relative;width:100px;height:100px;margin-top:8px}
      .dash-expenses-donut svg{width:100%;height:100%}
      .dash-expenses-val{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:#1a1a2e}
      .dash-leaves-list{display:flex;flex-direction:column;gap:10px;max-height:200px;overflow-y:auto}
      .dash-leave-row{display:flex;align-items:center;gap:12px}
      .dash-leave-icon{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
      .dash-leave-info{flex:1;display:flex;flex-direction:column}
      .dash-leave-info span:first-child{font-size:12px;font-weight:600;color:#1a1a2e}
      .dash-leave-sub{font-size:10px;color:#6b7280;margin-top:2px}
      .dash-leave-num{width:28px;height:28px;border-radius:50%;background:#f3f4f6;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#1a1a2e}
      .dash-approval-tabs{display:flex;gap:4px;margin-bottom:16px;border-bottom:1px solid #e5e7eb;padding-bottom:8px}
      .dash-approval-tab{padding:6px 12px;border:none;background:transparent;font-size:12px;color:#6b7280;cursor:pointer;font-family:'Syne',sans-serif;border-radius:4px}
      .dash-approval-tab:hover{background:#f9fafb}
      .dash-approval-tab.active{color:#2563eb;font-weight:600;box-shadow:inset 0 -2px 0 #2563eb}
      .dash-footer{text-align:center;padding:24px 0 0;font-size:12px;color:#9ca3af}
      .dash-empty-panel{min-height:180px;background:#f5f6f8;border:1px dashed #e5e7eb}
      .dash-payslips{display:flex;flex-direction:column;align-items:center;text-align:center}
      @media (max-width:1200px){.dash-grid{grid-template-columns:repeat(2,1fr)}.dash-grid-3{grid-template-columns:1fr}}
      @media (max-width:1200px){.dash-grid-top{grid-template-columns:1fr}.dash-grid-2{grid-template-columns:1fr}.dash-side-col{flex-direction:column}}
      @media (max-width:768px){.dash-grid{grid-template-columns:1fr}.dash-welcome{flex-direction:column;align-items:flex-start}}
      /* PAYSLIPS */
      .payslips-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .payslips-header{display:flex;align-items:center;gap:10px;margin-bottom:12px}
      .payslips-back{border:none;background:transparent;font-size:18px;color:#1f2937;cursor:pointer}
      .payslips-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .payslips-year{margin-left:auto;border:1px solid #e5e7eb;border-radius:6px;padding:6px 10px;font-size:12px;background:#fff}
      .payslips-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;min-height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
      .payslips-card-icon{display:flex;align-items:center;justify-content:center}
      .payslips-card-text{font-size:14px;font-weight:600;color:#1f2937}
      /* ATTENDANCE VIEW */
      .att-view{font-family:'Syne',sans-serif;padding-bottom:32px}
      .att-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:24px}
      .att-title{font-size:24px;font-weight:700;color:#1a1a2e;margin:0 0 4px}
      .att-subtitle{font-size:14px;color:#6b7280;margin:0}
      .att-month-nav{display:flex;align-items:center;gap:12px}
      .att-nav-btn{width:36px;height:36px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;font-size:20px;cursor:pointer;color:#374151;display:flex;align-items:center;justify-content:center}
      .att-nav-btn:hover{background:#f9fafb;border-color:#d1d5db}
      .att-month-label{font-size:16px;font-weight:600;color:#1a1a2e;min-width:100px;text-align:center}
      .att-view-toggles{display:flex;gap:8px}
      .att-view-btn{display:flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;font-size:14px;color:#6b7280;cursor:pointer;font-family:'Syne',sans-serif}
      .att-view-btn:hover{background:#f9fafb}
      .att-view-btn.active{background:#eff6ff;border-color:#3b82f6;color:#2563eb}
      .att-employee-row{display:flex;flex-wrap:wrap;align-items:flex-start;gap:24px;margin-bottom:20px}
      .att-employee-select{min-width:200px}
      .att-employee-select label{display:block;font-size:12px;color:#6b7280;margin-bottom:6px}
      .att-employee-select select{width:100%;padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;font-size:14px;background:#fff}
      .att-summary-cards{display:flex;flex-wrap:wrap;gap:12px;flex:1}
      .att-summary-card{background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px 16px;min-width:100px;box-shadow:0 1px 2px rgba(0,0,0,0.04)}
      .att-summary-value{display:block;font-size:18px;font-weight:700;color:#1a1a2e}
      .att-summary-label{font-size:12px;color:#6b7280}
      .att-view-type{display:flex;gap:24px;margin-bottom:20px}
      .att-radio{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:14px;color:#374151}
      .att-radio input{width:18px;height:18px;accent-color:#2563eb;cursor:pointer}
      .att-radio.active{color:#1a1a2e;font-weight:500}
      .att-calendar-wrap{border:1px solid #e8eaed;border-radius:12px;overflow:hidden;background:#fff}
      .att-calendar-headers{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;background:#e5e7eb}
      .att-day-header{padding:10px;background:#f9fafb;font-size:12px;font-weight:600;color:#374151}
      .att-calendar-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;background:#e5e7eb}
      .att-cell{min-height:100px;background:#fff;padding:10px;position:relative}
      .att-cell.other-month{background:#fafafa;color:#9ca3af}
      .att-cell-top{display:flex;align-items:center;gap:6px;margin-bottom:6px}
      .att-cell-icon{font-size:12px}
      .att-cell-date{font-size:12px;color:#374151;font-weight:500}
      .att-weekend-tag{background:#fef3c7;color:#92400e;font-size:11px;padding:4px 10px;border-radius:12px;text-align:center;margin-top:8px;font-weight:500}
      .att-cell-details{font-size:11px;color:#6b7280;margin-top:8px;line-height:1.6}
      .att-list-wrap{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .att-list-table{width:100%;border-collapse:collapse;font-size:14px}
      .att-list-table th{text-align:left;padding:12px 16px;background:#f9fafb;color:#6b7280;font-weight:600;font-size:12px}
      .att-list-table td{padding:12px 16px;border-top:1px solid #e5e7eb}
      .att-empty{color:#9ca3af;text-align:center;padding:24px}
      .att-actions{display:flex;gap:12px;margin-top:20px}
      .att-check-btn{padding:10px 20px;background:#14b8a6;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;font-family:'Syne',sans-serif}
      .att-check-btn:hover{background:#0d9488}
      .att-export-btn{padding:10px 20px;background:#fff;color:#374151;border:1px solid #e5e7eb;border-radius:8px;font-size:14px;cursor:pointer}
      .att-export-btn:hover{background:#f9fafb}
      .att-footer{text-align:center;padding:24px 0 0;font-size:12px;color:#9ca3af}
      /* ATTENDANCE APPROVAL */
      .att-approval{font-family:'Syne',sans-serif;padding-bottom:32px}
      .att-approval-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
      .att-approval-title{font-size:20px;font-weight:700;color:#1a1a2e;margin:0}
      .att-approval-action{background:#f5f8ff;border:1px solid #9fc1ff;color:#4f7efc;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer}
      .att-approval-filters{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:16px}
      .att-approval-filter select{padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:13px;color:#374151;min-width:160px}
      .att-approval-filter select.att-approval-status{min-width:110px}
      .att-approval-filter select.att-approval-status option[disabled]{color:#6b7280}
      .att-approval-filter.small select{min-width:50px}
      .att-approval-range{display:flex;align-items:center;gap:10px;color:#1a1a2e;font-weight:600;font-size:13px;margin-left:10px;margin-right:auto}
      .att-approval-nav{width:28px;height:28px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;cursor:pointer}
      .att-approval-view{display:flex;gap:8px}
      .att-approval-view-btn{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;font-size:13px;color:#6b7280;cursor:pointer}
      .att-approval-view-btn.active{background:#eff6ff;border-color:#3b82f6;color:#2563eb}
      .att-approval-table{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .att-approval-table table{width:100%;border-collapse:collapse;font-size:12px}
      .att-approval-table th,.att-approval-table td{padding:10px;border-bottom:1px solid #e5e7eb;text-align:center}
      .att-approval-group{background:#e9f2ff;color:#1f2937;font-weight:600}
      .att-approval-subhead th{background:#f8fafc;color:#6b7280;font-weight:600}
      .att-approval-table th[rowspan]{vertical-align:middle}
      .att-approval-empty{color:#6b7280;text-align:center;padding:16px}
      .check-col{width:36px}
      /* OVERTIME */
      .ot-wrap{font-family:'Syne',sans-serif;padding-bottom:32px}
      .ot-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
      .ot-title{font-size:18px;font-weight:700;color:#1a1a2e;margin:0}
      .ot-view-toggle{display:flex;gap:6px}
      .ot-view-toggle.pill{background:#f3f6ff;border:1px solid #c7d7ff;border-radius:12px;padding:4px}
      .ot-view-btn{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid transparent;background:transparent;border-radius:10px;font-size:13px;color:#6b7280;cursor:pointer}
      .ot-view-btn.active{background:#eff6ff;border-color:#3b82f6;color:#2563eb}
      .ot-filters{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:16px;flex-wrap:wrap}
      .ot-select{padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:13px;color:#374151;min-width:160px}
      .ot-range{display:flex;align-items:center;gap:12px;font-weight:600;color:#1a1a2e;margin-left:10px}
      .ot-nav{width:28px;height:28px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;cursor:pointer}
      .ot-actions{display:flex;align-items:center;gap:8px;margin-left:auto}
      .ot-outline{background:#fff;border:1px solid #c7d7ff;color:#5b84ff;border-radius:8px;padding:8px 12px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px}
      .ot-clock{display:inline-flex;align-items:center;justify-content:center;color:#5b84ff}
      .ot-outline.danger{border-color:#fca5a5;color:#ef4444}
      .ot-primary{background:#1f6feb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .ot-filter{background:#fff;border:1px solid #c7d7ff;color:#5b84ff;border-radius:8px;padding:8px 12px;font-size:13px;display:flex;align-items:center;gap:6px}
      .ot-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:16px}
      .ot-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px}
      .ot-table{width:100%;border-collapse:collapse;font-size:12px}
      .ot-table th,.ot-table td{padding:8px;border-bottom:1px solid #e5e7eb;text-align:left}
      .ot-table th:first-child,.ot-table td:first-child{text-align:center;width:32px}
      .ot-table.detail td,.ot-table.detail th{text-align:center}
      .ot-head{background:#e9f2ff;color:#1f2937}
      .ot-emp{display:inline-flex;align-items:center;gap:8px}
      .ot-emp-avatar{width:22px;height:22px;border-radius:50%;background:#dbeafe;color:#2563eb;display:inline-flex;align-items:center;justify-content:center}
      .ot-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:12px;font-size:11px;font-weight:600}
      .ot-pill.pending{background:#fff7ed;color:#d97706;border:1px solid #fde68a}
      .ot-table-footer{display:flex;align-items:center;justify-content:space-between;padding-top:10px;font-size:12px;color:#6b7280}
      .ot-show select{margin:0 6px;padding:4px 6px;border:1px solid #e5e7eb;border-radius:6px}
      .ot-pagination{display:flex;align-items:center;gap:8px}
      .ot-pagination button{border:1px solid #e5e7eb;background:#fff;border-radius:6px;padding:2px 8px}
      .ot-pagination button.active{background:#2563eb;color:#fff;border-color:#2563eb;border-radius:999px;width:26px;height:26px;padding:0}
      .ot-actions-row{display:flex;align-items:center;gap:6px;justify-content:center}
      .ot-icon{width:22px;height:22px;border:1px solid #e5e7eb;background:#fff;border-radius:999px;cursor:pointer;font-size:12px;display:flex;align-items:center;justify-content:center}
      .ot-icon.ok{border-color:#22c55e;color:#22c55e}
      .ot-icon.no{border-color:#ef4444;color:#ef4444}
      .ot-icon.warn{border-color:#f59e0b;color:#f59e0b}
      .ot-icon.edit{border-color:#3b82f6;color:#3b82f6}
      .ot-detail-footer{display:flex;align-items:center;justify-content:space-between;padding-top:10px;font-size:12px;color:#6b7280}
      .ot-total div{font-weight:700;color:#1a1a2e;margin-top:4px}
      .ot-approve-actions{display:flex;gap:8px}
      /* MINIMUM OVERTIME */
      .ot-min-wrap{font-family:'Syne',sans-serif;padding-bottom:32px}
      .ot-min-header{display:flex;align-items:center;gap:8px;margin-bottom:14px}
      .ot-min-back{font-size:20px;color:#6b7280}
      .ot-min-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .ot-min-filters{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:16px}
      .ot-min-select{padding:8px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:13px;color:#374151;min-width:180px}
      .ot-min-date{display:flex;align-items:center;gap:10px;padding:8px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:13px;color:#9ca3af;min-width:180px;justify-content:space-between}
      .ot-min-date-icon{color:#6b7280}
      .ot-min-reset{background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .ot-min-month{margin-left:auto;font-size:13px;color:#6b7280;font-weight:600}
      .ot-min-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:16px}
      .ot-min-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .ot-min-table-head{display:flex;justify-content:space-between;gap:10px;background:#e9f2ff;padding:10px 12px;font-size:12px;font-weight:600;color:#1f2937}
      .ot-min-empty-row{padding:10px 12px;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280;text-align:center}
      .ot-min-empty{background:#fff;border:1px solid #e8eaed;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;min-height:220px}
      .ot-min-empty-text{margin-top:12px;font-size:13px;color:#6b7280}
      /* LEAVE PAGE */
      .leave-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .leave-header{margin-bottom:8px}
      .leave-title{font-size:18px;font-weight:700;color:#1a1a2e;margin:0}
      .leave-topbar{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .leave-month-nav{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e}
      .leave-nav-btn{width:28px;height:28px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;cursor:pointer}
      .leave-request-btn{background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .leave-cards{display:flex;align-items:center;gap:12px;margin-bottom:12px}
      .leave-card-nav{width:28px;height:28px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;color:#6b7280;cursor:pointer}
      .leave-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px;min-width:140px;text-align:center;box-shadow:0 1px 2px rgba(0,0,0,0.04)}
      .leave-card-icon{width:32px;height:32px;border-radius:50%;background:#f3f4f6;display:inline-flex;align-items:center;justify-content:center;margin-bottom:6px}
      .leave-card-title{font-size:12px;font-weight:600;color:#1a1a2e;margin-bottom:8px}
      .leave-card-metrics{display:flex;align-items:center;justify-content:center;gap:12px;font-size:11px;color:#6b7280}
      .leave-card-label{font-size:10px;color:#6b7280}
      .leave-card-value{font-weight:600;color:#111827;margin-top:2px}
      .leave-card-divider{width:1px;height:24px;background:#e5e7eb}
      .leave-table-wrap{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .leave-table{width:100%;border-collapse:collapse;font-size:12px}
      .leave-table th{background:#e9f2ff;color:#1f2937;padding:10px;text-align:left;font-weight:600}
      .leave-table td{padding:10px;border-top:1px solid #e5e7eb;color:#374151}
      .leave-empty{padding:16px;text-align:center;color:#6b7280}
      .leave-table-footer{display:flex;align-items:center;justify-content:space-between;padding:10px;font-size:12px;color:#6b7280}
      .leave-entries select{margin:0 6px;padding:4px 6px;border:1px solid #e5e7eb;border-radius:6px}
      .leave-pager button{border:1px solid #e5e7eb;background:#fff;border-radius:6px;padding:2px 8px;margin-left:4px}
      .leave-approvals{font-family:'Syne',sans-serif;padding-bottom:32px}
      .leave-approvals-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
      .leave-approvals-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .leave-approvals-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e}
      .leave-approvals-filters{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .leave-approvals-filters .leave-request-btn{margin-left:auto}
      .leave-approvals-select{padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:13px;color:#374151;min-width:160px}
      .leave-approvals-dropdown{position:relative}
      .leave-approvals-select-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer}
      .leave-approvals-caret{color:#6b7280}
      .leave-approvals-dropdown-panel{position:absolute;top:44px;left:0;width:240px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.08);padding:10px;z-index:10}
      .leave-approvals-dropdown-panel.leave-approvals-dropdown-left{left:-10px}
      .leave-approvals-dropdown-panel.leave-approvals-dropdown-right{left:0}
      .leave-approvals-search{display:flex;align-items:center;gap:8px;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;color:#6b7280;margin-bottom:8px}
      .leave-approvals-search-icon{display:flex;align-items:center;justify-content:center;color:#9ca3af}
      .leave-approvals-search input{border:none;outline:none;font-size:13px;width:100%}
      .leave-approvals-option{padding:8px 10px;border-radius:6px;font-size:13px;color:#1a1a2e;cursor:pointer}
      .leave-approvals-option.active{background:#e9f2ff}
      /* EMPLOYEES */
      .employees-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .employees-header{margin-bottom:6px}
      .employees-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .employees-tabs{display:flex;align-items:center;gap:24px;border-bottom:1px solid #e5e7eb;margin-bottom:12px}
      .employees-tab{padding:10px 4px;border:none;background:transparent;font-size:13px;font-weight:600;color:#6b7280;cursor:pointer;position:relative}
      .employees-tab.active{color:#2563eb}
      .employees-tab.active:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:#2563eb;border-radius:2px}
      .employees-toolbar{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .employees-emp-select{min-width:220px}
      .employees-actions{display:flex;align-items:center;gap:10px}
      .employees-filter-btn{display:flex;align-items:center;gap:6px;padding:8px 12px;border:1px solid #5b84ff;background:#fff;color:#5b84ff;border-radius:6px;font-size:13px}
      .employees-add-btn{padding:8px 14px;border:none;background:#2563eb;color:#fff;border-radius:8px;font-size:13px;font-weight:600}
      .employees-name{display:flex;align-items:center;gap:10px}
      .employees-action-cell{position:relative;text-align:right}
      .employees-action-btn{width:28px;height:28px;border:none;background:#eef4ff;border-radius:6px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;color:#2563eb}
      .employees-action-btn span{width:4px;height:4px;border-radius:50%;background:currentColor;display:block}
      .employees-action-menu{position:absolute;right:0;top:36px;width:200px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;box-shadow:0 10px 24px rgba(0,0,0,0.08);z-index:12;overflow:hidden}
      .employees-action-item{display:flex;align-items:center;gap:8px;width:100%;padding:10px 12px;border:none;background:#fff;text-align:left;font-size:13px;color:#1f2937;cursor:pointer}
      .employees-action-item:hover{background:#f3f4f6}
      .employees-action-icon{width:18px;display:inline-flex;justify-content:center}
      .employee-add-modal{width:min(1100px,92vw);max-height:90vh;overflow:hidden}
      .employee-add-modal .md-header{padding:16px 20px;border-bottom:1px solid #e5e7eb}
      .employee-add-modal .ma{display:flex;justify-content:flex-end;gap:10px;padding:12px 20px;border-top:1px solid #e5e7eb;background:#f8fafc;position:sticky;bottom:0}
      .employee-form{padding:16px 20px 24px;max-height:72vh;overflow:auto}
      .employee-section{background:#fff;border:1px solid #eef2f7;border-radius:12px;padding:16px;margin-bottom:16px}
      .employee-section-title{font-size:14px;font-weight:700;color:#1f2937;margin:0 0 12px}
      .employee-subsection-title{font-size:13px;font-weight:700;color:#1f2937;margin:18px 0 10px}
      .employee-section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
      .employee-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
      .employee-grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
      .employee-grid-span-2{grid-column:span 2}
      .employee-grid-span-1{grid-column:span 1}
      .employee-inline{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .employee-probation{display:flex;align-items:center;gap:8px}
      .employee-probation-suffix{padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;font-size:12px;color:#6b7280}
      .employee-textarea{min-height:70px;resize:vertical}
      .employee-plus-btn{width:28px;height:28px;border:none;background:#2563eb;color:#fff;border-radius:6px;font-size:16px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
      .employee-cancel-btn{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:8px 16px;font-size:13px}
      .employee-save-btn{background:#2563eb;color:#fff;border:none;border-radius:6px;padding:8px 18px;font-size:13px;font-weight:600}
      .employee-edu-table{display:flex;flex-direction:column;gap:8px}
      .employee-edu-row{display:grid;grid-template-columns:70px 1.2fr 1.1fr 0.9fr 1fr 80px;align-items:center;gap:10px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:10px}
      .employee-edu-head{background:#e9f2ff;border-color:#e2e8f0;font-weight:600;color:#1f2937}
      .employee-edu-cell{display:flex;flex-direction:column;gap:4px}
      .employee-edu-input{width:100%;border:none;border-bottom:1px solid #e5e7eb;padding:6px 4px;font-size:12px;background:transparent}
      .employee-edu-input:focus{outline:none;border-bottom-color:#2563eb}
      .employee-edu-error{font-size:10px;color:#ef4444}
      .employee-edu-date{display:flex;align-items:center;gap:6px}
      .employee-edu-icon{font-size:12px;color:#6b7280}
      .employee-edu-actions{display:flex;align-items:center;gap:8px;justify-content:flex-end}
      .employee-edu-btn{width:24px;height:24px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;cursor:pointer;font-size:12px}
      .employee-edu-remove{color:#ef4444;border-color:#fecaca}
      .employee-edu-ok{color:#22c55e;border-color:#bbf7d0}
      .employee-edu-add{display:flex;justify-content:flex-end}
      .employee-workexp-modal{width:min(640px,92vw)}
      .employee-workexp-modal .md-header{padding:16px 20px;border-bottom:1px solid #e5e7eb}
      .employee-workexp-modal .ma{display:flex;justify-content:center;gap:12px;padding:12px 20px;border-top:1px solid #e5e7eb}
      .employee-workexp-body{padding:16px 20px 20px}
      .employee-richtext{border:1px solid #e5e7eb;border-radius:8px;overflow:hidden}
      .employee-richtext-toolbar{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid #e5e7eb;background:#f9fafb}
      .employee-richtext-toolbar button{border:none;background:transparent;font-weight:600;cursor:pointer}
      .employee-richtext-area{width:100%;border:none;min-height:120px;padding:10px 12px;font-size:13px;resize:vertical}
      .employee-details-modal{width:min(1200px,94vw);max-height:92vh;overflow:hidden}
      .employee-details{padding:14px 16px 20px;max-height:88vh;overflow:auto;background:#f5f8ff}
      .employee-details-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
      .employee-details-back{border:none;background:transparent;font-size:18px;color:#1f2937;cursor:pointer}
      .employee-details-title{font-size:15px;font-weight:700;color:#1f2937}
      .employee-details-cards{display:grid;grid-template-columns:1.1fr 1.6fr 1.4fr 1.6fr;gap:12px;margin-bottom:12px}
      .employee-details-card{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:12px}
      .employee-profile-card{display:flex;flex-direction:column;align-items:center;gap:8px;justify-content:center}
      .employee-avatar{width:56px;height:56px;border-radius:50%;background:#eef4ff;display:flex;align-items:center;justify-content:center}
      .employee-profile-name{font-size:13px;font-weight:700;color:#1f2937}
      .employee-profile-meta{display:flex;gap:12px;color:#6b7280;font-size:11px}
      .employee-card-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:#1f2937;margin-bottom:8px}
      .employee-edit-btn{border:none;background:#eff6ff;color:#2563eb;border-radius:6px;padding:4px 6px;font-size:12px;cursor:pointer}
      .employee-kv{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#1f2937;padding:4px 0;border-bottom:1px solid #f3f4f6}
      .employee-kv:last-child{border-bottom:none}
      .employee-muted{font-size:12px;color:#6b7280;padding:6px 0}
      .employee-details-body{display:grid;grid-template-columns:260px 1fr;gap:12px}
      .employee-leaves{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:12px}
      .employee-leaves-title{font-size:12px;font-weight:700;color:#1f2937;margin-bottom:8px}
      .employee-leave-row{display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f3f4f6}
      .employee-leave-row:last-child{border-bottom:none}
      .employee-leave-name{font-size:12px;font-weight:600;color:#1f2937}
      .employee-leave-sub{font-size:10px;color:#6b7280}
      .employee-leave-count{width:26px;height:26px;border-radius:50%;border:2px solid #dbeafe;display:flex;align-items:center;justify-content:center;font-size:11px;color:#2563eb}
      .employee-details-main{display:flex;flex-direction:column;gap:10px}
      .employee-tabs{display:flex;align-items:center;gap:16px;border-bottom:1px solid #e5e7eb;background:#fff;border-radius:10px;padding:8px 12px}
      .employee-tab{border:none;background:transparent;font-size:12px;color:#6b7280;padding:6px 2px;cursor:pointer}
      .employee-tab.active{color:#2563eb;font-weight:600;border-bottom:2px solid #2563eb}
      .employee-info-card{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:12px}
      .employee-empty-card{min-height:200px}
      .employee-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:160px;color:#6b7280}
      .employee-empty-title{font-size:13px;font-weight:600}
      .employee-docs{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .employee-doc-row{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e5e7eb;padding:10px 6px;font-size:12px}
      .employee-upload-btn{border:none;background:transparent;color:#2563eb;font-size:16px;cursor:pointer}
      .employee-payslips-modal{width:min(920px,92vw);max-height:86vh}
      .employee-payslips-header{display:flex;align-items:center;gap:10px;padding:12px 16px}
      .employee-payslips-title{font-size:14px;font-weight:700;color:#1f2937}
      .employee-payslips-year{margin-left:auto;border:1px solid #e5e7eb;border-radius:6px;padding:6px 10px;font-size:12px}
      .employee-payslips-empty{margin:0 16px 18px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
      .employee-payslips-icon{width:56px;height:56px;border-radius:12px;background:#e9f2ff;color:#2563eb;display:flex;align-items:center;justify-content:center;font-size:24px}
      .employee-payslips-text{font-size:13px;font-weight:600;color:#1f2937}
      .employee-modal-wave{height:70px;margin:0 -20px 12px;background:linear-gradient(180deg,#bcd0f3 0%,rgba(188,208,243,0.2) 70%);border-top-left-radius:14px;border-top-right-radius:14px;position:relative}
      .employee-modal-wave:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='120' viewBox='0 0 600 120'%3E%3Cpath d='M0 60 C120 20 240 100 360 60 C450 30 520 90 600 60' stroke='rgba(255,255,255,0.6)' stroke-width='2' fill='none'/%3E%3Cpath d='M0 80 C140 40 260 120 380 80 C470 50 540 110 600 80' stroke='rgba(255,255,255,0.6)' stroke-width='2' fill='none'/%3E%3C/svg%3E") center/cover no-repeat;opacity:0.8}
      .employee-offboarding-modal{width:min(560px,92vw);background:#fff;color:#1f2937}
      .employee-offboarding-modal .md-header{padding:16px 20px 0}
      .employee-offboarding-body{padding:0 20px 20px}
      .employee-offboarding-actions{display:flex;justify-content:flex-end;margin-top:12px}
      .employee-weeklypref-modal{width:min(560px,92vw);max-height:86vh;overflow:hidden;background:#fff;color:#1f2937}
      .employee-weeklypref-modal .md-header{padding:16px 20px 0}
      .employee-weeklypref-body{padding:0 20px 20px;max-height:72vh;overflow:auto}
      .employee-save-btn.disabled{opacity:0.5;pointer-events:none}
      .employee-weeklypref-history{margin-top:16px}
      .employee-weeklypref-history-title{font-size:14px;font-weight:700;color:#1f2937;margin-bottom:8px}
      .employee-weeklypref-card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:12px}
      .employee-weeklypref-date{color:#2563eb;font-weight:600;font-size:12px;margin-bottom:10px}
      .employee-weeklypref-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:8px}
      .employee-weeklypref-label{font-size:11px;color:#6b7280;margin-bottom:4px}
      .employee-weeklypref-value{font-size:12px;color:#1f2937}
      .employee-weeklypref-footer{display:flex;justify-content:space-between;font-size:11px;color:#6b7280;margin-top:10px}
      /* LEAVE MODAL */
      .leave-modal{padding-top:0}
      .leave-modal .md-header{position:relative;z-index:2;padding:22px 24px 0}
      .leave-modal .mt2{font-size:18px;font-weight:700}
      .leave-modal .md-close{position:absolute;right:16px;top:12px;background:transparent;border:none;font-size:18px;cursor:pointer}
      .leave-modal-header-wave{height:70px;margin:0 -24px;background:linear-gradient(180deg,#bcd0f3 0%,rgba(188,208,243,0.2) 70%);border-top-left-radius:14px;border-top-right-radius:14px;position:relative}
      .leave-modal-header-wave:after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='120' viewBox='0 0 600 120'%3E%3Cpath d='M0 60 C120 20 240 100 360 60 C450 30 520 90 600 60' stroke='rgba(255,255,255,0.6)' stroke-width='2' fill='none'/%3E%3Cpath d='M0 80 C140 40 260 120 380 80 C470 50 540 110 600 80' stroke='rgba(255,255,255,0.6)' stroke-width='2' fill='none'/%3E%3C/svg%3E") center/cover no-repeat;opacity:0.8}
      .leave-modal-body{padding:16px 24px 24px}
      .leave-label{display:block;margin:10px 0 6px;font-size:13px;color:#1a1a2e;font-weight:600}
      .leave-input{width:100%;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;font-size:13px;background:#fff;color:#1f2937}
      .leave-input.with-icon{display:flex;align-items:center;gap:8px;padding:0 10px}
      .leave-input.with-icon input{border:none;outline:none;flex:1;padding:10px 0;font-size:13px}
      .leave-input-icon{color:#6b7280;display:flex;align-items:center;justify-content:center}
      .leave-row{display:flex;gap:16px}
      .leave-col{flex:1}
      .leave-metrics{display:flex;justify-content:space-between;font-size:12px;color:#374151;margin:8px 0}
      .leave-textarea{min-height:90px;resize:none}
      .leave-upload{border:1px dashed #2563eb;border-radius:8px;padding:14px;text-align:center;color:#2563eb;font-size:13px}
      .leave-upload-btn{display:inline-flex;align-items:center;gap:8px;color:#2563eb;font-weight:600}
      .leave-upload-btn span{width:22px;height:22px;border-radius:50%;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:14px}
      /* LEAVE ADJUSTMENT */
      .leave-adjustment{font-family:'Syne',sans-serif;padding-bottom:32px}
      .leave-adjustment-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .leave-adjustment-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .leave-adjustment-save{background:#7aa2e6;color:#fff;border:none;border-radius:6px;padding:8px 16px;font-size:13px;font-weight:600}
      .leave-adjustment-filters{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .leave-adjustment-select{padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:13px;color:#374151;min-width:160px}
      .leave-adjustment-filter{display:flex;align-items:center;gap:6px;padding:8px 12px;border:1px solid #5b84ff;background:#fff;color:#5b84ff;border-radius:6px;font-size:13px}
      .leave-adjustment-table-wrap{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .leave-adjustment-scroll{overflow-x:auto}
      .leave-adjustment-table{width:100%;border-collapse:collapse;font-size:12px}
      .leave-adjustment-table th{background:#e9f2ff;color:#1f2937;padding:10px;text-align:center;font-weight:600}
      .leave-adjustment-table td{padding:10px;border-top:1px solid #e5e7eb;text-align:center;color:#374151}
      .leave-adjustment-emp{display:flex;align-items:center;gap:8px;text-align:left}
      .leave-adjustment-avatar{width:22px;height:22px;border-radius:50%;background:#dbeafe;color:#2563eb;display:inline-flex;align-items:center;justify-content:center}
      .leave-adjustment-input{width:36px;padding:4px;border:1px solid #e5e7eb;border-radius:4px;text-align:center}
      .leave-adjustment-action{text-align:center}
      .leave-adjustment-history{background:#1d4ed8;color:#fff;border:none;border-radius:4px;padding:4px 8px;font-size:10px;font-weight:600;margin-right:6px}
      .leave-adjustment-icon{border:none;background:transparent;color:#2563eb;cursor:pointer;font-size:16px}
      .leave-filter-modal .md-header{padding:16px 20px 0}
      .leave-filter-modal .leave-modal-body{padding:12px 20px 20px}
      .leave-history-modal{padding:0}
      .leave-history-modal .md-header{padding:12px 16px;border-bottom:1px solid #e5e7eb}
      .leave-history-body{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 16px;min-height:320px}
      .leave-history-text{margin-top:12px;font-size:14px;color:#6b7280}
      /* EXPENSES OVERVIEW */
      .expenses-overview{font-family:'Syne',sans-serif;padding-bottom:32px}
      .expenses-overview-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .expenses-overview-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .expenses-overview-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .expenses-overview-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;min-height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
      .expenses-overview-illustration{display:flex;align-items:center;justify-content:center}
      .expenses-overview-empty{font-size:13px;font-weight:600;color:#1f2937}
      /* EXPENSES - MY */
      .expenses-my{font-family:'Syne',sans-serif;padding-bottom:32px}
      .expenses-my-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .expenses-my-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .expenses-my-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .expenses-my-summary{display:grid;grid-template-columns:1fr 2fr;gap:12px;border:1px solid #c7d7ff;border-radius:10px;background:#fff;padding:12px;margin-bottom:12px}
      .expenses-my-summary-card{padding:8px 12px}
      .expenses-my-summary-title{font-size:12px;font-weight:700;color:#1f2937;margin-bottom:10px}
      .expenses-my-donut{width:140px;height:140px;border-radius:50%;border:14px solid #e5e7eb;display:flex;align-items:center;justify-content:center;margin:8px auto}
      .expenses-my-donut-inner{text-align:center}
      .expenses-my-donut-val{font-size:14px;font-weight:700;color:#ef4444}
      .expenses-my-donut-sub{font-size:10px;color:#6b7280}
      .expenses-my-chart{height:160px;position:relative}
      .expenses-my-chart-grid{position:absolute;inset:0;display:grid;grid-template-rows:repeat(6,1fr);gap:0}
      .expenses-my-chart-grid span{border-top:1px solid #eef2f7}
      .expenses-my-chart-axis{position:absolute;left:0;right:0;bottom:-14px;display:grid;grid-template-columns:repeat(12,1fr);font-size:10px;color:#6b7280}
      .expenses-my-chart-axis span{text-align:center}
      .expenses-my-table{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px}
      .expenses-my-table-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
      .expenses-my-table-head h2{font-size:14px;margin:0;color:#1f2937}
      .expenses-my-table-actions{display:flex;align-items:center;gap:10px}
      .expenses-add-modal{width:min(480px,92vw)}
      .expenses-add-modal .md-header{padding:16px 20px 0}
      .expenses-add-body{padding:0 20px 20px}
      .expenses-add-actions{display:flex;justify-content:flex-end;margin-top:12px}
      .expenses-attach{border:1px dashed #93c5fd;border-radius:8px;padding:12px;margin-top:8px}
      .expenses-attach-title{font-size:12px;font-weight:700;color:#1f2937}
      .expenses-attach-sub{font-size:10px;color:#6b7280;margin-top:2px}
      .expenses-attach-btn{margin-top:10px;width:100%;border:1px dashed #60a5fa;background:#eff6ff;color:#60a5fa;border-radius:8px;padding:8px;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px}
      .expenses-attach-plus{width:18px;height:18px;border-radius:50%;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px}
      /* EXPENSES - APPROVALS */
      .expenses-approvals{font-family:'Syne',sans-serif;padding-bottom:32px}
      .expenses-approvals-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .expenses-approvals-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .expenses-approvals-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .expenses-approvals-ghost{margin-left:auto;border:1px solid #c7d7ff;background:#f8fafc;color:#2563eb;border-radius:8px;padding:8px 14px;font-size:12px;font-weight:600}
      .expenses-approvals-toolbar{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .expenses-approvals-actions{display:flex;align-items:center;gap:10px}
      /* SITE VISIT */
      .site-visit{font-family:'Syne',sans-serif;padding-bottom:32px}
      .site-visit-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .site-visit-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .site-visit-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .site-visit-toolbar{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      /* ASSETS */
      .assets-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .assets-header{margin-bottom:12px}
      .assets-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .assets-empty-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;min-height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
      .assets-empty-illustration{display:flex;align-items:center;justify-content:center}
      .assets-add-btn{border:none;background:#2563eb;color:#fff;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600}
      .assets-empty-text{font-size:13px;color:#6b7280}
      /* SALARY COMPONENTS */
      .salary-components{font-family:'Syne',sans-serif;padding-bottom:32px}
      .salary-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .salary-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .salary-add-btn{background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .salary-add-btn:disabled{opacity:0.6;cursor:not-allowed}
      .salary-tabs{display:flex;align-items:center;gap:10px;margin-bottom:12px}
      .salary-tab{border:1px solid #dbeafe;background:#fff;color:#2563eb;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer}
      .salary-tab.active{background:#2563eb;color:#fff}
      .salary-table-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .salary-actions{display:flex;gap:8px}
      .salary-icon-btn{border:none;background:transparent;color:#2563eb;cursor:pointer;font-size:14px}
      .salary-toggle{position:relative;display:inline-block;width:38px;height:20px}
      .salary-toggle input{display:none}
      .salary-toggle span{position:absolute;cursor:pointer;inset:0;background:#d1d5db;border-radius:999px;transition:0.2s}
      .salary-toggle span:before{content:"";position:absolute;height:16px;width:16px;left:2px;top:2px;background:#fff;border-radius:50%;transition:0.2s}
      .salary-toggle input:checked + span{background:#93c5fd}
      .salary-toggle input:checked + span:before{transform:translateX(18px)}
      .salary-overtime{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:16px}
      .salary-overtime-title{font-size:13px;font-weight:700;color:#1f2937;margin-bottom:12px}
      .salary-overtime-option{display:flex;align-items:center;gap:10px;margin:12px 0}
      .salary-overtime-hint{font-size:11px;color:#6b7280;margin:6px 0 10px 28px}
      .salary-inline-input{display:inline-flex;align-items:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px 8px;min-width:90px;gap:6px}
      .salary-inline-input input{border:none;outline:none;width:60px}
      .salary-inline-text{font-size:12px;color:#374151}
      .salary-overtime-actions{display:flex;justify-content:flex-end;margin-top:12px}
      .salary-modal{width:min(520px,92vw)}
      .salary-modal .md-header{padding:16px 20px 0}
      .salary-modal-body{padding:0 20px 20px}
      .salary-radio-group{margin:10px 0}
      .salary-radio-title{font-size:12px;font-weight:600;color:#1f2937;margin-bottom:6px}
      .salary-radio{display:flex;align-items:center;gap:8px;margin-right:16px;font-size:13px;color:#1f2937}
      .salary-radio input{display:none}
      .salary-radio span{width:14px;height:14px;border-radius:50%;border:2px solid #9ca3af;display:inline-block;position:relative}
      .salary-radio input:checked + span{border-color:#2563eb}
      .salary-radio input:checked + span:after{content:"";position:absolute;inset:3px;background:#2563eb;border-radius:50%}
      .salary-checkboxes{display:flex;flex-direction:column;gap:10px;margin-top:10px}
      .salary-check{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#1f2937}
      .salary-check input{display:none}
      .salary-check span{width:16px;height:16px;border:1px solid #9ca3af;border-radius:3px;margin-top:2px;display:inline-block;position:relative}
      .salary-check input:checked + span{border-color:#2563eb;background:#2563eb}
      .salary-check input:checked + span:after{content:"";position:absolute;left:4px;top:2px;width:4px;height:8px;border:2px solid #fff;border-top:none;border-left:none;transform:rotate(45deg)}
      .salary-check-sub{font-size:11px;color:#6b7280}
      .salary-modal-actions{display:flex;justify-content:center;margin-top:12px}
      /* STATUTORY COMPONENTS */
      .statutory-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .statutory-title{font-size:16px;font-weight:700;color:#1a1a2e;margin-bottom:10px}
      .statutory-tabs{display:flex;gap:10px;margin-bottom:12px}
      .statutory-tab{border:1px solid #dbeafe;background:#fff;color:#2563eb;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer}
      .statutory-tab.active{background:#2563eb;color:#fff}
      .statutory-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:14px;display:flex;align-items:center;justify-content:space-between}
      .statutory-card-title{font-size:14px;font-weight:700;color:#1f2937}
      .statutory-card-row{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
      .statutory-card-row span{font-size:12px;color:#374151}
      .statutory-card-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-size:12px;color:#374151;margin-top:10px}
      .statutory-card-footer{display:flex;justify-content:flex-end;margin-top:10px}
      .statutory-btn{background:#2563eb;color:#fff;border:none;border-radius:6px;padding:6px 14px;font-size:12px;font-weight:600}
      .statutory-form{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:16px}
      .statutory-section-title{font-size:14px;font-weight:700;color:#1f2937;margin-bottom:12px}
      .statutory-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:12px}
      .statutory-select{border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;font-size:13px;background:#fff;display:flex;align-items:center;justify-content:space-between;cursor:pointer}
      .statutory-dropdown{border:1px solid #e5e7eb;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.08);padding:8px;background:#fff;margin-top:6px;max-height:180px;overflow:auto}
      .statutory-search{width:100%;border:1px solid #e5e7eb;border-radius:6px;padding:6px 8px;margin-bottom:6px}
      .statutory-option{padding:6px 8px;border-radius:4px;font-size:12px}
      .statutory-option:hover{background:#e9f2ff}
      .statutory-checks{display:flex;flex-direction:column;gap:8px;margin:10px 0}
      .statutory-check{display:flex;align-items:center;gap:8px;font-size:12px;color:#1f2937}
      .statutory-check input{display:none}
      .statutory-check span{width:14px;height:14px;border:1px solid #9ca3af;border-radius:3px;display:inline-block;position:relative}
      .statutory-check input:checked + span{border-color:#2563eb;background:#2563eb}
      .statutory-check input:checked + span:after{content:"";position:absolute;left:3px;top:1px;width:4px;height:8px;border:2px solid #fff;border-top:none;border-left:none;transform:rotate(45deg)}
      .statutory-note{font-size:11px;color:#6b7280;background:#f8fafc;border:1px solid #e5e7eb;border-radius:8px;padding:10px;margin-top:8px}
      .statutory-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:12px}
      .statutory-cancel{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:6px 12px;font-size:12px}
      .statutory-table{border:1px solid #e5e7eb;border-radius:8px;padding:10px;margin:10px 0}
      .statutory-table-title{font-size:12px;font-weight:600;color:#1f2937;margin-bottom:8px}
      .statutory-table-head{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px;color:#2563eb;margin-bottom:6px}
      .statutory-table-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
      .statutory-add-row{margin-top:8px;border:none;background:transparent;color:#2563eb;font-size:12px;font-weight:600}
      .statutory-radios{display:flex;flex-direction:column;gap:8px;margin:8px 0}
      .statutory-esic{background:#f8fafc;border:1px solid #e5e7eb;border-radius:8px;padding:10px;margin:10px 0}
      .statutory-esic-title{font-size:12px;font-weight:600;color:#1f2937;margin-bottom:6px}
      /* SALARY BREAKUP */
      .salary-breakup{font-family:'Syne',sans-serif;padding-bottom:32px}
      .salary-breakup-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .salary-breakup-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .salary-breakup-filters{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .salary-select{position:relative}
      .salary-select-btn{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;padding:8px 12px;font-size:12px;min-width:220px}
      .salary-select-panel{position:absolute;top:42px;left:0;width:220px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.08);padding:8px;z-index:10}
      .salary-select-search{display:flex;align-items:center;gap:6px;border:1px solid #e5e7eb;border-radius:8px;padding:6px 8px;margin-bottom:6px}
      .salary-select-search input{border:none;outline:none;font-size:12px;width:100%}
      .salary-select-option{padding:8px 10px;border-radius:6px;font-size:12px;color:#1f2937;cursor:pointer}
      .salary-select-option:hover{background:#e9f2ff}
      .salary-reset-btn{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:6px 12px;font-size:12px}
      .salary-breakup-create{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px}
      .salary-ctc-row{display:flex;align-items:center;gap:10px;margin:10px 0}
      .salary-ctc-label{font-size:12px;font-weight:600;color:#1f2937}
      .salary-ctc-input{display:flex;align-items:center;gap:6px;border:1px solid #e5e7eb;border-radius:6px;padding:6px 8px}
      .salary-ctc-input input{border:none;outline:none;width:80px}
      .salary-calc-btn{background:#2563eb;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-size:12px}
      .salary-breakup-table{margin-top:10px}
      .salary-breakup-head{display:grid;grid-template-columns:1.2fr 1.4fr 1fr 1fr;gap:10px;font-size:12px;color:#2563eb;margin-bottom:8px}
      .salary-breakup-row{display:grid;grid-template-columns:1.2fr 1.4fr 1fr 1fr;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #e5e7eb}
      .salary-breakup-name{font-weight:600}
      .salary-breakup-calc{display:flex;align-items:center;gap:8px}
      .salary-breakup-calc input{border:1px solid #e5e7eb;border-radius:6px;padding:6px 8px;width:120px}
      .salary-breakup-suffix{font-size:11px;color:#6b7280}
      .salary-breakup-money{display:flex;align-items:center;gap:6px;border:1px solid #e5e7eb;border-radius:6px;padding:6px 8px}
      .salary-breakup-money input{border:none;outline:none;width:90px}
      .salary-breakup-total{background:#f9fafb}
      .salary-breakup-note{font-size:10px;color:#6b7280;margin-top:2px}
      .salary-breakup-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}
      .salary-cancel-btn{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:6px 12px;font-size:12px}
      /* MONTHLY PAY */
      .monthly-pay{font-family:'Syne',sans-serif;padding-bottom:32px}
      .monthly-pay-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .monthly-pay-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .monthly-pay-year{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .monthly-pay-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
      .monthly-pay-illustration{display:flex;align-items:center;justify-content:center}
      .monthly-pay-empty{font-size:14px;font-weight:600;color:#1f2937}
      /* SALARY ON HOLD */
      .salary-hold{font-family:'Syne',sans-serif;padding-bottom:32px}
      .salary-hold-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .salary-hold-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .salary-hold-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .salary-hold-toolbar{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      /* SETTINGS */
      .settings-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .settings-header{display:flex;align-items:center;gap:10px;margin-bottom:12px}
      .settings-back{border:none;background:transparent;font-size:18px;color:#1f2937;cursor:pointer}
      .settings-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .settings-tabs{display:flex;gap:10px;margin-bottom:12px}
      .settings-tab{border:1px solid #dbeafe;background:#fff;color:#2563eb;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer}
      .settings-tab.active{background:#2563eb;color:#fff}
      .settings-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:16px}
      .settings-card-title{font-size:15px;font-weight:700;color:#1f2937;margin-bottom:10px}
      .settings-radio{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:13px;color:#1f2937}
      .settings-radio input{display:none}
      .settings-radio span{width:14px;height:14px;border-radius:50%;border:2px solid #9ca3af;display:inline-block;position:relative}
      .settings-radio input:checked + span{border-color:#2563eb}
      .settings-radio input:checked + span:after{content:"";position:absolute;inset:3px;background:#2563eb;border-radius:50%}
      .settings-note{font-size:11px;color:#ef4444;margin:8px 0}
      .settings-note span{font-weight:600}
      .settings-subtitle{font-size:14px;font-weight:700;color:#1f2937;margin:12px 0 6px}
      .settings-date input{border:1px solid #e5e7eb;border-radius:8px;padding:8px 12px;font-size:13px;background:#fff}
      .settings-actions{display:flex;gap:8px;margin-top:10px}
      .settings-cancel{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:6px 14px;font-size:12px}
      .settings-tally-row{display:grid;grid-template-columns:1.2fr 1fr auto;gap:12px;align-items:end}
      .settings-phone-input{display:flex;align-items:center;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;gap:8px}
      .settings-phone-input input{border:none;outline:none;width:100%}
      .settings-phone-input span{font-size:12px;color:#6b7280}
      .settings-key{margin-top:12px}
      .settings-key span{font-size:10px;color:#9ca3af;margin-left:6px}
      .settings-generate{border:none;background:#22c55e;color:#fff;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:600}
      /* ATTENDANCE REPORT */
      .attendance-report{font-family:'Syne',sans-serif;padding-bottom:32px}
      .attendance-report-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .attendance-report-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .attendance-report-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .attendance-report-btn{margin-left:auto;background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .attendance-report-modal{width:min(560px,92vw)}
      .attendance-report-modal .md-header{padding:16px 20px 0}
      .attendance-report-body{padding:0 20px 20px}
      .attendance-report-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .attendance-report-actions{display:flex;justify-content:center;margin-top:12px}
      /* ANNOUNCEMENTS */
      .announcements-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .announcements-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .announcements-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .announcements-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin:0 auto}
      .announcements-add{margin-left:auto;background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .announcements-modal{width:min(560px,92vw)}
      .announcements-modal .md-header{padding:16px 20px 0}
      .announcements-body{padding:0 20px 20px}
      .announcements-editor{border:1px solid #e5e7eb;border-radius:8px;overflow:hidden}
      .announcements-toolbar{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid #e5e7eb;background:#f9fafb}
      .announcements-toolbar button{border:none;background:transparent;font-weight:600;cursor:pointer}
      .announcements-textarea{width:100%;border:none;min-height:120px;padding:10px 12px;font-size:13px;resize:vertical}
      .announcements-attach{border:1px dashed #93c5fd;border-radius:8px;padding:10px;margin:10px 0}
      .announcements-attach-title{font-size:12px;color:#1f2937;margin-bottom:6px}
      .announcements-attach-btn{width:100%;border:1px dashed #60a5fa;background:#eff6ff;color:#60a5fa;border-radius:8px;padding:8px;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px}
      .announcements-attach-plus{width:18px;height:18px;border-radius:50%;background:#2563eb;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px}
      .announcements-actions{display:flex;justify-content:space-between;gap:8px;margin-top:12px}
      .announcements-preview{border:1px solid #2563eb;background:#fff;color:#2563eb;border-radius:6px;padding:8px 16px;font-size:12px;font-weight:600}
      /* ORGANIZATION SETUP */
      .org-setup{font-family:'Syne',sans-serif;padding-bottom:32px}
      .org-header{font-size:16px;font-weight:700;color:#1a1a2e;margin-bottom:10px}
      .org-tabs{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px 16px;margin-bottom:14px;overflow:auto;gap:12px}
      .org-tab{border:none;background:transparent;color:#6b7280;cursor:pointer;padding:6px 8px;border-bottom:2px solid transparent;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:110px}
      .org-tab-icon{color:#9ca3af}
      .org-tab-label{font-size:11px}
      .org-tab.active{color:#2563eb;font-weight:600;border-color:#fbbf24}
      .org-tab.active .org-tab-icon{color:#2563eb}
      .org-panel{position:relative;background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px}
      .org-add-btn{position:absolute;right:12px;top:12px;width:28px;height:28px;border:none;border-radius:50%;background:#2563eb;color:#fff;font-size:18px;cursor:pointer}
      .org-table-wrap{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .org-sub{font-size:10px;color:#9ca3af;margin-top:2px}
      .org-edit-btn{border:none;background:transparent;color:#2563eb;cursor:pointer}
      .org-leave-tag{display:inline-flex;align-items:center;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:600}
      .org-leave-casual{background:#e0f2fe;color:#0369a1}
      .org-leave-comp{background:#ede9fe;color:#6d28d9}
      .org-leave-earned{background:#dcfce7;color:#15803d}
      .org-leave-unpaid{background:#fef3c7;color:#b45309}
      .org-leave-maternity{background:#ffe4e6;color:#be123c}
      .org-leave-paternity{background:#e0e7ff;color:#4338ca}
      .org-leave-sabbatical{background:#f3f4f6;color:#4b5563}
      .org-leave-sick{background:#fee2e2;color:#b91c1c}
      .org-empty-card{position:relative;background:#fff;border:1px solid #e8eaed;border-radius:12px;min-height:260px;display:flex;align-items:center;justify-content:center}
      .org-empty-illustration{opacity:0.9}
      .org-modal{width:min(800px,92vw);background:#fff;color:#1f2937}
      .org-modal .md-header{padding:16px 20px 0}
      .org-modal-body{padding:0 20px 20px;display:flex;flex-direction:column;gap:10px}
      .org-modal-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:end}
      .org-modal-grid-branch{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end}
      .org-branch-address{grid-column:span 2}
      .org-modal-actions{display:flex;gap:8px;align-items:center}
      .org-cancel-btn{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:6px 12px;font-size:12px}
      .org-expense-modal{width:min(900px,92vw)}
      .org-branch-modal{width:min(1000px,92vw)}
      .org-icon-select{border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer}
      .org-icon-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;padding:10px;border:1px solid #e5e7eb;border-radius:10px;margin-top:6px}
      .org-icon-dot{width:32px;height:32px;border-radius:50%;background:#e5e7eb;display:inline-block}
      /* ROLES & PERMISSIONS */
      .roles-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .roles-title{font-size:16px;font-weight:700;color:#1a1a2e;margin-bottom:12px}
      .roles-grid{display:grid;grid-template-columns:260px 280px 1fr;gap:16px;align-items:start}
      .roles-card{background:#fff;border:1px solid #e8eaed;border-radius:12px;padding:12px}
      .roles-card-title{font-size:13px;font-weight:700;color:#1f2937;margin-bottom:8px}
      .roles-list{display:flex;flex-direction:column;gap:6px}
      .roles-item{text-align:left;border:1px solid transparent;background:#fff;border-radius:6px;padding:8px 10px;font-size:12px;color:#1f2937;cursor:pointer}
      .roles-item.active{background:#e9f2ff;border-color:#bfdbfe;color:#1d4ed8}
      .roles-user-search{display:flex;align-items:center;gap:8px;border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;color:#9ca3af}
      .roles-user-search input{border:none;outline:none;font-size:12px;width:100%}
      .roles-empty{padding:10px 4px;font-size:12px;color:#6b7280}
      .roles-permissions{display:flex;flex-direction:column;gap:12px}
      .roles-permission-card{background:#fff;border:1px solid #1d4ed8;border-radius:12px;overflow:hidden}
      .roles-permission-head{background:#1d6bd6;color:#fff;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600}
      .roles-permission-items{padding:8px 12px;display:flex;flex-direction:column;gap:8px}
      .roles-permission-item{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#1f2937}
      .roles-toggle{position:relative;display:inline-block;width:36px;height:20px}
      .roles-toggle input{display:none}
      .roles-toggle span{position:absolute;cursor:pointer;inset:0;background:#d1d5db;border-radius:999px;transition:0.2s}
      .roles-toggle span:before{content:"";position:absolute;height:16px;width:16px;left:2px;top:2px;background:#fff;border-radius:50%;transition:0.2s}
      .roles-toggle input:checked + span{background:#2563eb}
      .roles-toggle input:checked + span:before{transform:translateX(16px)}
      .roles-actions{display:flex;justify-content:center;gap:8px;margin-top:8px}
      .org-geo-modal{width:min(1100px,94vw);background:#fff;color:#1f2937}
      .org-geo-row{display:grid;grid-template-columns:1fr 2fr;gap:12px;align-items:end}
      .org-geo-address .leave-input{border-top-right-radius:0;border-bottom-right-radius:0}
      .org-geo-search{display:flex;align-items:center}
      .org-geo-btn{border:none;background:#2563eb;color:#fff;border-radius:8px;padding:8px 12px;margin-left:6px}
      .org-geo-map{border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;margin-top:10px;min-height:260px;position:relative;background:#f8fafc}
      .org-geo-map-labels{position:absolute;left:10px;top:10px;display:flex;gap:6px;z-index:1}
      .org-geo-chip{background:#fff;border:1px solid #e5e7eb;border-radius:6px;padding:4px 8px;font-size:12px}
      .org-geo-chip.active{background:#e9f2ff;color:#2563eb;border-color:#bfdbfe}
      .org-geo-map-iframe{width:100%;height:260px;border:none;display:block}
      /* LEAVE PLANS */
      .leave-plans{font-family:'Syne',sans-serif;padding-bottom:32px}
      .leave-plans-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .leave-plans-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .leave-plans-tabs{display:flex;align-items:center;gap:20px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:10px 14px;margin-bottom:14px}
      .leave-plans-tab{border:none;background:transparent;font-size:13px;color:#6b7280;padding:8px 10px;cursor:pointer;border-bottom:2px solid transparent}
      .leave-plans-tab.active{color:#2563eb;font-weight:600;border-color:#2563eb}
      /* MANAGE SHIFTS */
      .manage-shifts{font-family:'Syne',sans-serif;padding-bottom:32px}
      .manage-shifts-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .manage-shifts-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .manage-shifts-tabs{display:flex;align-items:center;gap:20px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:10px 14px;margin-bottom:14px}
      .manage-shifts-filters{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .shift-name{display:flex;align-items:center;gap:8px}
      .shift-avatar{width:22px;height:22px;border-radius:50%;background:#dbeafe;color:#2563eb;display:inline-flex;align-items:center;justify-content:center;font-weight:700}
      .shift-edit{border:none;background:transparent;color:#2563eb;font-size:16px;cursor:pointer}
      .leave-hint{margin-top:6px;font-size:11px;color:#9ca3af}
      .shift-color-row{display:flex;align-items:center;gap:10px}
      .shift-color-chip{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700}
      .shift-color-grid{display:flex;flex-wrap:wrap;gap:6px}
      .shift-color{width:20px;height:20px;border-radius:4px;border:1px solid #e5e7eb;cursor:pointer}
      .shift-color.active{outline:2px solid #2563eb}
      .shift-time{display:flex;align-items:center;gap:6px}
      .shift-time .leave-input{width:60px;text-align:center}
      .shift-meridian{border:1px solid #2563eb;background:#fff;color:#2563eb;border-radius:6px;padding:6px 10px}
      .shift-meridian.active{background:#2563eb;color:#fff}
      .shift-note{margin-top:12px;color:#6b7280;font-size:13px}
      .select-emp{display:flex;align-items:center;gap:8px;color:#2563eb}
      /* MONTHLY SHIFTS */
      .monthly-shifts{font-family:'Syne',sans-serif;padding-bottom:32px}
      .monthly-shifts-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .monthly-shifts-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .monthly-shifts-history{background:transparent;border:none;color:#5b84ff;font-size:12px;cursor:pointer}
      .monthly-shifts-filters{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px;margin-bottom:14px}
      .monthly-shifts-month{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin-left:auto}
      .monthly-shifts-day{min-width:36px}
      .monthly-shifts-dow{font-size:10px;color:#6b7280}
      .monthly-shifts-pill{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#f3f4f6;color:#6b7280;font-size:11px}
      /* WEEKLY OFF */
      .weekly-off{font-family:'Syne',sans-serif;padding-bottom:32px}
      .weekly-off-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .weekly-off-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .weekly-off-sub{font-size:11px;color:#9ca3af}
      .weekly-off-assign-header{display:flex;align-items:center;gap:12px;margin:6px 0 12px}
      .weekly-off-assign-header h2{font-size:14px;font-weight:700;margin:0}
      .weekly-off-assign-filters{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:10px 12px;margin-bottom:12px}
      .weekly-off-pill-tabs{margin-left:auto;display:flex;gap:8px}
      .weekly-off-pill{padding:8px 12px;border:1px solid #c7d7ff;background:#fff;border-radius:6px;color:#5b84ff;font-size:12px}
      .weekly-off-pill.active{background:#2563eb;color:#fff;border-color:#2563eb}
      .weeklyoff-modal .md-header{padding:12px 16px}
      .weeklyoff-body{padding:8px 16px 20px}
      .weeklyoff-grid{border:1px solid #c7d7ff;border-radius:8px;padding:8px;margin-top:12px}
      .weeklyoff-row{display:grid;grid-template-columns:120px repeat(6,1fr);align-items:center;padding:6px 0}
      .weeklyoff-head{font-size:12px;color:#6b7280;font-weight:600}
      .weeklyoff-check{width:16px;height:16px;border:1px solid #93c5fd;border-radius:3px;display:inline-block;margin:auto}
      .weeklyoff-cancel{border:1px solid #d1d5db;background:#fff;border-radius:6px;padding:8px 12px}
      /* PREBOARDING */
      .preboarding{font-family:'Syne',sans-serif;padding-bottom:32px}
      .preboarding-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .preboarding-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .preboarding-tabs{display:flex;align-items:center;gap:20px;margin-bottom:10px}
      .preboarding-steps{display:flex;align-items:center;gap:0;margin:8px 0 10px;justify-content:center}
      .preboarding-step{border:1px solid #dbeafe;background:#eef4ff;color:#3b82f6;padding:6px 16px;border-radius:16px;position:relative;margin-right:12px;font-size:12px;z-index:1}
      .preboarding-step.active{background:#2563eb;color:#fff}
      .preboarding-step:after{content:"";position:absolute;right:-12px;top:50%;transform:translateY(-50%);border-left:12px solid #eef4ff;border-top:12px solid transparent;border-bottom:12px solid transparent;pointer-events:none}
      .preboarding-step.active:after{border-left-color:#2563eb}
      .preboarding-actions{display:flex;justify-content:flex-end;margin-bottom:8px}
      .preboarding-search{display:flex;align-items:center;gap:8px;border:1px solid #e5e7eb;border-radius:18px;padding:6px 12px;background:#fff;min-width:220px}
      .preboarding-search input{border:none;outline:none;font-size:13px;width:100%}
      .preboarding-modal .md-header{padding:12px 16px;border-bottom:1px solid #e5e7eb}
      .preboarding-form{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:12px 16px 20px}
      /* EMPLOYEE ONBOARDING */
      .onboarding-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .onboarding-header{margin-bottom:12px}
      .onboarding-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0 0 6px}
      .onboarding-subtitle{font-size:11px;color:#2563eb;margin:0}
      .onboarding-toolbar{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid #e8eaed;border-radius:10px;padding:12px 16px;margin:12px 0}
      .onboarding-select{min-width:280px;border:1px solid #e5e7eb;border-radius:8px;padding:8px 12px;font-size:13px;background:#fff;color:#111827}
      .onboarding-actions{display:flex;align-items:center;gap:10px}
      .onboarding-filter-btn{display:flex;align-items:center;gap:6px;padding:8px 12px;border:1px solid #5b84ff;background:#fff;color:#5b84ff;border-radius:6px;font-size:13px}
      .onboarding-ghost-btn{padding:8px 14px;border:1px solid #d1d5db;background:#f3f4f6;color:#9ca3af;border-radius:8px;font-size:13px}
      .onboarding-primary-btn{padding:8px 14px;border:none;background:#2563eb;color:#fff;border-radius:8px;font-size:13px;font-weight:600}
      .onboarding-bulk-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .onboarding-back{background:transparent;border:none;color:#1f2937;font-size:14px;font-weight:600;cursor:pointer}
      .onboarding-template-btn{border:1px solid #dbeafe;background:#fff;color:#2563eb;border-radius:8px;padding:8px 12px;font-size:12px;font-weight:600}
      .onboarding-stepper{display:flex;align-items:center;gap:12px;margin:8px 0 18px}
      .onboarding-step{display:flex;flex-direction:column;align-items:center;gap:6px;color:#9ca3af;font-size:12px;font-weight:600}
      .onboarding-step-dot{width:16px;height:16px;border-radius:50%;border:2px solid #d1d5db;background:#fff}
      .onboarding-step.active{color:#2563eb}
      .onboarding-step.active .onboarding-step-dot{border-color:#2563eb;background:#2563eb}
      .onboarding-step-line{flex:1;height:2px;background:#dbeafe}
      .onboarding-upload-card{border:1px dashed #cbd5f5;border-radius:12px;background:#fff;padding:32px;display:flex;flex-direction:column;align-items:center;gap:12px}
      .onboarding-upload-icon{width:48px;height:48px;border-radius:10px;background:#e9f2ff;color:#2563eb;display:flex;align-items:center;justify-content:center}
      .onboarding-upload-text{font-size:13px;color:#6b7280}
      .onboarding-upload-btn{padding:8px 18px;border:none;background:#2563eb;color:#fff;border-radius:8px;font-size:13px;font-weight:600}
      /* PREBOARDING */
      .preboarding{font-family:'Syne',sans-serif;padding-bottom:32px}
      .preboarding-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .preboarding-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .preboarding-tabs{display:flex;align-items:center;gap:20px;margin-bottom:10px}
      .preboarding-steps{display:flex;align-items:center;gap:0;margin:8px 0 10px;justify-content:center}
      .preboarding-step{border:1px solid #dbeafe;background:#eef4ff;color:#3b82f6;padding:6px 16px;border-radius:16px;position:relative;margin-right:12px;font-size:12px;z-index:1}
      .preboarding-step.active{background:#2563eb;color:#fff}
      .preboarding-step:after{content:"";position:absolute;right:-12px;top:50%;transform:translateY(-50%);border-left:12px solid #eef4ff;border-top:12px solid transparent;border-bottom:12px solid transparent;pointer-events:none}
      .preboarding-step.active:after{border-left-color:#2563eb}
      .preboarding-actions{display:flex;justify-content:flex-end;margin-bottom:8px}
      .preboarding-search{display:flex;align-items:center;gap:8px;border:1px solid #e5e7eb;border-radius:18px;padding:6px 12px;background:#fff;min-width:220px}
      .preboarding-search input{border:none;outline:none;font-size:13px;width:100%}
      .preboarding-modal .md-header{padding:12px 16px;border-bottom:1px solid #e5e7eb}
      .preboarding-form{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:12px 16px 20px}
      .leave-send-btn{margin-left:auto;background:#2563eb;color:#fff;border:none;border-radius:8px;padding:10px 16px;font-size:13px;font-weight:600}
      /* HOLIDAY PAGE */
      .holiday-page{font-family:'Syne',sans-serif;padding-bottom:32px}
      .holiday-header{display:flex;align-items:center;gap:16px;margin-bottom:12px}
      .holiday-title{font-size:16px;font-weight:700;color:#1a1a2e;margin:0}
      .holiday-year-nav{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;color:#1a1a2e;margin-left:auto}
      .holiday-nav-btn{width:28px;height:28px;border:1px solid #e5e7eb;background:#fff;border-radius:8px;cursor:pointer}
      .holiday-add-btn{background:#2563eb;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600}
      .holiday-table-wrap{background:#fff;border:1px solid #e8eaed;border-radius:12px;overflow:hidden}
      .holiday-table{width:100%;border-collapse:collapse;font-size:12px}
      .holiday-table th{background:#e9f2ff;color:#1f2937;padding:10px;text-align:left;font-weight:600}
      .holiday-table td{padding:10px;border-top:1px solid #e5e7eb;color:#374151}
      .holiday-empty{padding:16px;text-align:center;color:#6b7280}
      /* TOPBAR ICONS & DROPDOWNS */
      .tb-icon-btn{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:none;background:#eff6ff;color:#3b82f6;border-radius:8px;cursor:pointer;margin-left:6px;transition:background 0.2s}
      .tb-hamburger{margin-left:0;margin-right:4px}
      .tb-icon-btn:hover{background:#dbeafe}
      .tb-profile-btn{background:#dbeafe}
      .tb-overlay{position:fixed;inset:0;background:transparent;z-index:90}
      .tb-notifications-panel{position:fixed;top:64px;right:20px;width:360px;max-width:calc(100vw - 40px);background:#fff;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,0.12);z-index:100;overflow:hidden;padding:20px}
      .tb-panel-title{font-size:16px;font-weight:700;color:#1a1a2e;margin-bottom:20px;font-family:'Syne',sans-serif}
      .tb-notifications-empty{display:flex;flex-direction:column;align-items:center;padding:32px 0;text-align:center}
      .tb-notif-illus{opacity:0.95}
      .tb-notif-empty-text{font-size:14px;color:#1a1a2e;margin-top:16px;font-weight:500}
      .tb-user-menu{position:fixed;top:64px;right:20px;width:300px;background:#fff;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,0.12);z-index:100;overflow:hidden;padding:16px}
      .tb-user-info{display:flex;align-items:center;gap:12px;padding:4px 0}
      .tb-user-avatar{width:44px;height:44px;border-radius:50%;background:#f3f4f6;display:flex;align-items:center;justify-content:center;color:#3b82f6;flex-shrink:0}
      .tb-user-name{font-size:15px;font-weight:700;color:#1a1a2e;font-family:'Syne',sans-serif}
      .tb-user-email{font-size:12px;color:#6b7280;margin-top:2px}
      .tb-user-divider{height:1px;background:#e5e7eb;margin:12px 0}
      .tb-user-item{width:100%;display:flex;align-items:center;gap:12px;padding:10px 12px;border:none;background:transparent;font-size:14px;color:#1a1a2e;cursor:pointer;font-family:'Syne',sans-serif;text-align:left;border-radius:8px;transition:background 0.15s}
      .tb-user-item:hover{background:#f9fafb}
      .tb-user-item svg{flex-shrink:0;color:#3b82f6}
    `}</style>
  );
}
