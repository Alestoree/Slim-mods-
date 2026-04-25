import { useState, useEffect, useRef } from "react";

// ============================================================
// CLAUDE AI BACKEND
// ============================================================
async function callClaude(messages, systemPrompt = "") {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages,
    }),
  });
  const data = await response.json();
  return data.content?.[0]?.text || "";
}

// ============================================================
// GAMES DATA (Play Store games)
// ============================================================
const GAMES = [
  { id: 1, name: "Subway Surfers", version: "v3.61.1", category: "APK MOD", tags: ["Tienda", "Recursos", "Dinero"], img: "https://play-lh.googleusercontent.com/EVKpLwJu8mM_7J1Xmxs5xIUx1gRpRDjFP4IZaEb0gNqiNmjXfnm3ICW5HJTzuFz5A", rating: 4.9, featured: true },
  { id: 2, name: "Clash of Clans", version: "v16.0.0", category: "APK MOD", tags: ["Gemas", "Tropas", "Modo Dios"], img: "https://play-lh.googleusercontent.com/B0GEp4eGBMbfJGHzVdnF3J4xIKrVJKcKZBpKIiJFrVr1ZdSqxjHdvRbO4aRiGXUL-A", rating: 4.8 },
  { id: 3, name: "PUBG Mobile", version: "v3.2.0", category: "APK MOD", tags: ["Aimbot", "Recursos"], img: "https://play-lh.googleusercontent.com/JRd05pyBH41qjgsR_iDn8Hu6VFkWixfgVWaT3z_q6NB3LKUjf4E5B4Q7W9oaMPpEPw", rating: 4.7 },
  { id: 4, name: "Free Fire", version: "v1.105.1", category: "APK MOD", tags: ["Diamantes", "Skins"], img: "https://play-lh.googleusercontent.com/wwU6RHGkNk1tBEcwTZ9V5cFgVTkYU4wXOHJt2OFjj4DkJIjqHvOYS6o8kTAWnQNl9g", rating: 4.6 },
  { id: 5, name: "Hungry Shark Evolution", version: "v7.7.1", category: "APK MOD", tags: ["Tienda", "Recursos"], img: "https://play-lh.googleusercontent.com/eoL3Wv0CxvPkHkdflhCLHjzsMFi6A0U9Zz4JE8VGl01j7c3-FMtYUw58FgEX3xbxvQ", rating: 4.5 },
  { id: 6, name: "Among Us", version: "v2024.11.26", category: "APK MOD", tags: ["Todo desbloqueado"], img: "https://play-lh.googleusercontent.com/9JW_BSXQ3ZXGjCJW3jt0C5E7l5E9HJl9w5i3eFjUqkxX-qj_O0HBNYUa2tNnE7WNw", rating: 4.4 },
  { id: 7, name: "Minecraft", version: "v1.21.50", category: "APK MOD", tags: ["Modo Dios", "Recursos"], img: "https://play-lh.googleusercontent.com/VSwHMHHqJEMeWnNjZWEJF2ISGMKqMJGDLTNHHOdpP4eJoB-V0OVN3YVhGV2G9XiJ7w", rating: 4.9 },
  { id: 8, name: "Roblox", version: "v2.627.762", category: "APK MOD", tags: ["Robux", "Todo"], img: "https://play-lh.googleusercontent.com/WRRZCFVOtdJ0x0igZ3bPQ8f2QQeVn5_EJuKkRjfHc3Kd0yJH3WmTZCcnmJZFR9qJMg", rating: 4.5 },
  { id: 9, name: "Brawl Stars", version: "v58.269", category: "APK MOD", tags: ["Gemas", "Skins"], img: "https://play-lh.googleusercontent.com/vFRCQ_kkEk8HEOjklJKyv_pRB_jF-xXkxzG8A5qfJzJKOY1MU3xLqCNKxFJjVGa9bEo", rating: 4.7 },
  { id: 10, name: "Candy Crush Saga", version: "v1.274.0.3", category: "APK MOD", tags: ["Vidas", "Boosters"], img: "https://play-lh.googleusercontent.com/HF5nQ_oTFXD1X6lTLjrm3BbKG3JO6aB7sP0IlFqMN6AJF-qzWfzIqf2iXJaqEQ8Hg", rating: 4.4 },
  { id: 11, name: "Shadow Fight 3", version: "v1.35.0", category: "APK MOD", tags: ["Monedas", "Modo Dios"], img: "https://play-lh.googleusercontent.com/kJkEhP4FGlXM9VhJqGCPnvfYLbN2vLQ0aNMxDiHnGTRzGhDIvU8Xv5lO8PxqGmTN-w", rating: 4.6 },
  { id: 12, name: "Mobile Legends", version: "v1.8.56", category: "APK MOD", tags: ["Diamantes", "Skins"], img: "https://play-lh.googleusercontent.com/0ZLfT8jnUg5eeijpIDhSFi_wP9M7L5h9C7Kq3Aai-sYjREp2OGi_gijPu1e3oECWqw", rating: 4.5 },
  { id: 13, name: "Genshin Impact", version: "v5.3.0", category: "APK MOD", tags: ["Primogemas", "Recursos"], img: "https://play-lh.googleusercontent.com/1_GQH-8XDYI3t3sUb8hF7e9R8EuNzKNpQVYKLIjjr8IbFI85Rz2P0e0N4JRGDsMuA", rating: 4.8 },
  { id: 14, name: "Plants vs Zombies", version: "v3.6.1", category: "APK MOD", tags: ["Monedas", "Todo"], img: "https://play-lh.googleusercontent.com/jFplR6xh3FMiPCBdYk4nXWnqgVnO1Z_sYv0wkP3GQVimDVWVqEL_y7xqKPbKQCVT5w", rating: 4.3 },
  { id: 15, name: "Asphalt 9", version: "v4.4.2", category: "APK MOD", tags: ["Tokens", "Autos"], img: "https://play-lh.googleusercontent.com/GJGzh1NNT-7YJzHMBWlY1Yxkj1s2s2Y6MsDCUxg-X-jGJp6cHXmB_yT4QEBZvPWGxw", rating: 4.6 },
  { id: 16, name: "Hill Climb Racing 2", version: "v1.62.0", category: "APK MOD", tags: ["Monedas", "Gemas"], img: "https://play-lh.googleusercontent.com/bJ3h4d_rF1G9OL8Bx5cH4zRg8Y-jRbhRiKGf-OvpxGJG5E7q0IqfJB-sZCbAXi6_1A", rating: 4.5 },
  { id: 17, name: "Stumble Guys", version: "v0.67.2", category: "APK MOD", tags: ["Gemas", "Skins"], img: "https://play-lh.googleusercontent.com/NKzJp-WHVmcOPbIfHb8HAmRRqYF1WH6Cov1TzuOyM5cFuaIkOSMFTAv4sN6CY_4i5w", rating: 4.4 },
  { id: 18, name: "Geometry Dash", version: "v2.2.141", category: "APK MOD", tags: ["Todo desbloqueado"], img: "https://play-lh.googleusercontent.com/g3OB2vQhMT-8OE1Rd_LnMM3JGrIqXZF7GBuZ_sDyMJe_YvK5iF-HkmSXHqJ85JNNIQ", rating: 4.7 },
  { id: 19, name: "Angry Birds 2", version: "v3.21.3", category: "APK MOD", tags: ["Plumas negras", "Todo"], img: "https://play-lh.googleusercontent.com/9L3-_o1rIuFdHPfJiUVoSjTBTHBFN5LMUQE1gsCCQbHkdV7VzQb5pu7sKgHi3X5rkg", rating: 4.4 },
  { id: 20, name: "FIFA Mobile", version: "v21.1.01", category: "APK MOD", tags: ["FIFA Coins", "Todo"], img: "https://play-lh.googleusercontent.com/Q2g0gG9o9nk1h_jVYv2mVnFVfkq8VxHH-x3EInRs3Y0AKd-UBXf5M2qJCqx1Bfd6oA", rating: 4.5 },
];

const FEATURED_GAMES = GAMES.filter(g => g.featured || g.rating >= 4.7).slice(0, 9);

// ============================================================
// CHAT MESSAGES STORAGE (simulated global)
// ============================================================
const INITIAL_MESSAGES = [
  { id: 1, user: "Carlos_mx", avatar: "🎮", text: "Buen sitio! ya bajé Minecraft mod", time: "10:32" },
  { id: 2, user: "ProGamer99", avatar: "🔥", text: "Alguien sabe como activar la key?", time: "10:35" },
  { id: 3, user: "AleModsFan", avatar: "⚡", text: "Solo ve a key gratis y sigue los pasos", time: "10:36" },
  { id: 4, user: "GameMaster", avatar: "👑", text: "Subway Surfers mod funciona perfecto", time: "10:41" },
  { id: 5, user: "NovicePlayer", avatar: "🎯", text: "Como funciona el VIP?", time: "10:45" },
];

// ============================================================
// STYLES
// ============================================================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #070a14;
    --surface: #0d1225;
    --surface2: #111827;
    --border: #1e2d4a;
    --accent: #00d4ff;
    --accent2: #7c3aed;
    --accent3: #f59e0b;
    --green: #10b981;
    --red: #ef4444;
    --text: #e2e8f0;
    --muted: #64748b;
    --glow: 0 0 20px rgba(0,212,255,0.3);
  }

  body { background: var(--bg); color: var(--text); font-family: 'Rajdhani', sans-serif; overflow-x: hidden; }

  .ale-app { min-height: 100vh; background: var(--bg); }

  /* HEADER */
  .header {
    position: sticky; top: 0; z-index: 100;
    background: rgba(7,10,20,0.95); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    padding: 12px 20px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .logo { display: flex; align-items: center; gap: 10px; }
  .logo-icon {
    width: 40px; height: 40px; border-radius: 10px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; box-shadow: var(--glow);
  }
  .logo-text { font-family: 'Orbitron', monospace; font-size: 18px; font-weight: 900; color: var(--accent); letter-spacing: 1px; }
  .logo-sub { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 3px; }

  .header-actions { display: flex; align-items: center; gap: 10px; }
  .btn { padding: 8px 16px; border-radius: 8px; border: none; cursor: pointer; font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; transition: all 0.2s; }
  .btn-outline { background: transparent; border: 1px solid var(--accent); color: var(--accent); }
  .btn-outline:hover { background: var(--accent); color: var(--bg); box-shadow: var(--glow); }
  .btn-primary { background: linear-gradient(135deg, var(--accent), #0098cc); color: var(--bg); }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: var(--glow); }
  .btn-vip { background: linear-gradient(135deg, var(--accent2), #c026d3); color: white; }
  .btn-vip:hover { transform: translateY(-1px); box-shadow: 0 0 20px rgba(124,58,237,0.5); }
  .btn-green { background: var(--green); color: white; }
  .btn-danger { background: var(--red); color: white; }

  /* NAV */
  .nav { display: flex; gap: 4px; padding: 0 20px; border-bottom: 1px solid var(--border); overflow-x: auto; }
  .nav-item { padding: 12px 16px; cursor: pointer; font-size: 13px; font-weight: 600; color: var(--muted); border-bottom: 2px solid transparent; transition: all 0.2s; white-space: nowrap; text-transform: uppercase; letter-spacing: 1px; }
  .nav-item.active { color: var(--accent); border-bottom-color: var(--accent); }
  .nav-item:hover { color: var(--text); }

  /* POPUP OVERLAY */
  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); z-index: 999; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .popup {
    background: linear-gradient(135deg, #0d1225, #111827);
    border: 1px solid var(--accent2);
    border-radius: 20px;
    padding: 32px 24px;
    max-width: 420px; width: 100%;
    position: relative;
    box-shadow: 0 0 60px rgba(124,58,237,0.3);
    animation: popIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes popIn { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .popup-close { position: absolute; top: 16px; right: 16px; background: var(--surface2); border: none; color: var(--text); width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; }
  .popup-title { font-family: 'Orbitron', monospace; font-size: 22px; font-weight: 900; text-align: center; margin-bottom: 4px; background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .popup-sub { text-align: center; color: var(--muted); font-size: 13px; margin-bottom: 16px; }
  .popup-highlight { background: linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1)); border: 1px solid rgba(0,212,255,0.3); border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 16px; }
  .popup-highlight span { color: var(--accent3); font-family: 'Orbitron', monospace; font-weight: 700; font-size: 16px; }
  .popup-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-bottom: 16px; }
  .popup-stat { background: var(--surface2); border-radius: 10px; padding: 10px; text-align: center; }
  .popup-stat .num { font-family: 'Orbitron', monospace; font-size: 18px; font-weight: 700; color: var(--accent); }
  .popup-stat .label { font-size: 11px; color: var(--muted); }
  .popup-games { display: flex; gap: 8px; overflow-x: auto; margin-bottom: 16px; padding-bottom: 4px; }
  .popup-game-icon { width: 48px; height: 48px; border-radius: 12px; object-fit: cover; flex-shrink: 0; border: 2px solid var(--border); }
  .popup-features { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px; }
  .popup-feature { display: flex; align-items: center; gap: 8px; font-size: 13px; margin-bottom: 6px; }
  .popup-feature:last-child { margin-bottom: 0; }
  .check { color: var(--green); font-size: 16px; }
  .popup-btns { display: flex; flex-direction: column; gap: 10px; }
  .btn-full { width: 100%; padding: 14px; font-size: 15px; }

  /* MAIN CONTENT */
  .main { padding: 20px; }

  /* HERO SLIDER */
  .hero-slider { position: relative; height: 200px; border-radius: 16px; overflow: hidden; margin-bottom: 24px; }
  .hero-slide { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: 20px; background-size: cover; background-position: center; transition: opacity 0.5s; }
  .hero-slide::before { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.9), transparent); }
  .hero-badge { position: absolute; top: 16px; left: 16px; background: var(--accent); color: var(--bg); font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; letter-spacing: 1px; }
  .hero-rating { position: absolute; top: 16px; right: 16px; background: rgba(0,0,0,0.7); color: var(--accent3); font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px; }
  .hero-name { position: relative; font-family: 'Orbitron', monospace; font-size: 22px; font-weight: 700; margin-bottom: 4px; text-shadow: 0 2px 10px rgba(0,0,0,0.8); }
  .hero-desc { position: relative; font-size: 12px; color: rgba(255,255,255,0.7); margin-bottom: 10px; }
  .hero-btn { position: relative; display: inline-block; background: var(--accent); color: var(--bg); padding: 8px 20px; border-radius: 8px; font-size: 13px; font-weight: 700; cursor: pointer; border: none; font-family: 'Rajdhani', sans-serif; letter-spacing: 1px; }
  .hero-dots { position: absolute; bottom: 12px; right: 20px; display: flex; gap: 6px; }
  .hero-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.3); cursor: pointer; transition: all 0.2s; }
  .hero-dot.active { background: var(--accent); width: 18px; border-radius: 3px; }

  /* SECTION */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .section-title { font-family: 'Orbitron', monospace; font-size: 16px; font-weight: 700; color: var(--text); }
  .section-count { background: var(--accent2); color: white; font-size: 11px; padding: 2px 8px; border-radius: 20px; font-weight: 700; }

  /* CATEGORIES */
  .categories { display: flex; gap: 8px; overflow-x: auto; margin-bottom: 24px; padding-bottom: 4px; }
  .cat { padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; border: 1px solid var(--border); color: var(--muted); transition: all 0.2s; white-space: nowrap; letter-spacing: 1px; }
  .cat.active { background: var(--accent); color: var(--bg); border-color: var(--accent); }
  .cat:hover { border-color: var(--accent); color: var(--accent); }

  /* GAMES GRID */
  .games-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
  .game-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; cursor: pointer; transition: all 0.2s; }
  .game-card:hover { border-color: var(--accent); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,212,255,0.15); }
  .game-img { width: 100%; aspect-ratio: 1; object-fit: cover; }
  .game-img-placeholder { width: 100%; aspect-ratio: 1; background: linear-gradient(135deg, var(--surface2), var(--border)); display: flex; align-items: center; justify-content: center; font-size: 30px; }
  .game-info { padding: 10px 8px; }
  .game-name { font-size: 12px; font-weight: 700; margin-bottom: 4px; line-height: 1.3; }
  .game-version { font-size: 10px; color: var(--accent); font-family: 'Orbitron', monospace; margin-bottom: 6px; }
  .game-badge { display: inline-block; background: linear-gradient(135deg, var(--accent), #0098cc); color: var(--bg); font-size: 9px; font-weight: 700; padding: 3px 8px; border-radius: 20px; letter-spacing: 1px; margin-bottom: 6px; }
  .game-tags { display: flex; flex-direction: column; gap: 2px; }
  .game-tag { font-size: 10px; color: var(--green); }

  /* ONLINE PLAYERS */
  .online-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px; margin-bottom: 24px; }
  .online-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .online-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--green); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.3)} }
  .online-count { font-family: 'Orbitron', monospace; font-size: 22px; font-weight: 700; color: var(--green); }
  .online-sub { font-size: 11px; color: var(--muted); }
  .online-game { display: flex; align-items: center; gap: 10px; background: rgba(16,185,129,0.05); border: 1px solid rgba(16,185,129,0.15); border-radius: 10px; padding: 10px 12px; margin-bottom: 8px; }
  .online-game img { width: 36px; height: 36px; border-radius: 8px; object-fit: cover; }
  .online-game-name { font-size: 13px; font-weight: 600; }
  .online-game-count { font-size: 11px; color: var(--muted); }

  /* FREE SHOP */
  .free-shop-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; margin-bottom: 24px; }
  .free-shop-header { background: linear-gradient(135deg, var(--accent2), #c026d3); padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; }
  .free-shop-title { font-family: 'Orbitron', monospace; font-size: 14px; font-weight: 700; }
  .free-badge { background: var(--green); color: white; font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: 20px; letter-spacing: 1px; }
  .free-game { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--border); }
  .free-game:last-child { border-bottom: none; }
  .free-game img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; }
  .free-game-name { font-size: 14px; font-weight: 600; }
  .free-game-sub { font-size: 11px; color: var(--muted); }

  /* KEY GRATIS PAGE */
  .page { padding: 20px; }
  .page-header { text-align: center; margin-bottom: 24px; }
  .page-title { font-family: 'Orbitron', monospace; font-size: 24px; font-weight: 900; background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
  .page-sub { color: var(--muted); font-size: 14px; }

  .step-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 16px; }
  .step-label { color: var(--accent); font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }
  .step-title { font-size: 15px; font-weight: 600; margin-bottom: 8px; }
  .step-desc { font-size: 13px; color: var(--muted); line-height: 1.6; margin-bottom: 16px; }
  .step-num { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; background: var(--accent); color: var(--bg); border-radius: 8px; font-weight: 700; font-size: 14px; margin-right: 10px; flex-shrink: 0; }

  /* KEY DISPLAY */
  .key-box { background: linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1)); border: 2px solid var(--accent); border-radius: 14px; padding: 20px; text-align: center; margin-bottom: 20px; }
  .key-text { font-family: 'Orbitron', monospace; font-size: 18px; font-weight: 700; color: var(--accent); letter-spacing: 4px; margin-bottom: 10px; word-break: break-all; }
  .key-timer { font-size: 13px; color: var(--accent3); }

  /* AD PAGE */
  .ad-page { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; }
  .ad-box { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 32px 24px; max-width: 400px; width: 100%; text-align: center; }
  .ad-title { font-family: 'Orbitron', monospace; font-size: 20px; font-weight: 700; margin-bottom: 8px; }
  .ad-sub { color: var(--muted); font-size: 13px; margin-bottom: 24px; }
  .ad-content { background: linear-gradient(135deg, var(--accent2), #c026d3); border-radius: 14px; padding: 40px 20px; margin-bottom: 24px; position: relative; overflow: hidden; }
  .ad-sponsor { font-size: 12px; color: rgba(255,255,255,0.7); margin-bottom: 8px; }
  .ad-game-name { font-size: 22px; font-weight: 700; margin-bottom: 4px; }
  .ad-desc { font-size: 13px; color: rgba(255,255,255,0.8); }
  .ad-progress-bar { width: 100%; height: 6px; background: var(--border); border-radius: 3px; margin-bottom: 12px; overflow: hidden; }
  .ad-progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); border-radius: 3px; transition: width 0.1s; }
  .ad-countdown { font-family: 'Orbitron', monospace; font-size: 28px; font-weight: 700; color: var(--accent); margin-bottom: 6px; }
  .ad-wait { font-size: 13px; color: var(--muted); }

  /* VIP / PRICING */
  .pricing-grid { display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px; }
  .price-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 24px; position: relative; overflow: hidden; }
  .price-card.popular { border-color: var(--accent2); box-shadow: 0 0 30px rgba(124,58,237,0.2); }
  .popular-badge { position: absolute; top: 0; left: 50%; transform: translateX(-50%); background: var(--accent2); color: white; font-size: 11px; font-weight: 700; padding: 4px 16px; border-radius: 0 0 10px 10px; letter-spacing: 1px; }
  .price-plan { font-size: 18px; font-weight: 700; margin-bottom: 4px; }
  .price-desc { font-size: 12px; color: var(--muted); margin-bottom: 12px; }
  .price-amount { font-family: 'Orbitron', monospace; font-size: 32px; font-weight: 700; color: var(--accent); }
  .price-period { font-size: 14px; color: var(--muted); }
  .price-features { margin: 16px 0; }
  .price-feature { display: flex; align-items: center; gap: 8px; font-size: 13px; margin-bottom: 8px; }

  /* LICENSE INPUT */
  .license-box { background: linear-gradient(135deg, rgba(124,58,237,0.1), rgba(192,38,211,0.1)); border: 1px solid var(--accent2); border-radius: 16px; padding: 24px; margin-bottom: 24px; }
  .license-title { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
  .license-sub { font-size: 13px; color: var(--muted); margin-bottom: 16px; }
  .license-input { width: 100%; background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 14px; color: var(--text); font-family: 'Orbitron', monospace; font-size: 14px; outline: none; letter-spacing: 2px; margin-bottom: 12px; }
  .license-input:focus { border-color: var(--accent2); }
  .license-input::placeholder { color: var(--muted); letter-spacing: 2px; }

  /* LOGIN */
  .login-box { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 32px 24px; max-width: 400px; width: 100%; margin: 40px auto; }
  .login-title { font-family: 'Orbitron', monospace; font-size: 22px; font-weight: 700; text-align: center; margin-bottom: 4px; color: var(--accent); }
  .login-sub { text-align: center; color: var(--muted); font-size: 13px; margin-bottom: 24px; }
  .input-group { margin-bottom: 16px; }
  .input-label { font-size: 13px; font-weight: 600; color: var(--muted); margin-bottom: 6px; display: block; text-transform: uppercase; letter-spacing: 1px; }
  .input-field { width: 100%; background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; color: var(--text); font-family: 'Rajdhani', sans-serif; font-size: 14px; outline: none; }
  .input-field:focus { border-color: var(--accent); }
  .divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
  .divider-line { flex: 1; height: 1px; background: var(--border); }
  .divider-text { font-size: 12px; color: var(--muted); }
  .social-btn { width: 100%; padding: 12px; border-radius: 10px; border: 1px solid var(--border); cursor: pointer; font-family: 'Rajdhani', sans-serif; font-size: 14px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 10px; transition: all 0.2s; }
  .social-btn.google { background: white; color: #333; }
  .social-btn.google:hover { box-shadow: 0 4px 12px rgba(255,255,255,0.2); }

  /* CHAT */
  .chat-container { display: flex; flex-direction: column; height: calc(100vh - 160px); }
  .chat-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
  .chat-msg { display: flex; gap: 10px; animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .chat-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
  .chat-bubble { background: var(--surface); border: 1px solid var(--border); border-radius: 14px 14px 14px 4px; padding: 10px 14px; max-width: 85%; }
  .chat-bubble.own { background: linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.15)); border-color: rgba(0,212,255,0.3); border-radius: 14px 14px 4px 14px; }
  .chat-username { font-size: 11px; color: var(--accent); font-weight: 700; margin-bottom: 4px; }
  .chat-text { font-size: 13px; line-height: 1.5; }
  .chat-time { font-size: 10px; color: var(--muted); margin-top: 4px; }
  .chat-input-area { padding: 12px 16px; border-top: 1px solid var(--border); display: flex; gap: 10px; }
  .chat-input { flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: 24px; padding: 10px 16px; color: var(--text); font-family: 'Rajdhani', sans-serif; font-size: 14px; outline: none; }
  .chat-input:focus { border-color: var(--accent); }
  .chat-send { background: var(--accent); border: none; border-radius: 50%; width: 40px; height: 40px; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--bg); font-size: 18px; transition: all 0.2s; }
  .chat-send:hover { box-shadow: var(--glow); transform: scale(1.1); }
  .chat-typing { font-size: 12px; color: var(--muted); padding: 0 16px 8px; }

  /* GAME DETAIL */
  .game-detail { padding: 20px; }
  .game-detail-img { width: 80px; height: 80px; border-radius: 18px; object-fit: cover; border: 2px solid var(--border); }
  .game-detail-header { display: flex; gap: 16px; align-items: center; margin-bottom: 20px; }
  .game-detail-name { font-family: 'Orbitron', monospace; font-size: 20px; font-weight: 700; margin-bottom: 4px; }
  .game-detail-version { font-size: 13px; color: var(--accent); margin-bottom: 8px; }
  .game-detail-tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .tag-chip { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); color: var(--green); font-size: 11px; padding: 4px 10px; border-radius: 20px; font-weight: 600; }
  .download-section { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 16px; }
  .download-title { font-size: 15px; font-weight: 700; margin-bottom: 12px; }
  .download-info { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-bottom: 16px; }
  .dl-stat { text-align: center; }
  .dl-stat-num { font-family: 'Orbitron', monospace; font-size: 16px; font-weight: 700; color: var(--accent); }
  .dl-stat-label { font-size: 11px; color: var(--muted); }

  /* TOAST */
  .toast { position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%); background: var(--green); color: white; padding: 12px 24px; border-radius: 30px; font-size: 14px; font-weight: 700; z-index: 9999; animation: toastIn 0.3s ease; box-shadow: 0 4px 20px rgba(16,185,129,0.4); }
  @keyframes toastIn { from { transform: translateX(-50%) translateY(20px); opacity: 0; } to { transform: translateX(-50%) translateY(0); opacity: 1; } }

  /* BOTTOM NAV */
  .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; background: rgba(7,10,20,0.98); backdrop-filter: blur(20px); border-top: 1px solid var(--border); display: flex; z-index: 90; }
  .bottom-nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 10px 4px; cursor: pointer; color: var(--muted); font-size: 10px; gap: 4px; transition: all 0.2s; font-family: 'Rajdhani', sans-serif; font-weight: 600; letter-spacing: 0.5px; }
  .bottom-nav-item.active { color: var(--accent); }
  .bottom-nav-item .icon { font-size: 22px; }

  .pb-nav { padding-bottom: 70px; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .shimmer { background: linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
  @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
`;

// ============================================================
// GAME IMAGES (emoji fallbacks)
const GAME_EMOJIS = ["🎮","🕹️","⚔️","🏆","🎯","🚀","🔥","💎","🌟","🎲","🏅","🛡️","🗡️","💣","🎪"];

function GameImage({ game, size = "normal" }) {
  const [err, setErr] = useState(false);
  const emoji = GAME_EMOJIS[game.id % GAME_EMOJIS.length];
  if (err || !game.img) return (
    <div className="game-img-placeholder" style={size === "detail" ? {width:80,height:80,borderRadius:18} : {}}>
      {emoji}
    </div>
  );
  return (
    <img
      src={game.img}
      alt={game.name}
      className={size === "detail" ? "game-detail-img" : "game-img"}
      onError={() => setErr(true)}
    />
  );
}

// ============================================================
// WELCOME POPUP
// ============================================================
function WelcomePopup({ onClose, onKeyGratis, onVIP }) {
  return (
    <div className="overlay">
      <div className="popup">
        <button className="popup-close" onClick={onClose}>✕</button>
        <div style={{textAlign:"center",fontSize:40,marginBottom:12}}>🎮</div>
        <div className="popup-title">¡BIENVENIDO A ALE MODS!</div>
        <div className="popup-sub">La mejor plataforma de mods de Android</div>
        <div className="popup-highlight">
          <div style={{fontSize:13,color:"var(--muted)",marginBottom:6}}>Prueba temporal con anuncios:</div>
          <span>~5 HORAS · KEYGRATIS (TODOS LOS MODS)</span>
        </div>
        <div className="popup-stats">
          <div className="popup-stat"><div className="num">82+</div><div className="label">Juegos</div></div>
          <div className="popup-stat"><div className="num">~5h</div><div className="label">Keygratis</div></div>
          <div className="popup-stat"><div className="num">VIP</div><div className="label">Suscripción</div></div>
        </div>
        <div className="popup-games">
          {GAMES.slice(0,7).map(g => (
            <img key={g.id} src={g.img} className="popup-game-icon" alt={g.name}
              onError={e => { e.target.style.display='none' }} />
          ))}
        </div>
        <div className="popup-features">
          <div className="popup-feature"><span className="check">✓</span> +82 acceso a +50 juegos moddados</div>
          <div className="popup-feature"><span className="check">✓</span> ~5h de mods con anuncios (keygratis)</div>
          <div className="popup-feature"><span className="check">✓</span> Plan VIP: sin anuncios y acceso completo</div>
        </div>
        <div className="popup-btns">
          <button className="btn btn-full" style={{background:"linear-gradient(135deg,#f59e0b,#ef4444)",color:"white"}} onClick={onKeyGratis}>
            🎁 5 Horas de Licencia Gratis (incluye todos los mods)
          </button>
          <button className="btn btn-full btn-vip" onClick={onVIP}>
            👑 Comprar Licencia · Evita los Anuncios
          </button>
          <button className="btn btn-full" style={{background:"transparent",border:"1px solid var(--border)",color:"var(--muted)",fontSize:12}} onClick={onClose}>
            No mostrar esta oferta de nuevo
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// AD PAGE (simulates ad chain)
// ============================================================
function AdPage({ onComplete }) {
  const [seconds, setSeconds] = useState(30);
  const [progress, setProgress] = useState(0);
  const [adIndex, setAdIndex] = useState(0);

  const ads = [
    { name: "Coin Master", desc: "¡Gira y roba monedas! Juego gratuito", bg: "linear-gradient(135deg,#f59e0b,#ef4444)" },
    { name: "Garena Free Fire", desc: "El battle royale más popular de móvil", bg: "linear-gradient(135deg,#f59e0b,#7c3aed)" },
    { name: "Dream League Soccer", desc: "Construye tu equipo de ensueño", bg: "linear-gradient(135deg,#10b981,#0d9488)" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(interval);
          onComplete();
          return 0;
        }
        setProgress(((30 - s + 1) / 30) * 100);
        return s - 1;
      });
    }, 1000);

    const adTimer = setInterval(() => {
      setAdIndex(i => (i + 1) % ads.length);
    }, 10000);

    return () => { clearInterval(interval); clearInterval(adTimer); };
  }, []);

  const ad = ads[adIndex];

  return (
    <div className="ad-page">
      <div className="ad-box">
        <div className="ad-title">⚡ Anuncio Patrocinado</div>
        <div className="ad-sub">Espera para obtener tu KEY gratis</div>
        <div className="ad-content" style={{background: ad.bg}}>
          <div className="ad-sponsor">PUBLICIDAD</div>
          <div className="ad-game-name">{ad.name}</div>
          <div className="ad-desc">{ad.desc}</div>
          <div style={{marginTop:16,background:"rgba(255,255,255,0.2)",borderRadius:8,padding:"8px 16px",display:"inline-block",cursor:"pointer",fontSize:13,fontWeight:700}}>
            ▶ Jugar Gratis
          </div>
        </div>
        <div className="ad-progress-bar">
          <div className="ad-progress-fill" style={{width: `${progress}%`}} />
        </div>
        <div className="ad-countdown">{seconds}</div>
        <div className="ad-wait">segundos para tu KEY gratis</div>
        <div style={{marginTop:16,fontSize:12,color:"var(--muted)"}}>
          💡 Cada anuncio completado te acerca a tu KEY gratis con 5 horas de acceso VIP
        </div>
      </div>
    </div>
  );
}

// ============================================================
// KEY GRATIS PAGE
// ============================================================
function KeyGratisPage({ onBack }) {
  const [phase, setPhase] = useState("tutorial"); // tutorial | ad | key
  const [key, setKey] = useState("");

  function generateKey() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const part = () => Array.from({length:4}, () => chars[Math.floor(Math.random()*chars.length)]).join("");
    return `ALE-${part()}-${part()}-${part()}`;
  }

  function handleAdComplete() {
    setKey(generateKey());
    setPhase("key");
  }

  if (phase === "ad") return <AdPage onComplete={handleAdComplete} />;

  if (phase === "key") return (
    <div className="page pb-nav">
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{fontSize:60,marginBottom:12}}>🎉</div>
        <div className="page-title">¡KEY OBTENIDA!</div>
        <div className="page-sub">Tu licencia de 5 horas está lista</div>
      </div>
      <div className="key-box">
        <div style={{fontSize:13,color:"var(--muted)",marginBottom:8}}>TU KEY GRATIS</div>
        <div className="key-text">{key}</div>
        <div className="key-timer">⏱ Válida por 5 horas</div>
        <button
          className="btn btn-primary"
          style={{marginTop:14,padding:"10px 24px"}}
          onClick={() => navigator.clipboard?.writeText(key)}
        >
          📋 Copiar KEY
        </button>
      </div>
      <div className="step-card">
        <div className="step-label">¿Cómo usar tu KEY?</div>
        <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:12}}>
          <span className="step-num">1</span>
          <div>
            <div className="step-title">Ve a tu perfil</div>
            <div className="step-desc">Abre el menú y toca tu nombre de usuario</div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:12}}>
          <span className="step-num">2</span>
          <div>
            <div className="step-title">Activa la licencia</div>
            <div className="step-desc">Pega tu KEY en el campo de licencia y pulsa "Activar"</div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
          <span className="step-num">3</span>
          <div>
            <div className="step-title">¡Disfruta!</div>
            <div className="step-desc">Tendrás acceso completo a todos los mods por 5 horas</div>
          </div>
        </div>
      </div>
      <button className="btn btn-primary" style={{width:"100%",padding:14}} onClick={onBack}>
        ← Volver al inicio
      </button>
    </div>
  );

  return (
    <div className="page pb-nav">
      <div className="page-header">
        <div className="page-title">🔑 Key Gratis</div>
        <div className="page-sub">Free Fire · Anuncios en móvil</div>
      </div>

      <div className="step-card">
        <div className="step-label">PASO 0 · TUTORIAL</div>
        <div style={{fontWeight:600,marginBottom:8}}>Cómo completar los anuncios sin errores</div>
        <div className="step-desc">Mira el video tutorial antes de comenzar. Pulsa el botón de abajo para iniciar la cadena de anuncios y obtener tu key gratis.</div>
        <div style={{background:"var(--surface2)",borderRadius:12,padding:"16px",textAlign:"center",marginBottom:12}}>
          <div style={{fontSize:40,marginBottom:8}}>▶️</div>
          <div style={{fontSize:13,color:"var(--muted)"}}>Tutorial: Cómo pasar los anuncios</div>
          <div style={{fontSize:11,color:"var(--accent)",marginTop:4}}>por Ale Mods</div>
        </div>
      </div>

      <div className="step-card">
        <div className="step-label">FASE 1</div>
        <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:16}}>
          <span className="step-num">01</span>
          <div>
            <div className="step-title">Primera cadena de anuncios</div>
            <div className="step-desc">
              Completa todo hasta el final. En la última pantalla vuelve a <strong>Ale Mods</strong>.
              La KEY se entrega al terminar el anuncio.
            </div>
          </div>
        </div>
        <button className="btn btn-primary" style={{width:"100%",padding:14,fontSize:15}} onClick={() => setPhase("ad")}>
          ▶ IR A LOS ANUNCIOS (FASE 1)
        </button>
      </div>

      <div style={{textAlign:"center",marginTop:8,marginBottom:20}}>
        <div style={{fontSize:12,color:"var(--muted)"}}>Al pulsar, esta página quedará en espera</div>
        <div style={{fontSize:12,color:"var(--accent)",marginTop:4}}>⏱ Tiempo estimado: ~30 segundos</div>
      </div>
    </div>
  );
}

// ============================================================
// VIP PAGE
// ============================================================
function VIPPage({ onBack, user, onActivate }) {
  const [licenseKey, setLicenseKey] = useState("");
  const [activating, setActivating] = useState(false);
  const [toast, setToast] = useState("");

  const plans = [
    { name: "3 Días", desc: "Acceso 3 días", price: "$2.50", period: "/3 días", features: ["Acceso a todos los mods","Descargas ilimitadas","Sin anuncios"] },
    { name: "1 Semana", desc: "Ideal para probar", price: "$5.00", period: "/semana", popular: true, features: ["Acceso a todos los mods","Descargas ilimitadas","Sin anuncios","Soporte prioritario"] },
    { name: "Mensual", desc: "Perfecto para probar", price: "$15.00", period: "/mes", features: ["Acceso a todos los mods","Descargas ilimitadas","Sin anuncios","Soporte prioritario"] },
    { name: "De por vida", desc: "La mejor inversión", price: "$49.99", period: "/única vez", features: ["Acceso a todos los mods","Descargas ilimitadas","Sin anuncios","Soporte VIP","Actualizaciones de por vida"] },
  ];

  async function handlePurchase(plan) {
    setToast(`💳 Redirigiendo al pago para ${plan.name}...`);
    setTimeout(() => setToast(""), 3000);
  }

  async function handleActivate() {
    if (!licenseKey.trim()) return;
    setActivating(true);
    // Simulate activation
    await new Promise(r => setTimeout(r, 1500));
    setActivating(false);
    if (licenseKey.toUpperCase().startsWith("ALE-")) {
      onActivate(licenseKey);
      setToast("✅ ¡Licencia activada con éxito!");
    } else {
      setToast("❌ Key inválida. Verifica el formato ALE-XXXX-XXXX-XXXX");
    }
    setTimeout(() => setToast(""), 3000);
  }

  return (
    <div className="page pb-nav">
      {toast && <div className="toast">{toast}</div>}
      <div className="page-header">
        <div className="page-title">👑 Hazte VIP</div>
        <div className="page-sub">Desbloquea todo el potencial · Acceso ilimitado a todos los mods</div>
      </div>

      <div className="license-box">
        <div style={{fontSize:40,marginBottom:8}}>🔑</div>
        <div className="license-title">¿Ya tienes una licencia?</div>
        <div className="license-sub">Si compraste una licencia, ingrésala aquí para activar tu cuenta VIP</div>
        <input
          className="license-input"
          placeholder="ALE-XXXX-XXXX-XXXX"
          value={licenseKey}
          onChange={e => setLicenseKey(e.target.value.toUpperCase())}
        />
        <button className="btn btn-vip" style={{width:"100%",padding:14}} onClick={handleActivate} disabled={activating}>
          {activating ? "⏳ Activando..." : "⚡ Activar Licencia"}
        </button>
      </div>

      <div className="section-header">
        <div className="section-title">Planes VIP</div>
      </div>

      <div className="pricing-grid">
        {plans.map(plan => (
          <div key={plan.name} className={`price-card ${plan.popular ? "popular" : ""}`}>
            {plan.popular && <div className="popular-badge">⭐ Más Popular</div>}
            <div style={{paddingTop: plan.popular ? 12 : 0}}>
              <div className="price-plan">{plan.name}</div>
              <div className="price-desc">{plan.desc}</div>
              <div>
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>
              <div className="price-features">
                {plan.features.map(f => (
                  <div key={f} className="price-feature">
                    <span className="check">✓</span> {f}
                  </div>
                ))}
              </div>
              <button
                className="btn btn-primary"
                style={{width:"100%",padding:12,background: plan.popular ? "linear-gradient(135deg,var(--accent2),#c026d3)" : undefined}}
                onClick={() => handlePurchase(plan)}
              >
                Comprar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// LOGIN PAGE
// ============================================================
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  return (
    <div className="page pb-nav">
      <div className="login-box">
        <div style={{textAlign:"center",fontSize:50,marginBottom:12}}>🎮</div>
        <div className="login-title">Iniciar Sesión</div>
        <div className="login-sub">Accede a tu cuenta de Ale Mods</div>

        <div className="input-group">
          <label className="input-label">Email o Usuario</label>
          <input className="input-field" placeholder="tu@email.com o usuario" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="input-group">
          <label className="input-label">Contraseña</label>
          <input className="input-field" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} />
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:13,color:"var(--muted)",cursor:"pointer"}}>
            <input type="checkbox" /> Recordarme
          </label>
          <span style={{fontSize:13,color:"var(--accent)",cursor:"pointer"}}>¿Olvidaste tu contraseña?</span>
        </div>

        <button className="btn btn-primary" style={{width:"100%",padding:14,fontSize:15,marginBottom:16}}
          onClick={() => onLogin({email: email || "usuario@alemods.com", name: email?.split("@")[0] || "Jugador"})}>
          Iniciar Sesión
        </button>

        <div className="divider">
          <div className="divider-line" /><span className="divider-text">O continúa con</span><div className="divider-line" />
        </div>

        <button className="social-btn google" onClick={() => onLogin({email:"google@user.com",name:"Usuario Google",avatar:"G"})}>
          <svg width="18" height="18" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/><path d="M3.964 10.706c-.18-.54-.282-1.117-.282-1.706s.102-1.166.282-1.706V4.962H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.038l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 6.294C4.672 4.167 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
          Continuar con Google
        </button>

        <div style={{textAlign:"center",marginTop:16,fontSize:13,color:"var(--muted)"}}>
          ¿No tienes cuenta? <span style={{color:"var(--accent)",cursor:"pointer"}} onClick={() => onLogin({email:"nuevo@user.com",name:"NuevoJugador"})}>Regístrate aquí</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CHAT PAGE
// ============================================================
function ChatPage({ user }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const intervalRef = useRef(null);

  const BOT_MESSAGES = [
    "¿Alguien probó el nuevo mod de Clash of Clans?",
    "El mod de Roblox funciona increíble",
    "Cuánto tiempo tarda en llegar la key?",
    "Este sitio está cheverísimo bro",
    "El VIP vale mucho la pena 👑",
    "Los mods de Free Fire funcionan en Android 13?",
    "Gracias por el mod de Subway Surfers!",
  ];

  const BOT_USERS = [
    {user:"GamerX", avatar:"🎮"},
    {user:"ProPlayer", avatar:"⚔️"},
    {user:"MasterChief", avatar:"🏆"},
    {user:"NinjaGamer", avatar:"🥷"},
    {user:"FireKing", avatar:"🔥"},
  ];

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.4) {
        const bot = BOT_USERS[Math.floor(Math.random() * BOT_USERS.length)];
        const msg = BOT_MESSAGES[Math.floor(Math.random() * BOT_MESSAGES.length)];
        const now = new Date();
        const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2,"0")}`;
        setMessages(prev => [...prev.slice(-50), {
          id: Date.now(), user: bot.user, avatar: bot.avatar, text: msg, time
        }]);
      }
    }, Math.random() * 7000 + 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({behavior:"smooth"});
  }, [messages]);

  function sendMessage() {
    if (!input.trim()) return;
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2,"0")}`;
    setMessages(prev => [...prev, {
      id: Date.now(), user: user?.name || "Tú", avatar: "😎", text: input, time, own: true
    }]);
    setInput("");
    setTyping(true);
    setTimeout(() => setTyping(false), 3000);
  }

  return (
    <div className="chat-container">
      <div style={{padding:"12px 16px",borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",gap:10}}>
        <div className="online-dot" />
        <div>
          <div style={{fontSize:14,fontWeight:700}}>Chat Global</div>
          <div style={{fontSize:11,color:"var(--muted)"}}>{messages.length} mensajes · tiempo real</div>
        </div>
      </div>
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className="chat-msg" style={msg.own ? {flexDirection:"row-reverse"} : {}}>
            <div className="chat-avatar" style={msg.own ? {background:"linear-gradient(135deg,var(--accent3),var(--red))"} : {}}>
              {msg.avatar}
            </div>
            <div className={`chat-bubble ${msg.own ? "own" : ""}`}>
              {!msg.own && <div className="chat-username">{msg.user}</div>}
              <div className="chat-text">{msg.text}</div>
              <div className="chat-time">{msg.time}</div>
            </div>
          </div>
        ))}
        {typing && <div className="chat-typing">✍️ Alguien está escribiendo...</div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-area" style={{paddingBottom:72}}>
        <input
          className="chat-input"
          placeholder={user ? "Escribe un mensaje..." : "Inicia sesión para chatear..."}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          disabled={!user}
        />
        <button className="chat-send" onClick={sendMessage} disabled={!user}>➤</button>
      </div>
    </div>
  );
}

// ============================================================
// GAME DETAIL
// ============================================================
function GameDetail({ game, onBack, onDownload }) {
  return (
    <div className="game-detail pb-nav">
      <button className="btn btn-outline" style={{marginBottom:16,fontSize:12}} onClick={onBack}>← Volver</button>
      <div className="game-detail-header">
        <GameImage game={game} size="detail" />
        <div>
          <div className="game-detail-name">{game.name}</div>
          <div className="game-detail-version">{game.version}</div>
          <div className="game-detail-tags">
            {game.tags.map(t => <span key={t} className="tag-chip">{t}</span>)}
          </div>
        </div>
      </div>

      <div className="download-section">
        <div className="download-title">Información de descarga</div>
        <div className="download-info">
          <div className="dl-stat"><div className="dl-stat-num">APK</div><div className="dl-stat-label">Tipo</div></div>
          <div className="dl-stat"><div className="dl-stat-num">4.9</div><div className="dl-stat-label">Rating</div></div>
          <div className="dl-stat"><div className="dl-stat-num">Free</div><div className="dl-stat-label">Precio</div></div>
        </div>
        <button className="btn btn-primary" style={{width:"100%",padding:14,fontSize:15}} onClick={onDownload}>
          ⬇ Descargar MOD
        </button>
        <div style={{textAlign:"center",marginTop:10,fontSize:12,color:"var(--muted)"}}>
          Requiere cuenta VIP activa para descargar
        </div>
      </div>

      <div className="step-card">
        <div className="step-label">Características del MOD</div>
        {game.tags.map(t => (
          <div key={t} className="price-feature"><span className="check">✓</span> {t}</div>
        ))}
      </div>

      <div style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:14,padding:16}}>
        <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>También disponible en</div>
        <button className="btn btn-outline" style={{width:"100%",padding:12}}>
          📱 Ver en Play Store
        </button>
      </div>
    </div>
  );
}

// ============================================================
// HOME PAGE
// ============================================================
function HomePage({ onGameSelect, onKeyGratis }) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [category, setCategory] = useState("Todos");

  useEffect(() => {
    const t = setInterval(() => setHeroIndex(i => (i+1) % FEATURED_GAMES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const categories = ["Todos","APK MOD","ROOT","ZYGISK"];
  const filtered = category === "Todos" ? GAMES : GAMES.filter(g => g.category === category);
  const hero = FEATURED_GAMES[heroIndex];

  const HERO_BG_COLORS = [
    "linear-gradient(135deg,#1a1a4e,#0d1225)",
    "linear-gradient(135deg,#1a0a2e,#0d1225)",
    "linear-gradient(135deg,#0a2e1a,#0d1225)",
    "linear-gradient(135deg,#2e1a0a,#0d1225)",
  ];

  return (
    <div className="main pb-nav">
      {/* HERO */}
      <div className="hero-slider">
        <div className="hero-slide"
          style={{background: HERO_BG_COLORS[heroIndex % HERO_BG_COLORS.length], opacity:1}}>
          <span className="hero-badge">APK MOD</span>
          <span className="hero-rating">⭐ {hero.rating}</span>
          <div className="hero-name">{hero.name}</div>
          <div className="hero-desc">{hero.tags.join(" · ")}</div>
          <button className="hero-btn" onClick={() => onGameSelect(hero)}>Ver detalles</button>
        </div>
        <div className="hero-dots">
          {FEATURED_GAMES.slice(0,9).map((_,i) => (
            <div key={i} className={`hero-dot ${i===heroIndex?"active":""}`} onClick={() => setHeroIndex(i)} />
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="categories">
        {categories.map(c => (
          <div key={c} className={`cat ${category===c?"active":""}`} onClick={() => setCategory(c)}>{c}</div>
        ))}
      </div>

      {/* ONLINE PLAYERS */}
      <div className="online-card">
        <div className="online-header">
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div className="online-dot" />
            <div style={{fontSize:14,fontWeight:700}}>Jugadores Online</div>
          </div>
          <div>
            <div className="online-count">10</div>
            <div className="online-sub">jugando ahora</div>
          </div>
        </div>
        {[
          {name:"Ale Mods Store",count:7,game:GAMES[0]},
          {name:"Merge Girls - JRPG",count:1,game:GAMES[5]},
          {name:"Subway Surf",count:1,game:GAMES[0]},
        ].map(item => (
          <div key={item.name} className="online-game">
            <GameImage game={item.game} />
            <div>
              <div className="online-game-name">{item.name}</div>
              <div className="online-game-count">🟢 {item.count} jugando ahora</div>
            </div>
          </div>
        ))}
      </div>

      {/* FREE SHOP */}
      <div className="free-shop-card">
        <div className="free-shop-header">
          <div className="free-shop-title">🛒 Juegos Con Free Shop</div>
          <div className="free-badge">GRATIS</div>
        </div>
        {GAMES.slice(0,3).map(g => (
          <div key={g.id} className="free-game" onClick={() => onGameSelect(g)}>
            <GameImage game={g} />
            <div>
              <div className="free-game-name">{g.name}</div>
              <div className="free-game-sub">{g.version} · {g.tags[0]}</div>
            </div>
            <div style={{marginLeft:"auto",color:"var(--accent)",fontSize:18}}>›</div>
          </div>
        ))}
      </div>

      {/* GAMES GRID */}
      <div className="section-header">
        <div className="section-title">Todos los Mods & Apps</div>
        <div className="section-count">{filtered.length} juegos</div>
      </div>

      <div className="games-grid">
        {filtered.map(g => (
          <div key={g.id} className="game-card" onClick={() => onGameSelect(g)}>
            <GameImage game={g} />
            <div className="game-info">
              <div className="game-name">{g.name}</div>
              <div className="game-version">{g.version}</div>
              <div className="game-badge">APK MOD</div>
              <div className="game-tags">
                {g.tags.slice(0,2).map(t => <div key={t} className="game-tag">{t}</div>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function AleMods() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [page, setPage] = useState("home"); // home | keygratis | vip | login | chat
  const [user, setUser] = useState(null);
  const [selectedGame, setSelectedGame] = useState(null);
  const [toast, setToast] = useState("");
  const [isVIP, setIsVIP] = useState(false);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  function handleLogin(userData) {
    setUser(userData);
    setPage("home");
    showToast(`¡Bienvenido, ${userData.name}! 🎮`);
  }

  function handleActivateLicense(key) {
    setIsVIP(true);
    showToast("👑 ¡Cuenta VIP activada!");
  }

  function handleDownload(game) {
    if (!isVIP) {
      showToast("🔑 Necesitas VIP para descargar. Ve a la sección VIP.");
    } else {
      showToast(`⬇ Descargando ${game.name}...`);
    }
  }

  const NAV_ITEMS = [
    {id:"home",icon:"🎮",label:"Inicio"},
    {id:"chat",icon:"💬",label:"Chat"},
    {id:"keygratis",icon:"🔑",label:"Key Gratis"},
    {id:"vip",icon:"👑",label:"VIP"},
    {id:user ? "profile" : "login",icon:user ? "👤" : "🔐",label:user ? user.name?.slice(0,6) : "Entrar"},
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="ale-app">
        {/* WELCOME POPUP */}
        {showWelcome && (
          <WelcomePopup
            onClose={() => setShowWelcome(false)}
            onKeyGratis={() => { setShowWelcome(false); setPage("keygratis"); }}
            onVIP={() => { setShowWelcome(false); setPage("vip"); }}
          />
        )}

        {/* TOAST */}
        {toast && <div className="toast">{toast}</div>}

        {/* HEADER */}
        <div className="header">
          <div className="logo">
            <div className="logo-icon">🎮</div>
            <div>
              <div className="logo-text">ALE MODS</div>
              <div className="logo-sub">Gaming Platform</div>
            </div>
          </div>
          <div className="header-actions">
            {isVIP && <span style={{background:"linear-gradient(135deg,var(--accent2),#c026d3)",color:"white",fontSize:10,fontWeight:700,padding:"4px 10px",borderRadius:20,letterSpacing:1}}>👑 VIP</span>}
            {user ? (
              <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,var(--accent),var(--accent2))",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,cursor:"pointer"}} onClick={() => setPage("vip")}>
                {user.avatar || user.name?.[0]?.toUpperCase() || "U"}
              </div>
            ) : (
              <button className="btn btn-primary" onClick={() => setPage("login")}>Iniciar Sesión</button>
            )}
          </div>
        </div>

        {/* CONTENT */}
        {selectedGame ? (
          <GameDetail
            game={selectedGame}
            onBack={() => setSelectedGame(null)}
            onDownload={() => handleDownload(selectedGame)}
          />
        ) : page === "home" ? (
          <HomePage onGameSelect={setSelectedGame} onKeyGratis={() => setPage("keygratis")} />
        ) : page === "keygratis" ? (
          <KeyGratisPage onBack={() => setPage("home")} />
        ) : page === "vip" ? (
          <VIPPage onBack={() => setPage("home")} user={user} onActivate={handleActivateLicense} />
        ) : page === "login" ? (
          <LoginPage onLogin={handleLogin} />
        ) : page === "chat" ? (
          <ChatPage user={user} />
        ) : null}

        {/* BOTTOM NAV */}
        <div className="bottom-nav">
          {NAV_ITEMS.map(item => (
            <div
              key={item.id}
              className={`bottom-nav-item ${page === item.id || (item.id === "profile" && page === "login") ? "active" : ""}`}
              onClick={() => {
                setSelectedGame(null);
                setPage(item.id === "profile" ? (user ? "home" : "login") : item.id);
              }}
            >
              <span className="icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
