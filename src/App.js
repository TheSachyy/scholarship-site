<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MyEduScholar — Delhi Scholarship Portal</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* ═══════════════════════════════════════
   DESIGN TOKENS — DARK PROFESSIONAL
═══════════════════════════════════════ */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  /* Core backgrounds */
  --bg-base:    #0b0f18;
  --bg-raised:  #111827;
  --bg-surface: #1a2235;
  --bg-overlay: #1f2d44;
  --bg-hover:   #243350;

  /* Borders */
  --border-subtle:  rgba(255,255,255,0.06);
  --border-default: rgba(255,255,255,0.11);
  --border-strong:  rgba(255,255,255,0.18);

  /* Brand accents */
  --accent-blue:   #3b82f6;
  --accent-blue2:  #60a5fa;
  --accent-gold:   #f59e0b;
  --accent-gold2:  #fbbf24;
  --accent-green:  #10b981;
  --accent-red:    #ef4444;
  --accent-orange: #f97316;
  --accent-teal:   #14b8a6;

  /* Typography */
  --text-primary:   #e2e8f2;
  --text-secondary: #7c93b0;
  --text-muted:      #3d5068;
  --text-accent:    #93bbf5;

  /* Sizing */
  --radius-sm:  8px;
  --radius-md:  12px;
  --radius-lg:  16px;
  --radius-xl:  22px;
  --sidebar-w:  262px;

  /* Shadows */
  --shadow-sm:  0 2px 8px rgba(0,0,0,0.35);
  --shadow-md:  0 4px 20px rgba(0,0,0,0.5);
  --shadow-lg:  0 8px 40px rgba(0,0,0,0.65);
  --glow-blue:  0 0 24px rgba(59,130,246,0.18);
}

html { scroll-behavior: smooth; }
body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: var(--bg-base);
  color: var(--text-primary);
  min-height: 100vh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Scrollbar */
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: var(--bg-raised); }
::-webkit-scrollbar-thumb { background: var(--bg-overlay); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--accent-blue); }

/* ═══════════════════════════════════════
   SUBTLE BACKGROUND TEXTURE
═══════════════════════════════════════ */
body::before {
  content: '';
  position: fixed; inset: 0; pointer-events: none; z-index: 0;
  background:
    radial-gradient(ellipse 60% 50% at 80% -10%, rgba(59,130,246,0.07) 0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at -10% 80%, rgba(245,158,11,0.05) 0%, transparent 60%);
}

/* ═══════════════════════════════════════
   LOGIN SCREEN
═══════════════════════════════════════ */
#screen-login {
  position: fixed; inset: 0; z-index: 900;
  display: flex; flex-direction: column;
  background: var(--bg-base);
  overflow-y: auto;
}

/* Ticker bar at top */
.ticker-bar {
  background: linear-gradient(90deg, var(--accent-blue) 0%, var(--accent-gold) 100%);
  padding: 9px 0; overflow: hidden;
  font-size: 12px; font-weight: 700;
  color: #fff; white-space: nowrap; flex-shrink: 0;
}
.ticker-track {
  display: inline-flex; gap: 0;
  animation: ticker-scroll 28s linear infinite;
}
.ticker-track span { padding: 0 40px; }
@keyframes ticker-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* Login layout */
.login-body {
  flex: 1; display: flex; align-items: flex-start;
  justify-content: center; padding: 32px 20px 48px;
  position: relative; z-index: 1; min-height: min-content;
}

.login-card {
  background: var(--bg-raised);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: 40px 38px;
  width: 420px; max-width: 96vw;
  box-shadow: var(--shadow-lg), var(--glow-blue);
  animation: card-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
  margin: auto 0;
}
@keyframes card-rise {
  from { transform: translateY(24px); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}

/* Brand mark */
.brand {
  display: flex; align-items: center;
  gap: 14px; margin-bottom: 28px;
}
.brand-icon {
  width: 50px; height: 50px;
  background: linear-gradient(135deg, var(--accent-blue), var(--accent-gold));
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 24px;
  box-shadow: 0 4px 16px rgba(59,130,246,0.35);
  flex-shrink: 0;
}
.brand-text h1 {
  font-size: 21px; font-weight: 900;
  letter-spacing: -0.4px; color: var(--text-primary);
}
.brand-text p {
  font-size: 11px; color: var(--text-secondary);
  font-weight: 500; margin-top: 2px;
}

/* Auth tabs */
.auth-tabs {
  display: flex; gap: 4px;
  background: var(--bg-base); border-radius: 10px;
  padding: 4px; margin-bottom: 24px;
}
.auth-tab {
  flex: 1; padding: 9px; border-radius: 7px;
  border: none; background: transparent;
  color: var(--text-secondary);
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px; font-weight: 700;
  cursor: pointer; transition: all 0.18s;
}
.auth-tab.active {
  background: var(--accent-blue); color: #fff;
  box-shadow: 0 2px 10px rgba(59,130,246,0.4);
}

/* Form fields */
.field { margin-bottom: 14px; }
.field label {
  display: block; font-size: 11px; font-weight: 700;
  color: var(--text-secondary); margin-bottom: 6px;
  text-transform: uppercase; letter-spacing: 0.6px;
}
.field input, .field select {
  width: 100%; padding: 11px 14px;
  background: var(--bg-base);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 14px; outline: none;
  transition: border-color 0.18s, box-shadow 0.18s;
  -webkit-appearance: none;
}
.field input:focus, .field select:focus {
  border-color: var(--accent-blue);
  box-shadow: 0 0 0 3px rgba(59,130,246,0.12);
}
.field input::placeholder { color: var(--text-muted); }
.field select option { background: var(--bg-raised); }

/* Submit button */
.btn-submit {
  width: 100%; padding: 13px;
  background: linear-gradient(135deg, var(--accent-blue), #2563eb);
  border: none; border-radius: var(--radius-md);
  color: #fff; font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 14px; font-weight: 800; cursor: pointer;
  transition: transform 0.14s, box-shadow 0.14s;
  margin-top: 4px; letter-spacing: 0.2px;
}
.btn-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 22px rgba(59,130,246,0.45);
}
.btn-submit:active { transform: translateY(0); }

.login-hint {
  text-align: center; margin-top: 12px;
  font-size: 11px; color: var(--text-muted);
}
.login-hint b { color: var(--text-secondary); }
</style>
</head>
<body>

  <div id="screen-login">
    <div class="ticker-bar">
      <div class="ticker-track">
        <span>⚠️ Last Date Extended for Post-Matric Scholarship Scheme till next month!</span>
        <span>💥 Live Tracking Feature Enabled for 2026-27 Applications!</span>
        <span>⚠️ Last Date Extended for Post-Matric Scholarship Scheme till next month!</span>
      </div>
    </div>

    <div class="login-body">
      <div class="login-card">
        <div class="brand">
          <div class="brand-icon">🎓</div>
          <div class="brand-text">
            <h1>MyEduScholar</h1>
            <p>Delhi Scholarship Intelligence Portal</p>
          </div>
        </div>
        
        <div class="auth-tabs">
          <button class="auth-tab active">Student Login</button>
          <button class="auth-tab">Parent Mode</button>
        </div>

        <div class="field">
          <label>Academic Year</label>
          <select id="login-year">
            <option>2026 - 2027 (Current)</option>
            <option>2025 - 2026</option>
          </select>
        </div>

        <div class="field">
          <label>Registration ID / Aadhaar</label>
          <input type="text" id="login-id" placeholder="e.g. DL-2026-8947" autocomplete="off">
        </div>

        <div class="field">
          <label>Secret Password</label>
          <input type="password" id="login-pass" placeholder="••••••••">
        </div>

        <button class="btn-submit" id="btn-login-submit">Authenticate Portal</button>
        <div class="login-hint">Demo Access: Use any details to <b>Authenticate</b></div>
      </div>
    </div>
  </div>

</body>
</html>