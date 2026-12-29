/* ============================================================
   TABERNACLE STUDY — SINGLE AUTHORITATIVE ROUTER
   ------------------------------------------------------------
   Why this file exists
   --------------------
   The site grew several additive routing layers (router.js,
   pages.js, studies.js, enhance.js). Each one hooked its own
   `hashchange` listener and its own 400 ms guard loop, and each
   one rewrote #app on its own schedule. Because the original
   inline `hashchange => render()` listener in index.html fires
   FIRST (it draws the whole long scrolling page), the later
   modules raced it on timers — so sections ended up stacked
   above/below each other, and the nav looked inconsistent.

   This module makes ONE router the single source of truth:
     1. It replaces window.render with a version that draws
        exactly ONE page per hash — synchronously — and sets
        every flag the other guard loops check (dataset.rt,
        dataset.pg, dataset.study), so none of them re-draw.
     2. It captures-phase hashchange so it runs BEFORE the
        stale original listener can put the long page back.
     3. It gives EVERY inner page a top-left back arrow.
     4. It styles every header nav button identically (Diagram no
        longer looks highlighted); only the active page gets the
        gold underline.

   No content function in pages.js / studies.js / enhance.js /
   index.html is changed — only WHEN it is drawn.
   ============================================================ */
if (typeof window.TABERNACLE_SITE_ROUTER === "undefined") {
window.TABERNACLE_SITE_ROUTER = true;
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  const srLang   = () => (typeof LANG !== "undefined" && LANG === "te") ? "te" : "en";
  const srHash   = () => location.hash.replace(/^#/, "");
  const srEsc    = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const app      = () => document.getElementById("app");

  /* ---------- route table: ONE page per hash ---------- */
  const isPG   = h => (typeof PG_ROUTES === "object") && typeof PG_ROUTES[h] === "function";
  const isSTUD = h => (typeof ROUTES   === "object") && typeof ROUTES[h]   === "function";

  /* hashes that belong to the ORIGINAL engine (3D stage, parts, topics, plan, roadmap,
     method, camp) — they are drawn by the original home()/partView()/topicView() code,
     but we still isolate them to one page each. */
  const ORIG_SECTION = /^(stage|plan|roadmap|method|camp)$/;
  const ORIG_PART    = /^part-\d+$/;
  const ORIG_TOPIC   = /^topic-\d+$/;

  function isKnown(h) {
    return h === "home" || h === "history" || isPG(h) || isSTUD(h) ||
           ORIG_SECTION.test(h) || ORIG_PART.test(h) || ORIG_TOPIC.test(h);
  }

  /* ============================================================
     HOME — goal/intro, the moving 3D Tabernacle in the MIDDLE
     (unchanged from the user's current design), then links.
     ============================================================ */
  function srHome() {
    const te = srLang() === "te";
    const goals_en = [
      "What God commanded Moses to build",
      "Why every detail was important",
      "What each object, material, colour and measurement meant",
      "How the Tabernacle functioned",
      "How it points to Jesus Christ",
      "How its message applies to believers today"
    ];
    const goals_te = [
      "దేవుడు మోషేకు నిర్మించమని ఆజ్ఞాపించినది",
      "ప్రతి వివరం ఎందుకు ప్రధానం",
      "ప్రతి వస్తువు, పదార్థం, రంగు, కొలత అర్థం",
      "గుడారం ఎలా పనిచేసింది",
      "అది యేసుక్రీస్తును ఎలా చూపిస్తుంది",
      "దాని సందేశం ఈనాటి విశ్వాసులకు ఎలా వర్తిస్తుంది"
    ];
    const G = te ? goals_te : goals_en;

    let stage = "";
    try { stage = (typeof stageHTML === "function") ? stageHTML() : ""; } catch (e) { stage = ""; }

    /* the moving 3D Tabernacle leads the home page — the goal section follows it */
    return `
  ${stage}

  <section class="block"><div class="wrap">
    <div class="sec-head"><div>
      <div class="eyebrow">${te ? "\u0c2e\u0c28 \u0c32\u0c15\u0c4d\u0c37\u0c4d\u0c2f\u0c02" : "Our goal"}</div>
      <h2>${te ? "మనం అర్థం చేసుకోవలసినవి" : "Six things we will understand"}</h2>
    </div></div>
    <div class="goals">
      ${G.map((g, i) => `<div class="goal"><span class="mono">0${i + 1}</span><p>${srEsc(g)}</p></div>`).join("")}
    </div>
    <div class="te-intro">${te
      ? "నా ఉద్దేశం, మీకు కేవలం గుడారంలోని వస్తువుల పేర్లు, కొలతలు, రంగులు తెలియజేయడం మాత్రమే కాదు. ప్రతి అంశం వెనుక ఉన్న దేవుని ఉద్దేశాన్ని, దాని ఆత్మీయ ప్రాముఖ్యతను, యేసుక్రీస్తుతో దానికున్న సంబంధాన్ని బైబిలు ఆధారంగా వివరించడం."
      : "My purpose is not only to give you the names, measurements and colours of the objects in the Tabernacle — but to explain, from the Bible, God's purpose behind every single part, its spiritual significance, and its relationship to Jesus Christ."}</div>
    <div class="wrap" style="padding:0"><div class="threads" title="Blue, purple and scarlet — Exodus 26:1"></div></div>
    <div class="sr-cta">
      <button class="chip gold" data-sr-go="history">${te ? "చరిత్రం — ఎక్కడ నుండి మొదలయింది" : "Start with the story →"}</button>
      <button class="chip" data-sr-go="walkthrough">${te ? "గుడారంలో నడక" : "Walkthrough"}</button>
      <button class="chip" data-sr-go="study">${te ? "అధ్యయనం" : "Study"}</button>
    </div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="sec-head"><div>
      <div class="eyebrow">${te ? "\u0c2e\u0c41\u0c02\u0c26\u0c41\u0c15\u0c41" : "Continue"}</div>
      <h2>${te ? "గుడారం లోపలి విషయాలు" : "Go deeper"}</h2>
    </div></div>
    <div class="sr-links">
      <a class="chip" href="#plan">${te ? "గుడారంలో నడక" : "Walk the Tabernacle"}</a>
      <a class="chip" href="#roadmap">${te ? "అధ్యయన మార్గం" : "Roadmap"}</a>
      <a class="chip" href="#method">${te ? "అధ్యయన పద్ధతి" : "Study Method"}</a>
      <a class="chip" href="#camp">${te ? "గోత్రాల వాసం" : "The Camp"}</a>
      <a class="chip" href="#study-heavenly">${te ? "పరలోక మాదిరి" : "Heavenly Pattern"}</a>
      <a class="chip" href="#study-eden">${te ? "ఏదేను" : "Eden"}</a>
      <a class="chip" href="#study-jesus">${te ? "యేసు" : "Jesus"}</a>
      <a class="chip" href="#altar">${te ? "బలిపీఠము" : "The Altar"}</a>
      <a class="chip" href="#lampstand">${te ? "దీపస్తంభము" : "The Lampstand"}</a>
      <a class="chip" href="#story">${te ? "ఏదెను నుండి యేసు వరకు" : "Eden to Jesus"}</a>
    </div>
  </div></section>`;
  }

  /* ============================================================
     HISTORY — page head + the existing expanded history content
     ============================================================ */
  function srHistoryPage() {
    const te = srLang() === "te";
    let body = "";
    try { body = (typeof pgHistory === "function") ? pgHistory() : ""; } catch (e) { body = ""; }
    return `<div class="wrap">
      <div class="sr-crumbs"><button data-sr-go="home">${te ? "ముఖపుస్తకం" : "Home"}</button> / <span>${te ? "చరిత్రం" : "History"}</span></div>
      <div class="view-head">
        <div class="eyebrow">${te ? "ఐగుప్తు నుండి సీనాయి వరకు" : "From Egypt to Sinai"}</div>
        <h1>${te ? "గుడారపు చరిత్రం" : "The History Behind the Tabernacle"}</h1>
        <p>${te ? "యిస్రాయేలు ఐగుప్తులో దాస్యము, 430 సంవత్సరములు, దేవుడు విన్న కేక, మోషే, పది ఆపతులు, విడిపాటు, సీనాయి — ప్రయాణం గడిపే విధముగా."
                   : "Israel in Egypt, four hundred and thirty years of bondage, the cry God heard, Moses at the burning bush, the ten plagues, the exodus, Sinai — walked as a journey, with every verse shown."}</p>
        <div class="threads"></div>
      </div>
    </div>${body}`;
  }

  /* ============================================================
     ORIGINAL SECTIONS (plan / roadmap / method / camp / stage)
     Render the original home() ONCE into a detached host and keep
     only the section this page needs. Original markup untouched.
     ============================================================ */
  function srOriginalSection(h) {
    const host = document.createElement("div");
    try { host.innerHTML = home(); } catch (e) { return ""; }
    const el = host.querySelector("#" + h);
    if (!el) return "";
    const te = srLang() === "te";
    const names = {
      stage:   [ "3D Tabernacle",        "3D గుడారము" ],
      plan:    [ "Walk the Tabernacle",  "గుడారంలో నడక" ],
      roadmap: [ "Roadmap",              "అధ్యయన మార్గం" ],
      method:  [ "Study Method",         "అధ్యయన పద్ధతి" ],
      camp:    [ "The Camp",             "గోత్రాల వాసం" ]
    };
    const n = names[h] || [h, h];
    return `<div class="wrap"><div class="sr-crumbs">
        <button data-sr-go="home">${te ? "ముఖపుస్తకం" : "Home"}</button> / <span>${te ? n[1] : n[0]}</span>
      </div></div>${el.outerHTML}`;
  }

  /* ============================================================
     RENDER — exactly one page in #app, and all guard flags set
     ============================================================ */
  function srRender() {
    const h = srHash() || "home";
    const a = app();
    if (!a) return;

    try { if (typeof unmount3D === "function") unmount3D(); } catch (e) {}

    /* hide any stale tooltip from the previous page */
    try { if (window.ENH && ENH.hideVerse) ENH.hideVerse(); } catch (e) {}

    if (h === "home")                 a.innerHTML = srHome();
    else if (h === "history" && typeof pgHistory === "function") a.innerHTML = srHistoryPage();
    else if (isPG(h))                 a.innerHTML = PG_ROUTES[h]();
    else if (isSTUD(h))              a.innerHTML = ROUTES[h]();
    else if (ORIG_PART.test(h))      { a.innerHTML = partView(+h.replace("part-", "")); }
    else if (ORIG_TOPIC.test(h))      { a.innerHTML = topicView(+h.replace("topic-", "")); }
    else if (ORIG_SECTION.test(h))    a.innerHTML = srOriginalSection(h);
    else                              { a.innerHTML = srHome(); }

    window.scrollTo(0, 0);

    /* set every flag the older guard loops look at, so none of them redraw */
    a.dataset.rt     = (h === "home" || ORIG_SECTION.test(h)) ? h : "";
    a.dataset.pg     = (h === "history" || isPG(h)) ? h : "";
    a.dataset.study  = isSTUD(h) ? h : "";

    /* 3D stage present? mount it (home + walkthrough + stage pages) */
    if (a.querySelector("#stage-canvas")) {
      try {
        if (typeof mount3D === "function") mount3D();
        if (typeof showSpot === "function") showSpot("court");
        if (typeof showCamp === "function") showCamp("east");
        if (typeof stars === "function") stars();
        if (typeof ensure3D === "function" && typeof G !== "undefined" && !G.thumbs) {
          G.thumbs = "pending"; setTimeout(captureThumbs, 1200);
        }
      } catch (e) {}
    }

    /* re-bind interactive engines to the NEW dom */
    try { if (typeof bindView === "function") bindView(); } catch (e) {}
    try { if (typeof pgBind === "function") pgBind(a); } catch (e) {}
    try {
      if (window.ENH && ENH.bindEnh) ENH.bindEnh();
      else if (typeof bindEnh === "function") bindEnh();
    } catch (e) {}

    srBindLinks(a);
    srBackArrow(h);
    srNavActive(h);
    srUpdateTitle(h);
  }

  /* internal links: [data-sr-go], [data-pg-go], [data-go] — all just set the hash */
  function srBindLinks(root) {
    (root || document).querySelectorAll("[data-sr-go],[data-pg-go]").forEach(b => {
      const key = b.dataset.srGo || b.dataset.pgGo;
      if (!key) return;
      if (b.dataset.srBind) return;
      b.dataset.srBind = "1";
      b.addEventListener("click", ev => {
        ev.preventDefault();
        if (srHash() === key) srRender(); else location.hash = key;
      });
    });
  }

  /* ============================================================
     BACK ARROW — top-left on EVERY page except home
     ============================================================ */
  function srBackArrow(h) {
    document.querySelectorAll(".sr-back").forEach(x => x.remove());
    if (h === "home") return;

    const te = srLang() === "te";
    const prev = srPrevious(h);

    const b = document.createElement("button");
    b.className = "sr-back";
    b.id = "sr-back";
    b.setAttribute("aria-label", te ? "వెనక్కి" : "Back");
    b.title = te ? "వెనక్కి" : "Back";
    b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${te ? "వెనక్కి" : "Back"}</span>`;
    b.onclick = () => {
      /* real browser history if there is one, otherwise go to the parent page */
      if (history.length > 1 && document.referrer + location.hash && srHasHistory) history.back();
      else location.hash = prev;
    };
    document.body.appendChild(b);
  }
  let srHasHistory = false;

  /* which page is "up" one level */
  function srPrevious(h) {
    if (h === "history") return "home";
    if (isSTUD(h)) return "study";
    if (isPG(h)) {
      if (h === "walkthrough" || h === "study" || h === "story") return "home";
      return "study";
    }
    if (ORIG_PART.test(h) || ORIG_TOPIC.test(h)) return "roadmap";
    if (ORIG_SECTION.test(h)) return "home";
    return "home";
  }

  /* ============================================================
     NAV — one style for every button (Diagram included); the
     active page gets only a gold underline.
     ============================================================ */
  const NAV_OF = {
    home: "home", stage: "stage", roadmap: "roadmap", plan: "plan", method: "method", camp: "camp",
    history: "history", walkthrough: "walkthrough", study: "study",
    "study-heavenly": "study-heavenly", "study-eden": "study-eden", "study-jesus": "study-jesus"
  };
  function srNavActive(h) {
    const key = NAV_OF[h] || (ORIG_PART.test(h) || ORIG_TOPIC.test(h) ? "roadmap" : "");
    document.querySelectorAll("header.bar nav.nav button").forEach(b => {
      const hidden = b.style.display === "none";
      const k = b.dataset.rtNav || b.dataset.pgNav || b.dataset.srNav || b.dataset.studiesNav || b.id.replace(/^(pg-nav|studies-nav|enh-nav)-?/, "") || "";
      const on = !hidden && !!key && k === key;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.style.borderColor = "";
      b.style.background = "";
      b.style.boxShadow = "";
    });
  }

  function srNavButtons() {
    const nav = document.querySelector("header.bar nav.nav");
    if (!nav) return;
    const te = srLang() === "te";

    /* original 5 scroll buttons → page buttons (no data-scroll any more) */
    const labels = {
      stage:   ["3D Tabernacle", "3D గుడారము"],
      roadmap: ["Roadmap", "అధ్యయన మార్గం"],
      plan:    ["Walk the Tabernacle", "గుడారంలో నడక"],
      method:  ["Study Method", "అధ్యయన పద్ధతి"],
      camp:    ["The Camp", "గోత్రాల వాసం"]
    };
    nav.querySelectorAll("button[data-scroll]").forEach(b => {
      const k = b.dataset.scroll;
      if (!labels[k]) return;
      b.removeAttribute("data-scroll");
      delete b.dataset.i18n;           /* keep our label, don't let render() overwrite it */
      b.removeAttribute("data-i18n");
      b.dataset.srNav = k;
      b.onclick = ev => { ev.preventDefault(); location.hash = k; };
    });

    /* Diagram button → same look as its siblings; opens the reference image */
    const ref = document.getElementById("ref-nav");
    if (ref) {
      ref.classList.remove("ref-mini");
      ref.removeAttribute("data-i18n");
      ref.onclick = ev => { ev.preventDefault(); try { openRef(); } catch (e) {} };
    }

    /* brand → home */
    const brand = document.querySelector("header.bar .brand");
    if (brand) {
      brand.removeAttribute("data-go");
      brand.onclick = ev => { ev.preventDefault(); location.hash = "home"; };
    }

    /* make sure History / Walkthrough / Study exist (pages.js adds them too) */
    if (!document.getElementById("pg-nav-history") && typeof pgNavButtons === "function") {
      try { pgNavButtons(); } catch (e) {}
    }
    /* study sub-tabs are owned by studies.js; make sure they exist */
    if (!document.getElementById("studies-nav-1") && typeof addStudiesNavButtons === "function") {
      try { addStudiesNavButtons(); } catch (e) {}
    }
    /* re-label everything in the current language */
    const L = {
      "pg-nav-history": ["History", "చరిత్రం"],
      "pg-nav-walk": ["Walkthrough", "నడక"],
      "pg-nav-study": ["Study", "అధ్యయనం"],
      "studies-nav-1": ["Heavenly Pattern", "పరలోక మాదిరి"],
      "studies-nav-2": ["Eden", "ఏదేను"],
      "studies-nav-3": ["Jesus", "యేసు"],
      "enh-nav-history": ["History", "చరిత్రం"]
    };
    for (const id in L) { const b = document.getElementById(id); if (b) b.textContent = te ? L[id][1] : L[id][0]; }
    /* duplicate "History" buttons (enhance.js + pages.js both add one) — hide one
       AND make sure it is never the "active" one */
    const hist = nav.querySelectorAll("#enh-nav-history, #pg-nav-history");
    if (hist.length > 1) { hist[0].style.display = "none"; hist[0].removeAttribute("data-pg-nav"); hist[0].setAttribute("aria-pressed", "false"); }

    srNavActive(srHash() || "home");
  }

  /* ============================================================
     ORIGINAL render() — the inline code still calls render() on
     language switch and on hashchange. We make it draw ONE page.
     ============================================================ */
  function srPatchRender() {
    if (typeof window.render !== "function" || window.render.__srPatched) return;
    window.render.__srPatched = true;
    window.render = function () {
      /* lang buttons + i18n first (original behaviour) */
      try {
        document.documentElement.lang = LANG;
        document.getElementById("lang-en").setAttribute("aria-pressed", LANG === "en");
        document.getElementById("lang-te").setAttribute("aria-pressed", LANG === "te");
        document.querySelectorAll("[data-i18n]").forEach(el => {
          if (el.closest("nav.nav")) return;           /* nav labels handled by us */
          el.textContent = t(el.dataset.i18n);
        });
      } catch (e) {}
      srRender();
      srNavButtons();
    };
  }

  /* ============================================================
     STYLES (additive)
     ============================================================ */
  function srCSS() {
    if (document.getElementById("sr-css")) return;
    const s = document.createElement("style");
    s.id = "sr-css";
    s.textContent = `
/* every header button looks exactly the same — including Diagram */
header.bar nav.nav button{border:0!important;border-radius:6px;background:none!important;box-shadow:none!important;color:var(--on-night,#f4f1e6)!important;opacity:.8;padding:6px 10px;font-size:15px;font-family:var(--body);letter-spacing:0;text-transform:none}
header.bar nav.nav button:hover{opacity:1;background:rgba(255,255,255,.08)!important}
/* the active page is marked ONLY by a gold underline */
header.bar nav.nav button[aria-pressed="true"]{opacity:1;color:#f3d77a!important;box-shadow:inset 0 -2px 0 #e3bd5a!important}

/* ---- back arrow (top-left) on every inner page ---- */
.sr-back{position:fixed;left:max(14px,env(safe-area-inset-left,0px));top:calc(env(safe-area-inset-top,0px) + 70px);z-index:60;display:flex;align-items:center;gap:4px;padding:7px 12px 7px 9px;border-radius:999px;border:1px solid rgba(227,189,90,.45);background:rgba(4,14,48,.82);color:#f3d77a;font:600 14px var(--body);cursor:pointer;backdrop-filter:blur(6px);transition:background .15s,transform .15s}
.sr-back:hover{background:rgba(227,189,90,.22);transform:translateX(-2px)}
.sr-back svg{display:block}

/* breadcrumbs / cta / links */
.sr-crumbs{font-family:var(--mono);font-size:13px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;padding-top:28px}
.sr-crumbs button{background:none;border:0;padding:0;color:var(--blue);font-family:inherit;font-size:inherit;cursor:pointer}
.sr-cta,.sr-links{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.sr-links a.chip{text-decoration:none}
.sr-links a.chip,.sr-cta button.chip{font-size:15px;padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}
.sr-cta button.chip.gold{background:var(--gold);color:#07163a;border-color:var(--gold)}
`;
    document.head.appendChild(s);
  }

  function srUpdateTitle(h) {
    try {
      const base = "Tabernacle Study";
      const names = {
        home: "Home", history: "History", walkthrough: "Walkthrough", study: "Study",
        plan: "Walk the Tabernacle", roadmap: "Roadmap", method: "Study Method", camp: "The Camp", stage: "3D Tabernacle",
        "study-heavenly": "Heavenly Pattern", "study-eden": "Eden and the Tabernacle", "study-jesus": "The Tabernacle and Jesus",
        altar: "The Bronze Altar", lampstand: "The Golden Lampstand", story: "Eden to Jesus"
      };
      document.title = names[h] ? `${names[h]} · ${base}` : base;
    } catch (e) {}
  }

  /* ============================================================
     BOOT + EVENTS
     ============================================================ */
  let srLastLang = null;
  function srBoot() {
    srCSS();
    srPatchRender();
    /* make the old guard loops harmless: they check dataset flags that we now set */
    srNavButtons();
    const h = srHash();
    if (!h) { location.replace("#home"); return; }
    if (isKnown(h)) srRender();
    srLastLang = srLang();
  }

  /* run BEFORE the original inline hashchange listener (capture phase) */
  window.addEventListener("hashchange", () => {
    srHasHistory = true;
    setTimeout(() => { srRender(); srNavButtons(); }, 0);
  }, true);

  /* language switches re-call render(); keep our page + labels */
  const en = document.getElementById("lang-en"), tl = document.getElementById("lang-te");
  if (en) en.addEventListener("click", () => setTimeout(() => { srRender(); srNavButtons(); }, 0));
  if (tl) tl.addEventListener("click", () => setTimeout(() => { srRender(); srNavButtons(); }, 0));

  /* safety: if any older module still overwrote #app, restore our page once */
  setInterval(() => {
    const h = srHash() || "home";
    if (!isKnown(h)) return;
    const a = app();
    if (!a) return;
    const lang = srLang();
    if (lang !== srLastLang) { srLastLang = lang; srRender(); srNavButtons(); return; }
    const want = (h === "home" || ORIG_SECTION.test(h)) ? h : (h === "history" || isPG(h)) ? h : isSTUD(h) ? h : "";
    if (want && a.dataset.rt !== want && a.dataset.pg !== want && a.dataset.study !== want) srRender();
  }, 1200);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(srBoot, 30));
  } else setTimeout(srBoot, 30);
  /* the other modules boot at 60/80/120/200/400 ms — re-assert ours last */
  setTimeout(srBoot, 600);

})();
} /* end TABERNACLE_SITE_ROUTER guard */
