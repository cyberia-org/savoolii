const badge = document.getElementById("wasm-badge");

let wasm;
try {
  wasm = await import("./pkg/savoolii_wasm.js");
  await wasm.default();
  if (badge) {
    badge.textContent = "Rust + WASM Active";
    badge.classList.add("active");
  }
} catch (err) {
  console.error("Rust + WASM bundle failed to load:", err);
  if (badge) badge.textContent = "WASM Required";
  throw err;
}

const syncScreenTier = () => {
  document.documentElement.dataset.screen = wasm.viewport_tier(window.innerWidth);
};
syncScreenTier();
window.addEventListener("resize", syncScreenTier);

const CATEGORIES = JSON.parse(wasm.categories_json());
const STORAGE_KEY = "savoolii_watchlist_v1";

let currentCategory = CATEGORIES[0] || "All";
let currentQuery = "";
let questSeed = Math.floor(Date.now() / 86400000);
let watchlist = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(saved)) watchlist = saved.filter((n) => Number.isInteger(n));
} catch {
  watchlist = [];
}

const tabsEl = document.getElementById("tabs");
const gridEl = document.getElementById("video-grid");
const searchEl = document.getElementById("search");
const countEl = document.getElementById("watchlist-count");
const minsEl = document.getElementById("watchlist-mins");
const clearBtn = document.getElementById("clear-watchlist");
const questEl = document.getElementById("quest-text");
const rollBtn = document.getElementById("roll-quest");

function saveWatchlist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  } catch {
    // ignore storage errors
  }
}

function updateWatchlistBar() {
  const { count, total_mins } = JSON.parse(wasm.watchlist_summary_json(watchlist.join(",")));
  if (countEl) countEl.textContent = String(count);
  if (minsEl) minsEl.textContent = String(total_mins);
}

function renderTabs() {
  if (!tabsEl) return;
  tabsEl.replaceChildren(
    ...CATEGORIES.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === currentCategory));
      btn.onclick = () => {
        currentCategory = cat;
        renderTabs();
        renderVideos();
      };
      return btn;
    })
  );
}

function renderVideos() {
  if (!gridEl) return;
  const videos = JSON.parse(wasm.videos_json(currentCategory, currentQuery));
  if (videos.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-sub";
    empty.textContent = "No matching streams or VODs found. Try clearing your search!";
    gridEl.replaceChildren(empty);
    return;
  }

  gridEl.replaceChildren(
    ...videos.map((v) => {
      const card = document.createElement("article");
      card.className = "video-card";

      const thumbWrap = document.createElement("a");
      thumbWrap.className = "thumb-wrap";
      thumbWrap.href = `https://www.youtube.com/watch?v=${v.video_id}`;
      thumbWrap.target = "_blank";
      thumbWrap.rel = "noopener noreferrer";

      const img = document.createElement("img");
      img.src = `https://i.ytimg.com/vi/${v.video_id}/hqdefault.jpg`;
      img.alt = v.title;
      img.loading = "lazy";

      const dur = document.createElement("span");
      dur.className = "duration-tag";
      dur.textContent = v.duration_mins === 1 ? "Short" : `${v.duration_mins}m VOD`;
      thumbWrap.append(img, dur);

      const body = document.createElement("div");
      body.className = "video-body";

      const cat = document.createElement("span");
      cat.className = "video-cat";
      cat.textContent = `${v.category} · ${v.published}`;

      const title = document.createElement("h3");
      title.className = "video-title";
      title.textContent = v.title;

      const summary = document.createElement("p");
      summary.className = "video-summary";
      summary.textContent = v.summary;

      const actions = document.createElement("div");
      actions.className = "video-actions";

      const link = document.createElement("a");
      link.className = "watch-link";
      link.href = `https://www.youtube.com/watch?v=${v.video_id}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Watch on YouTube →";

      const pickBtn = document.createElement("button");
      pickBtn.type = "button";
      const inList = watchlist.includes(v.id);
      pickBtn.className = `pick-btn${inList ? " picked" : ""}`;
      pickBtn.textContent = inList ? "In Watchlist ✓" : "+ Watchlist";
      pickBtn.onclick = () => {
        watchlist = watchlist.includes(v.id)
          ? watchlist.filter((id) => id !== v.id)
          : [...watchlist, v.id];
        saveWatchlist();
        updateWatchlistBar();
        renderVideos();
      };

      actions.append(link, pickBtn);
      body.append(cat, title, summary, actions);
      card.append(thumbWrap, body);
      return card;
    })
  );
}

if (searchEl) {
  searchEl.addEventListener("input", (e) => {
    currentQuery = e.target.value;
    renderVideos();
  });
}

if (clearBtn) {
  clearBtn.onclick = () => {
    watchlist = [];
    saveWatchlist();
    updateWatchlistBar();
    renderVideos();
  };
}

if (rollBtn && questEl) {
  questEl.textContent = wasm.daily_quest(questSeed);
  rollBtn.onclick = () => {
    questSeed += 1;
    questEl.textContent = wasm.daily_quest(questSeed);
  };
}

renderTabs();
renderVideos();
updateWatchlistBar();
