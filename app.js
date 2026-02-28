const tg = window.Telegram?.WebApp;
tg?.expand();
tg?.ready();

// 🔴 ПОКИ ЩО localhost (пізніше замінимо на Render URL)
const API = "http://localhost:3000";

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function getHeaders() {
  return {
    "Content-Type": "application/json",
    "Authorization": tg?.initData || ""
  };
}

async function refresh() {
  try {
    const r = await fetch(`${API}/api/ping`, {
      headers: getHeaders()
    });

    const j = await r.json();

    const user = tg?.initDataUnsafe?.user;

    setText("username",
      `User: ${user ? (user.username || user.first_name || user.id) : "unknown"}`
    );

    setText("balance", `API: ${j.message}`);
    setText("dps", `Time: ${j.time}`);

  } catch (e) {
    setText("balance", "❌ API not reachable");
    setText("dps", e.message);
  }
}

async function clickMiner() {
  try {
    await fetch(`${API}/api/ping`, {
      headers: getHeaders()
    });
    refresh();
  } catch (e) {
    console.error(e);
  }
}

refresh();
window.refresh = refresh;
window.clickMiner = clickMiner;