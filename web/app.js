const FALLBACK_VIDEOS = [
  { id: 1, video_id: "PyMFgHLBTVg", title: "✨FIRST TIME WOW PLAYER✨NEW DUNGEON✨EP 6✨", category: "World of Warcraft", published: "2026-12-14", duration_mins: 145, summary: "First-time World of Warcraft dungeon run with the oolii gang — episode 6." },
  { id: 2, video_id: "2e1WtJtknjg", title: "✨DOING FUN DAILIES✨", category: "World of Warcraft", published: "2026-12-21", duration_mins: 110, summary: "Cozy dailies, quests, and hanging out with chat." },
  { id: 3, video_id: "FjAHs-0AYhQ", title: "link might be one of us 🙂‍↕️ #lonk #zeldamovie #wowforever", category: "World of Warcraft", published: "2026-12-15", duration_mins: 1, summary: "Quick Short mixing Zelda movie hype and WoW energy." },
  { id: 4, video_id: "S9RkL32oGMI", title: "✨FULL PLAYTHROUGH OF SILKSONG DLC✨", category: "Playthroughs", published: "2026-12-13", duration_mins: 190, summary: "Full Silksong DLC playthrough packed with boss fights and exploration." },
  { id: 5, video_id: "ooGirEpM9Ds", title: "✨FIRST PLAYTHROUGH OF PHANTOM BLADE ZERO✨VILLAGE OF LU✨", category: "Playthroughs", published: "2026-12-09", duration_mins: 135, summary: "First look and playthrough of Phantom Blade Zero in the Village of Lu." },
  { id: 6, video_id: "ClUmkQFAGZM", title: "✨JINGLE BELLES CHARITY STREAM✨GAMERS OUTREACH✨", category: "Community & Charity", published: "2026-12-16", duration_mins: 180, summary: "Holiday charity stream supporting Gamers Outreach with the community." },
  { id: 7, video_id: "k6KoBJUEjr0", title: "✨EPIC GAME NIGHT WITH SQUEEKAH AND CHAT✨", category: "Community & Charity", published: "2026-12-12", duration_mins: 125, summary: "Chaotic community game night with Squeekah and chat." },
  { id: 8, video_id: "nXN3cSMFjaQ", title: "✨LIGHTING UP THE TOWN FOR CHRISTMAS!!✨", category: "Community & Charity", published: "2026-12-17", duration_mins: 95, summary: "Festive holiday stream decorating and lighting up the town." },
];

const FALLBACK_QUESTS = [
  "Run a cozy WoW dungeon or knock out your daily quests with chat ✨",
  "Retry a tough Silksong boss without tilting — hydrate after every attempt!",
  "Drop a 'hey oolii gang!' in the Discord and share your current game screenshot",
  "Queue up a 2+ hour playthrough VOD for late-night background vibes",
  "Do a quick 5-minute stretch & water check before starting your next match",
  "Support a charity stream or shout out a small creator in chat today 💜",
  "Explore a brand-new indie demo just like Phantom Blade Zero",
  "Host an impromptu game night with friends and keep the cozy chaos going :p",
];

let wasm = null;
const badge = document.getElementById("wasm-badge");

try {
  wasm = await import("./pkg/savoolii_wasm.js");
  await wasm.default();
  if (badge) {
    badge.textContent = "Rust + WASM Active";
    badge.classList.add("active");
  }
} catch (err) {
  console.info("WASM unavailable locally, using JS fallback:", err.message);
  wasm = null;
  if (badge) badge.textContent = "JS Fallback Mode";
}

const getVideos = (category, query) => {
  if (wasm) return JSON.parse(wasm.videos_json(category, query));
  const q = query.trim().toLowerCase();
  return FALLBACK_VIDEOS.filter((v) => {
    const catOk = category === "All" || v.category === category;
    if (!catOk) return false;
    if (!q) return true;
    return (
      v.title.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.summary.toLowerCase().includes(q)
    );
  });
};

const getWatchlistSummary = (ids) => {
  if (wasm) return JSON.parse(wasm.watchlist_summary_json(ids.join(",")));
  const uniq = [...new Set(ids)].filter((id) => FALLBACK_VIDEOS.some((v) => v.id === id));
  const total_mins = uniq.reduce(
    (sum, id) => sum + (FALLBACK_VIDEOS.find((v) => v.id === id)?.duration_mins || 0),
    0
  );
  return { count: uniq.length, total_mins };
};

const getDailyQuest = (seed) =>
  wasm ? wasm.daily_quest(seed) : FALLBACK_QUESTS[seed % FALLBACK_QUESTS.length];

const STORAGE_KEY = "savoolii_watchlist_v1";
const CATEGORIES = ["All", "World of Warcraft", "Playthroughs", "Community & Charity"];

let currentCategory = "All";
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
  const { count, total_mins } = getWatchlistSummary(watchlist);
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
  const videos = getVideos(currentCategory, currentQuery);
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
        if (watchlist.includes(v.id)) {
          watchlist = watchlist.filter((id) => id !== v.id);
        } else {
          watchlist = [...watchlist, v.id];
        }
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
  questEl.textContent = getDailyQuest(questSeed);
  rollBtn.onclick = () => {
    questSeed += 1;
    questEl.textContent = getDailyQuest(questSeed);
  };
}

renderTabs();
renderVideos();
updateWatchlistBar();
