"use strict";

/* ---------- languages ---------- */
const kor = (c) => (c === "éjfél" ? "éjfélkor" : `${c}-kor`);
const alas = (c) => (c === "medianoche" ? "a medianoche" : c.startsWith("1:") ? `a la ${c}` : `a las ${c}`);
const UI = {
  hu: {
    htmlTitle: "Ázsiai éttermek – Saskatoon", h1: "🥢 Ázsiai éttermek", sub: "Saskatoon · legjobb ár-érték arány",
    list: "Lista", map: "Térkép", search: "Keresés (név, étel, cím)…",
    all: "Mind", openNow: "🟢 Most nyitva", t1: "$ olcsó", t2: "$$ közepes", t3: "$$$ igényes",
    cu: { viet: "Vietnámi", chinese: "Kínai", japanese: "Japán", korean: "Koreai", sea: "Thai / burmai", filipino: "Filippínó", southasian: "Indiai / nepáli", mideast: "Közel-keleti / perzsa", fusion: "Fúziós", buffet: "Büfé" },
    sortBy: "Rendezés", s_score: "értékelés", s_tier: "ár", s_name: "név", s_open: "nyitva",
    reviews: (n) => `${n.toLocaleString("hu-HU")} értékelés`, noRating: "még nincs Google-értékelés",
    tierEst: "becsült árszint", tierG: "Google árszint",
    tierText: { 1: "kb. $12–20/fő", 2: "kb. $20–35/fő", 3: "kb. $35–60/fő" },
    open: (c) => `🟢 Most nyitva · zár ${kor(c)}`, closed: (o, w) => `🔴 Zárva · nyit ${w ? w + " " : ""}${kor(o)}`,
    closedLong: "🔴 Zárva", today: "", tomorrow: "holnap",
    days: ["hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat", "vasárnap"],
    onDay: ["hétfőn", "kedden", "szerdán", "csütörtökön", "pénteken", "szombaton", "vasárnap"],
    hours: "Nyitvatartás", shut: "zárva", dishes: "Ajánlott: ",
    appleMaps: "Apple Térkép", onMap: "Térképen", web: "Weboldal ↗", source: "Forrás ↗",
    empty: "Nincs találat ezekkel a szűrőkkel.",
    checked: (d, r, n) => `${n} étterem · értékelések és nyitvatartás: Google Maps (${r}) · ellenőrizve: ${d}`,
    foot: "Az árszint tájékoztató jellegű (fő/étkezés, adó és borravaló nélkül). Ünnepnapokon (pl. dec. 24–26., jan. 1.) a nyitvatartás eltérhet – indulás előtt érdemes rákattintani a Google Maps-re.",
    loadErr: "Nem sikerült betölteni az adatokat. Próbáld újra később.",
  },
  en: {
    htmlTitle: "Asian restaurants – Saskatoon", h1: "🥢 Asian restaurants", sub: "Saskatoon · best value for money",
    list: "List", map: "Map", search: "Search (name, dish, address)…",
    all: "All", openNow: "🟢 Open now", t1: "$ cheap", t2: "$$ mid-range", t3: "$$$ upscale",
    cu: { viet: "Vietnamese", chinese: "Chinese", japanese: "Japanese", korean: "Korean", sea: "Thai / Burmese", filipino: "Filipino", southasian: "Indian / Nepali", mideast: "Middle Eastern / Persian", fusion: "Fusion", buffet: "Buffet" },
    sortBy: "Sort by", s_score: "rating", s_tier: "price", s_name: "name", s_open: "open",
    reviews: (n) => `${n.toLocaleString("en-CA")} reviews`, noRating: "no Google rating yet",
    tierEst: "estimated price level", tierG: "Google price level",
    tierText: { 1: "approx. $12–20/person", 2: "approx. $20–35/person", 3: "approx. $35–60/person" },
    open: (c) => `🟢 Open now · closes ${c}`, closed: (o, w) => `🔴 Closed · opens ${w ? w + " " : ""}${o}`,
    closedLong: "🔴 Closed", today: "", tomorrow: "tomorrow",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    onDay: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    hours: "Opening hours", shut: "closed", dishes: "Try: ",
    appleMaps: "Apple Maps", onMap: "On map", web: "Website ↗", source: "Source ↗",
    empty: "No matches for these filters.",
    checked: (d, r, n) => `${n} restaurants · ratings & hours: Google Maps (${r}) · checked: ${d}`,
    foot: "Price levels are a guide (per person, before tax and tip). Hours may differ on holidays (e.g. Dec 24–26, Jan 1) – check Google Maps before you go.",
    loadErr: "Could not load the data. Please try again later.",
  },
  es: {
    htmlTitle: "Restaurantes asiáticos – Saskatoon", h1: "🥢 Restaurantes asiáticos", sub: "Saskatoon · mejor relación calidad-precio",
    list: "Lista", map: "Mapa", search: "Buscar (nombre, plato, dirección)…",
    all: "Todo", openNow: "🟢 Abierto ahora", t1: "$ barato", t2: "$$ medio", t3: "$$$ elegante",
    cu: { viet: "Vietnamita", chinese: "China", japanese: "Japonesa", korean: "Coreana", sea: "Tailandesa / birmana", filipino: "Filipina", southasian: "India / nepalí", mideast: "Oriente Medio / persa", fusion: "Fusión", buffet: "Bufé" },
    sortBy: "Ordenar por", s_score: "valoración", s_tier: "precio", s_name: "nombre", s_open: "abierto",
    reviews: (n) => `${n.toLocaleString("es-ES")} reseñas`, noRating: "aún sin valoración de Google",
    tierEst: "nivel de precio estimado", tierG: "nivel de precio de Google",
    tierText: { 1: "aprox. $12–20/persona", 2: "aprox. $20–35/persona", 3: "aprox. $35–60/persona" },
    open: (c) => `🟢 Abierto ahora · cierra ${alas(c)}`, closed: (o, w) => `🔴 Cerrado · abre ${w ? w + " " : ""}${alas(o)}`,
    closedLong: "🔴 Cerrado", today: "", tomorrow: "mañana",
    days: ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"],
    onDay: ["el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado", "el domingo"],
    hours: "Horario", shut: "cerrado", dishes: "Recomendado: ",
    appleMaps: "Apple Maps", onMap: "En el mapa", web: "Sitio web ↗", source: "Fuente ↗",
    empty: "No hay resultados con estos filtros.",
    checked: (d, r, n) => `${n} restaurantes · valoraciones y horarios: Google Maps (${r}) · revisado: ${d}`,
    foot: "El nivel de precio es orientativo (por persona, sin impuestos ni propina). Los horarios pueden cambiar en festivos (p. ej. 24–26 dic., 1 ene.): consulta Google Maps antes de ir.",
    loadErr: "No se pudieron cargar los datos. Inténtalo más tarde.",
  },
};
const LANGS = Object.keys(UI);
function pickLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  const saved = localStorage.getItem("lang");
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || "en").slice(0, 2);
  return LANGS.includes(nav) ? nav : "en";
}

const PIN = { viet: "🍜", chinese: "🥟", japanese: "🍣", korean: "🍗", sea: "🥥", filipino: "🍖", southasian: "🍛", mideast: "🧆", fusion: "✨", buffet: "🍱" };
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const state = { items: [], checked: null, ratingsDate: null, tier: "all", cuisine: "all", openOnly: false, sort: "score", q: "", map: null, markers: [], lang: pickLang() };
const t = () => UI[state.lang];
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function tx(it, field) { const tr = it.tr && it.tr[state.lang]; return (tr && tr[field]) || it[field]; }

/* ---------- time (Saskatoon = America/Regina, no daylight saving) ---------- */
function nowSK() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Regina", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  const di = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday);
  return { di, min: Number(p.hour) * 60 + Number(p.minute) };
}
const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
function fmtTime(s) {
  if (state.lang !== "en") return s === "24:00" ? (state.lang === "hu" ? "éjfél" : "medianoche") : s.replace(/^0(\d)/, "$1");
  if (s === "24:00") return "midnight";
  let [h, m] = s.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
}
function status(it) {
  const { di, min } = nowSK();
  for (const [a, b] of it.hours[DAYS[di]]) if (toMin(a) <= min && min < toMin(b)) return { open: true, closes: b };
  for (let k = 0; k < 7; k++) {
    const d = (di + k) % 7;
    const next = it.hours[DAYS[d]].map((x) => x[0]).filter((a) => k > 0 || toMin(a) > min).sort()[0];
    if (next) return { open: false, opens: next, inDays: k, day: d };
  }
  return { open: false };
}
function statusBadge(it) {
  const L = t(), s = status(it);
  if (s.open) return `<span class="badge open">${L.open(fmtTime(s.closes))}</span>`;
  if (!s.opens) return `<span class="badge shut">${L.closedLong}</span>`;
  const w = s.inDays === 0 ? L.today : s.inDays === 1 ? L.tomorrow : L.onDay[s.day];
  return `<span class="badge shut">${L.closed(fmtTime(s.opens), w)}</span>`;
}
function hoursTable(it) {
  const L = t(), { di } = nowSK();
  return DAYS.map((d, i) => {
    const h = it.hours[d];
    const txt = h.length ? h.map(([a, b]) => `${fmtTime(a)}–${fmtTime(b)}`).join(", ") : L.shut;
    return `<li class="${i === di ? "today" : ""}"><span>${L.days[i]}</span><b>${esc(txt)}</b></li>`;
  }).join("");
}

/* ---------- links ---------- */
function googleUrl(it) { return it.gmaps || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${it.name}, ${it.address}`); }
function appleUrl(it) { return `https://maps.apple.com/?q=${encodeURIComponent(it.name)}&address=${encodeURIComponent(it.address)}&ll=${it.lat},${it.lon}`; }
const tel = (p) => "tel:" + String(p).replace(/\D/g, "");

/* rating weighted by review count (a 4.7 from 900 beats a 5.0 from 12) */
function score(it) { const m = 150, C = 4.3; if (it.rating == null) return C - 0.05; return (it.reviews / (it.reviews + m)) * it.rating + (m / (it.reviews + m)) * C; }
const dollars = (n) => "$".repeat(n);
function stars(it) {
  const L = t();
  return it.rating == null ? `<span class="muted">${L.noRating}</span>` : `<b>⭐ ${it.rating.toFixed(1)}</b> · ${L.reviews(it.reviews)}`;
}

function card(it) {
  const L = t();
  const web = it.website ? `<a href="${esc(it.website)}" target="_blank" rel="noopener">${L.web}</a>` : "";
  const phone = it.phone ? `<a href="${tel(it.phone)}">📞 ${esc(it.phone)}</a>` : "";
  return `
  <article class="card" id="c-${esc(it.id)}">
    <div class="card-head">
      <span>${PIN[it.cuisine]} ${L.cu[it.cuisine]}</span>
      <span class="tier" title="${it.tier_est ? L.tierEst : L.tierG}">${dollars(it.tier)}${it.tier_est ? "<sup>≈</sup>" : ""}</span>
    </div>
    <h2>${esc(it.name)}</h2>
    <p class="rating">${stars(it)} · <span class="muted">${L.tierText[it.tier]}</span></p>
    ${statusBadge(it)}
    <p class="dishes"><b>${L.dishes}</b>${esc(it.dishes.join(", "))}</p>
    <p class="note">${esc(tx(it, "notes"))}</p>
    <details class="hours"><summary>${L.hours}</summary><ul>${hoursTable(it)}</ul></details>
    <p class="addr">📍 ${esc(it.address)}</p>
    <div class="actions">
      <a class="btn" href="${googleUrl(it)}" target="_blank" rel="noopener">Google Maps</a>
      <a class="btn" href="${appleUrl(it)}" target="_blank" rel="noopener">${L.appleMaps}</a>
      <button class="btn ghost" data-show="${esc(it.id)}">${L.onMap}</button>
    </div>
    <p class="meta">${[phone, web, `<a href="${esc(it.source_url)}" target="_blank" rel="noopener">${L.source}</a>`].filter(Boolean).join(" · ")}</p>
  </article>`;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  const list = state.items.filter((it) =>
    (state.tier === "all" || String(it.tier) === state.tier) &&
    (state.cuisine === "all" || it.cuisine === state.cuisine) &&
    (!state.openOnly || status(it).open) &&
    (!q || JSON.stringify([it.name, it.address, it.notes, it.dishes, it.tr, UI.hu.cu[it.cuisine], UI.en.cu[it.cuisine], UI.es.cu[it.cuisine]]).toLowerCase().includes(q))
  );
  const by = {
    score: (a, b) => score(b) - score(a),
    tier: (a, b) => a.tier - b.tier || score(b) - score(a),
    name: (a, b) => a.name.localeCompare(b.name),
    open: (a, b) => status(b).open - status(a).open || score(b) - score(a),
  }[state.sort];
  return list.sort(by);
}

function render() {
  const list = filtered();
  $("#list").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">${t().empty}</p>`;
  if (state.checked) $("#checked").textContent = t().checked(state.checked, state.ratingsDate, state.items.length);
  if (state.map) drawMarkers(list);
}

function popup(it) {
  const L = t(), s = status(it);
  return `<b>${esc(it.name)}</b><br>${PIN[it.cuisine]} ${L.cu[it.cuisine]} · ${dollars(it.tier)}${it.rating == null ? "" : ` · ⭐ ${it.rating.toFixed(1)}`}<br>
    ${s.open ? L.open(fmtTime(s.closes)) : L.closedLong}<br>
    <a href="${googleUrl(it)}" target="_blank" rel="noopener">Google Maps</a> ·
    <a href="${appleUrl(it)}" target="_blank" rel="noopener">${L.appleMaps}</a>`;
}
function drawMarkers(list) {
  state.markers.forEach((m) => m.remove());
  state.markers = list.map((it) => {
    const icon = L.divIcon({ className: "pin", html: PIN[it.cuisine], iconSize: [34, 34], iconAnchor: [17, 17] });
    const m = L.marker([it.lat, it.lon], { icon }).addTo(state.map).bindPopup(popup(it));
    m._id = it.id;
    return m;
  });
}
function ensureMap() {
  if (state.map || typeof L === "undefined") return;
  state.map = L.map("map").setView([52.12, -106.65], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(state.map);
  drawMarkers(filtered());
}
function showView(view, focusId) {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x.dataset.view === view));
  $("#list").hidden = view !== "list";
  $("#mapWrap").hidden = view !== "map";
  if (view === "map") {
    ensureMap();
    if (!state.map) return;
    setTimeout(() => {
      state.map.invalidateSize();
      const m = focusId && state.markers.find((x) => x._id === focusId);
      if (m) { state.map.setView(m.getLatLng(), 15); m.openPopup(); }
      else if (state.markers.length) state.map.fitBounds(L.featureGroup(state.markers).getBounds().pad(0.1));
    }, 50);
  }
}

function applyLang() {
  const L = t();
  document.documentElement.lang = state.lang;
  document.title = L.htmlTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = L[el.dataset.i18n]; });
  document.querySelectorAll("[data-cu]").forEach((el) => { el.textContent = `${PIN[el.dataset.cu]} ${L.cu[el.dataset.cu]}`; });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = L[el.dataset.i18nPh]; });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  render();
}
function bindChips(sel, attr, keyName) {
  document.querySelectorAll(`${sel} .chip[data-${attr}]`).forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(`${sel} .chip[data-${attr}]`).forEach((x) => x.classList.toggle("active", x === b));
    state[keyName] = b.dataset[attr];
    render();
  }));
}

async function init() {
  bindChips("#tierChips", "tier", "tier");
  bindChips("#cuChips", "cuisine", "cuisine");
  $("#openChip").addEventListener("click", (e) => { state.openOnly = !state.openOnly; e.currentTarget.classList.toggle("active", state.openOnly); render(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("#q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  document.querySelectorAll(".tab").forEach((x) => x.addEventListener("click", () => showView(x.dataset.view)));
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
    state.lang = b.dataset.lang; localStorage.setItem("lang", state.lang); applyLang();
  }));
  $("#list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-show]");
    if (b) { showView("map", b.dataset.show); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  applyLang();
  try {
    const res = await fetch("data.json?t=" + Date.now(), { cache: "no-store" });
    const data = await res.json();
    state.items = data.items; state.checked = data.checked; state.ratingsDate = data.ratings_date;
    render();
    if (location.hash === "#map") showView("map");
    // refresh "open now" when the app comes back to the foreground (not on a timer: that would close open details)
    document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  } catch (err) {
    $("#list").innerHTML = `<p class="empty">${t().loadErr}</p>`;
  }
}
init();
