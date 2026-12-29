/* ============================================================================
   journey.js — "The Wilderness Journey" animated map for the History page
   ----------------------------------------------------------------------------
   SOURCE OF TRUTH: Numbers 33:1-49 (the 42 stations / "forty-two journeys"),
   cross-checked with Deuteronomy 10:6-7 and Deuteronomy 1:1-2.

   Every stop below is a real camp-site named in the biblical itinerary of
   Numbers 33 — nothing here is invented. Positions on the schematic map are
   approximate (most stations of Numbers 33 have no securely identified
   location; scholars place them somewhere in the Sinai / Negev / Edom-Moab
   corridor). Key places with well-known geography (Rameses in the Nile Delta,
   Mount Sinai, Kadesh-barnea, Mount Hor, Ezion-geber / Elath, Mount Nebo and
   the plains of Moab opposite Jericho) are positioned in their true relative
   positions. A notice on the map states this honestly.

   The animation: a moving camp-fire/pillar-of-cloud marker walks the route
   stop-by-stop; the route line is drawn behind it; each stop's name and the
   Numbers 33 reference is shown live. Timeline scrubber + play/pause + the
   three biblical stages (Year 1: Egypt→Sinai, Years 2-40: the wilderness,
   Year 40: Edom/Moab→the promised land).
   ============================================================================ */
(function () {
  "use strict";

  /* ---------- the real itinerary: Numbers 33 ---------- */
  /* n = station number, id, en, te, ref = Numbers 33 verse, note (what the verse adds) */
  const STATIONS = [
    { n: 0,  id: "rameses",    en: "Rameses",      te: "రామెసేసు",       ref: "Num 33:3-5", note: "Departure on the 15th day of the 1st month — the day after Passover. Israel left Egypt 'in the sight of all the Egyptians'.", teNote: "మొదటి నెల పదిహేనువ రోజు — పస్కా మరునాట — విడిపాటు.", x: 4,  y: 88, stage: 1 },
    { n: 1,  id: "succoth",    en: "Succoth",      te: "సుక్కోతు",        ref: "Num 33:5",   note: "The first camp after leaving Rameses.", teNote: "రామెసేసు నుండి మొదటి వసతి.", x: 18, y: 78, stage: 1 },
    { n: 2,  id: "etham",      en: "Etham",        te: "ఏథాము",          ref: "Num 33:6",   note: "On the edge of the wilderness.", teNote: "అరణ్యపు అంచున", x: 28, y: 66, stage: 1 },
    { n: 3,  id: "pihahiroth", en: "Pi-hahiroth",  te: "పీ హహిరోతు",     ref: "Num 33:7-8", note: "Israel 'turned back' and camped opposite Baal-zephon, near Migdol — before crossing the Sea of Reeds.", teNote: "బాల్ సెఫోనుకు ఎదురుగా, మిగ్దోలు దగ్గర — సముద్రయిపు దాటిక ముందు.", x: 20, y: 52, stage: 1 },
    { n: 4,  id: "marah",      en: "Marah",        te: "మారా",           ref: "Num 33:8",   note: "Crossed through the sea; three days into the Wilderness of Etham. The waters were bitter (Ex 15:23).", teNote: "సముద్రము దాటి మూడు దినములు నడిచిరి; నీళ్ళు చేదు.", x: 34, y: 52, stage: 1, sea: true },
    { n: 5,  id: "elim",       en: "Elim",         te: "ఏలీము",          ref: "Num 33:9",   note: "Twelve springs and seventy palm trees.", teNote: "పన్నెండు ఊటలు, డెబ్భై తాటి చెట్లు.", x: 44, y: 44, stage: 1 },
    { n: 6,  id: "redsea",     en: "By the Red Sea", te: "ఎఱ్ఱము సముద్రము దగ్గర", ref: "Num 33:10", note: "Camped by the Sea of Reeds (Yam Suph).", teNote: "ఎఱ్ఱము సముద్రము ఒడ్డున వసించిరి.", x: 42, y: 60, stage: 1 },
    { n: 7,  id: "sin",        en: "Wilderness of Sin", te: "సీన్ అరణ్యము",  ref: "Num 33:11",  note: "Between Elim and Sinai (Ex 16:1) — the whole congregation murmured for food.", teNote: "ఏలీముకు, సీనాయికి మధ్య — ఆహారము నిమిత్తమైన మండినట్టు.", x: 52, y: 52, stage: 1 },
    { n: 8,  id: "dophkah",    en: "Dophkah",      te: "దోప్కా",         ref: "Num 33:12",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 58, y: 44, stage: 1 },
    { n: 9,  id: "alush",      en: "Alush",        te: "ఆలూషు",         ref: "Num 33:13",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 64, y: 50, stage: 1 },
    { n: 10, id: "rephidim",   en: "Rephidim",     te: "రెపీదీము",       ref: "Num 33:14",  note: "No water to drink (Ex 17:1); Amalek attacked (Ex 17:8).", teNote: "త్రాగుటకు నీళ్ళు లేవు (నిర్గమ 17:1); అమాలేకు యుద్ధము.", x: 70, y: 40, stage: 1 },
    { n: 11, id: "sinai",      en: "Wilderness of Sinai", te: "సీనాయి అరణ్యము", ref: "Num 33:15", note: "Arrived in the third month (Ex 19:1). Here the Law was given and the Tabernacle was erected (Ex 40:17) — nearly a year.", teNote: "మూడవ నెలలో చేరిరి (నిర్గమ 19:1). ఇక్కడ ధర్మశాస్త్రము ఇయ్యబడెను, గుడారము నిర్మించబడెను (నిర్గమ 40:17).", x: 76, y: 46, stage: 1, major: true },

    { n: 12, id: "kibroth",    en: "Kibroth-hattaavah", te: "కిబ్రోత్ హత్తావావహు", ref: "Num 33:16", note: "Left Sinai in the 2nd year, 2nd month, 20th day (Num 10:11). 'Graves of craving' — quail, plague (Num 11:34).", teNote: "రెండవ సంవత్సరము రెండవ నెల పాడు రోజు సీనాయి నుండి బయలుదేరిరి (సంఖ్యా 10:11). 'కాంక్షల సమాధులు'.", x: 70, y: 34, stage: 2 },
    { n: 13, id: "hazeroth",   en: "Hazeroth",     te: "హజేరోతు",       ref: "Num 33:17",  note: "Miriam and Aaron spoke against Moses (Num 12).", teNote: "మిర్యాము మోషేకు విరోధముగా మాటలాడినది (సంఖ్యా 12).", x: 64, y: 26, stage: 2 },
    { n: 14, id: "rithmah",    en: "Rithmah",      te: "రిత్మా",         ref: "Num 33:18",  note: "Rithmah is in the Wilderness of Paran (Num 12:16) — the region of Kadesh-barnea.", teNote: "పారన్ అరణ్యములోనిది (సంఖ్యా 12:16).", x: 56, y: 22, stage: 2 },
    { n: 15, id: "rimmonperez",en: "Rimmon-perez", te: "రిమ్మోన్ పెరేజు",  ref: "Num 33:19",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 48, y: 28, stage: 2 },
    { n: 16, id: "libnah",     en: "Libnah",       te: "లిబ్నా",         ref: "Num 33:20",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 40, y: 22, stage: 2 },
    { n: 17, id: "rissah",     en: "Rissah",       te: "రిస్సా",         ref: "Num 33:21",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 32, y: 30, stage: 2 },
    { n: 18, id: "kehelathah", en: "Kehelathah",   te: "కేహలాతా",       ref: "Num 33:22",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 36, y: 40, stage: 2 },
    { n: 19, id: "shapher",    en: "Mount Shepher", te: "షెఫేరు పర్వతము",   ref: "Num 33:23",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 28, y: 44, stage: 2 },
    { n: 20, id: "haradah",    en: "Haradah",      te: "హరదా",          ref: "Num 33:24",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 34, y: 52, stage: 2 },
    { n: 21, id: "makheloth",  en: "Makheloth",    te: "మఖేలోతు",       ref: "Num 33:25",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 42, y: 46, stage: 2 },
    { n: 22, id: "tahath",     en: "Tahath",       te: "తహతు",          ref: "Num 33:26",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 48, y: 54, stage: 2 },
    { n: 23, id: "terah",      en: "Terah",        te: "తేరా",           ref: "Num 33:27",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 54, y: 60, stage: 2 },
    { n: 24, id: "mithkah",    en: "Mithkah",      te: "మిత్కా",         ref: "Num 33:28",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 60, y: 66, stage: 2 },
    { n: 25, id: "hashmonah",  en: "Hashmonah",    te: "హష్మోనా",       ref: "Num 33:29",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 68, y: 62, stage: 2 },
    { n: 26, id: "moseroth",   en: "Moseroth",     te: "మోసేరోతు",      ref: "Num 33:30",  note: "Moserah (Deut 10:6) — where Aaron died, near Mount Hor.", teNote: "మోసేరా (ద్వితీయోపదేశకాండము 10:6) — అహరోను మరణించిన ప్రదేశము.", x: 58, y: 72, stage: 2 },
    { n: 27, id: "benejaakan", en: "Bene-jaakan",  te: "బెనే యాకాను",    ref: "Num 33:31",  note: "The wells of Bene-jaakan (Deut 10:6); 'Benè-jaakan' = sons of Jaakan.", teNote: "యాకాను కుమారుల ఊటలు (ద్వితీ 10:6).", x: 50, y: 78, stage: 2 },
    { n: 28, id: "horhaggidgad", en: "Hor-haggidgad", te: "హోర్ హగ్గిద్గాదు", ref: "Num 33:32", note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 42, y: 84, stage: 2 },
    { n: 29, id: "jotbathah",  en: "Jotbathah",    te: "యోత్బాతా",      ref: "Num 33:33",  note: "A land of brooks of water (Deut 10:7).", teNote: "నీటి వాగుల దేశము (ద్వితీ 10:7).", x: 48, y: 90, stage: 2 },
    { n: 30, id: "abronah",    en: "Abronah",      te: "అబ్రోనా",       ref: "Num 33:34",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 56, y: 84, stage: 2 },
    { n: 31, id: "eziongeber", en: "Ezion-geber",  te: "ఎస్యోన్ గేబెరు",   ref: "Num 33:35",  note: "On the shore of the Red Sea (Yam Suph), near Elath (1 Kin 9:26).", teNote: "ఎఱ్ఱము సముద్రము ఒడ్డున, ఏలాతు దగ్గర (1 రాజులు 9:26).", x: 64, y: 90, stage: 2 },
    { n: 32, id: "kadesh",     en: "Kadesh (barnea)", te: "కాదేష్ (బార్నేయా)", ref: "Num 33:36", note: "Kadesh in the Wilderness of Zin. Israel stayed here most of the 40 years (Deut 1:19; Num 20:1). Moses struck the rock (Num 20:11).", teNote: "జీన్ అరణ్యములోని కాదేష్. ఇక్కడ నలభై ఏళ్ళలో ఎక్కువ కాలము గడిపిరి (ద్వితీ 1:19).", x: 70, y: 76, stage: 2, major: true },

    { n: 33, id: "mounthor",  en: "Mount Hor",     te: "హోర్ పర్వతము",   ref: "Num 33:37-38", note: "On the outskirts of the land of Edom. Aaron died here on the 1st day of the 5th month, in the 40th year (Num 20:28; 33:38), aged 123.", teNote: "ఏదోము దేశపు అంచిన. 40వ సంవత్సరము 5వ నెల మొదటి రోజు అహరోను ఇక్కడ మరణించెను (సంఖ్యా 20:28).", x: 78, y: 64, stage: 3, major: true },
    { n: 34, id: "zalmonah",  en: "Zalmonah",     te: "జల్మోనా",       ref: "Num 33:41",  note: "King Arad the Canaanite attacked (Num 33:40).", teNote: "కనానీయుల రాజు అరాదు దాడిచేసెను (సంఖ్యా 33:40).", x: 82, y: 56, stage: 3 },
    { n: 35, id: "punon",      en: "Punon",        te: "పూనోను",        ref: "Num 33:42",  note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 86, y: 48, stage: 3 },
    { n: 36, id: "oboth",      en: "Oboth",        te: "ఓబోతు",         ref: "Num 33:43",  note: "Num 21:10-11 — then to Iye-abarim.", teNote: "సంఖ్యా 21:10-11.", x: 80, y: 40, stage: 3 },
    { n: 37, id: "iyeabarim",  en: "Iye-abarim",  te: "ఇయే అబారీము",     ref: "Num 33:44",  note: "On the border of Moab.", teNote: "మోయాబు సరిహద్దున.", x: 84, y: 32, stage: 3 },
    { n: 38, id: "dibongad",  en: "Dibon-gad",    te: "దీబోన్ గాదు",    ref: "Num 33:45",  note: "Num 33:45 also names the camp before it Iyim.", teNote: "33:45లో దీనికి ముందు ఇయీము అని కూడా పేర్కొనబడింది.", x: 88, y: 24, stage: 3 },
    { n: 39, id: "almondiblathaim", en: "Almon-diblathaim", te: "అల్మోన్ దిబ్లాతయీము", ref: "Num 33:46", note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది.", x: 84, y: 18, stage: 3 },
    { n: 40, id: "abarim",    en: "Mountains of Abarim", te: "అబారీము పర్వతములు", ref: "Num 33:47", note: "Facing Nebo.", teNote: "నేబోకు ఎదురుగా.", x: 88, y: 12, stage: 3 },
    { n: 41, id: "plainsmoab", en: "Plains of Moab", te: "మోయాబు మైదానములు",  ref: "Num 33:48-49", note: "By the Jordan, opposite Jericho — the final camp. Moses died on Nebo (Deut 34:1); Israel crossed under Joshua (Josh 3-4).", teNote: "యెర్రీకో ఎదుట యొర్దాను దగ్గర — చివరి వసతి. నేబోపై మోషే మరణించెను (ద్వితీ 34:1).", x: 92, y: 20, stage: 3, major: true }
  ];

  const STAGES = {
    en: [
      { k: 1, title: "Year 1 — Egypt to Sinai", verse: "Ex 12 – Num 10:11", desc: "Passover night, the crossing of the Sea of Reeds, water at Marah and Rephidim, Amalek, and arrival at Sinai in the third month. The Tabernacle was erected here on the first day of the second year." },
      { k: 2, title: "Years 2–40 — the wilderness wanderings", verse: "Num 33:16-36", desc: "From Sinai through Paran to Kadesh-barnea. Israel refused to enter the land (Num 13-14) and 'wandered in the wilderness forty years' (Num 32:13). The itinerary of Numbers 33 names every camp." },
      { k: 3, title: "Year 40 — Edom and Moab to the promised land", verse: "Num 33:37-49", desc: "Around Edom; Aaron died on Mount Hor in the 40th year; past the Zered and Arnon, to the plains of Moab by the Jordan opposite Jericho." }
    ],
    te: [
      { k: 1, title: "మొదటి సంవత్సరము — ఐగుప్తు నుండి సీనాయి", verse: "నిర్గమ 12 – సంఖ్యా 10:11", desc: "పస్కా రాత్రి, సముద్రము దాటడము, మారా మరియు రెపీదీములో నీళ్ళు, అమాలేకు, మూడవ నెలలో సీనాయికి రాక. రెండవ సంవత్సరము మొదటి రోజు ఇక్కడ గుడారము నిలువబడెను." },
      { k: 2, title: "2–40 సంవత్సరములు — అరణ్యమందు సంచారము", verse: "సంఖ్యా 33:16-36", desc: "సీనాయి నుండి పారన్ గుండా కాదేష్ బార్నేయాకు. ఇశ్రయేలు దేశము ప్రవేశింపక నలభై ఏళ్ళు అరణ్యమందు సంచరించిరి (సంఖ్యా 14:33-34)." },
      { k: 3, title: "40వ సంవత్సరము — ఏదోము, మోయాబు నుండి వాగ్దాన దేశము", verse: "సంఖ్యా 33:37-49", desc: "ఏదోము చుట్టూ; 40వ సంవత్సరములో హోర్ పర్వతముపై అహరోను మరణించెను; జెరేదు, అర్నోను దాటి యెర్రీకో ఎదుట మోయాబు మైదానములకు." }
    ]
  };

  /* ---------- i18n helper (follows the site's LANG switch) ---------- */
  const isTE = () => (typeof LANG !== "undefined" && LANG === "te");
  const L = (en, te) => (isTE() ? te : en);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- build the SVG route path ---------- */
  function routePath() {
    let d = "";
    STATIONS.forEach((s, i) => {
      const x = s.x, y = s.y;
      if (i === 0) { d += `M ${x} ${y}`; return; }
      const p = STATIONS[i - 1];
      /* gentle curve between stations, shifted towards the sea on the sea-crossing leg */
      const mx = (p.x + x) / 2, my = (p.y + y) / 2;
      const dx = x - p.x, dy = y - p.y;
      const bend = (i % 2 ? 1 : -1) * Math.min(4, Math.hypot(dx, dy) * 0.25);
      const cx = mx - dy / (Math.hypot(dx, dy) || 1) * bend;
      const cy = my + dx / (Math.hypot(dx, dy) || 1) * bend;
      d += ` Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x} ${y}`;
    });
    return d;
  }

  /* ---------- CSS ---------- */
  const CSS = `
.journey{position:relative;margin:34px 0 10px;border:1px solid var(--line,rgba(217,181,74,.35));border-radius:16px;overflow:hidden;background:#0b1a3a;color:#efe9d8;box-shadow:0 18px 60px rgba(0,0,0,.45)}
.journey *{box-sizing:border-box}
.jr-stage{position:relative;padding:18px 18px 8px}
.jr-stage svg{width:100%;height:auto;display:block;aspect-ratio:1.35;overflow:visible}
.jr-legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 10px;font-family:var(--mono,monospace);font-size:11.5px;letter-spacing:.06em;color:#e6d8a8;align-items:center}
.jr-legend i{display:inline-block;width:14px;height:3px;border-radius:2px;background:#d9b54a;margin-right:6px;vertical-align:middle}
.jr-legend i.cl{background:#6fb1ff}
.jr-legend i.ln{background:rgba(230,216,168,.4);height:1px}
.jr-legend span{display:inline-flex;align-items:center;gap:4px}
.jr-legend b{color:#fff;font-weight:600}
.jr-legend .jr-live{margin-left:auto;color:#ffd77a;font-weight:600;letter-spacing:.04em}
.jr-legend .jr-live.te{font-family:var(--te,var(--body));font-size:14px;letter-spacing:0}
.jr-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;border-top:1px solid rgba(217,181,74,.25);background:rgba(5,12,30,.55)}
.jr-btn{font:inherit;font-size:14px;padding:8px 14px;border-radius:999px;border:1px solid rgba(217,181,74,.5);background:rgba(217,181,74,.08);color:#efe9d8;cursor:pointer;transition:background .2s}
.jr-btn:hover{background:rgba(217,181,74,.22)}
.jr-btn.primary{background:#d9b54a;color:#1b1408;border-color:#d9b54a;font-weight:600}
.jr-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}
.jr-scrub{flex:1 1 220px;display:flex;align-items:center;gap:8px;min-width:180px}
.jr-scrub input[type=range]{flex:1;accent-color:#d9b54a;cursor:pointer}
.jr-scrub .mono{font-family:var(--mono,monospace);font-size:12px;color:#e6d8a8;white-space:nowrap}
.jr-readout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:14px;padding:14px 16px;border-top:1px solid rgba(217,181,74,.25);background:linear-gradient(180deg,rgba(217,181,74,.06),transparent)}
.jr-readout .num{font-family:var(--mono,monospace);font-size:12px;letter-spacing:.14em;color:#d9b54a;text-transform:uppercase}
.jr-readout .name{font-family:var(--display,serif);font-size:22px;line-height:1.2;color:#ffd77a;margin:4px 0}
.jr-readout .ref{display:inline-block;font-family:var(--mono,monospace);font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid rgba(111,177,255,.6);color:#bcd6ff}
.jr-readout .note{margin-top:6px;font-size:15px;line-height:1.55;color:#efe9d8}
.jr-stages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:14px 16px 16px;border-top:1px solid rgba(217,181,74,.25)}
.jr-stage-card{border:1px solid rgba(217,181,74,.3);border-radius:10px;padding:10px 12px;background:rgba(255,255,255,.03);cursor:pointer;transition:border-color .25s,background .25s}
.jr-stage-card.on{border-color:#d9b54a;background:rgba(217,181,74,.12)}
.jr-stage-card .k{font-family:var(--mono,monospace);font-size:11px;letter-spacing:.14em;color:#6fb1ff;text-transform:uppercase}
.jr-stage-card .t{font-family:var(--display,serif);font-size:16px;color:#efe9d8;margin:4px 0}
.jr-stage-card .v{font-family:var(--mono,monospace);font-size:11px;color:#d9b54a}
.jr-stage-card .d{font-size:12.5px;line-height:1.5;color:#c8c0a8;margin-top:6px}
.jr-note{font-size:12.5px;line-height:1.5;color:#b8b09a;padding:10px 16px 14px;border-top:1px dashed rgba(217,181,74,.3)}
.jr-note a{color:#6fb1ff}
@media (max-width:720px){.jr-readout{grid-template-columns:1fr}.jr-stages{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.jr-traveler{transition:none!important}}
  `;

  /* ---------- markup ---------- */
  function markup() {
    const te = isTE();
    const path = routePath();
    const stops = STATIONS.map((s) => `
      <g class="jr-stop" data-n="${s.n}" transform="translate(${s.x} ${s.y})" tabindex="0" role="button" aria-label="${esc(s.en)} — ${esc(s.ref)}">
        <circle class="jr-hit" r="3.2" fill="transparent"/>
        <circle class="jr-ring" r="${s.major ? 1.6 : 1.0}" fill="none" stroke="rgba(255,215,122,.55)" stroke-width=".28"/>
        <circle class="jr-dot" r="${s.major ? 0.9 : 0.55}" fill="${s.major ? "#ffd77a" : "#e6d8a8"}"/>
      </g>`).join("");

    const stageCards = STAGES[te ? "te" : "en"].map((st) => `
      <div class="jr-stage-card" data-stage="${st.k}" tabindex="0" role="button">
        <div class="k">${L("Stage", "దశ")} ${st.k}</div>
        <div class="t">${esc(st.title)}</div>
        <div class="v">${esc(st.verse)}</div>
        <div class="d">${esc(st.desc)}</div>
      </div>`).join("");

    return `
<section class="journey" id="journey" aria-label="${esc(L("The Wilderness Journey — Numbers 33", "అరణ్యమందు ప్రయాణము — సంఖ్యాకలు 33"))}">
  <div class="jr-stage">
    <div class="jr-legend">
      <span><i></i>${esc(L("Route walked so far", "ఇప్పటికి నడిచిన మార్గము"))}</span>
      <span><i class="cl"></i>${esc(L("Sea of Reeds (Yam Suph)", "ఎఱ్ఱము సముద్రము"))}</span>
      <span><i class="ln"></i>${esc(L("Full itinerary — Num 33", "పూర్ణ యాత్ర — సంఖ్యా 33"))}</span>
      <span class="jr-live" id="jr-live"></span>
    </div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="jr-sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0d3b6e"/><stop offset="1" stop-color="#1b5fa6"/>
        </linearGradient>
        <radialGradient id="jr-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="rgba(255,244,200,.95)"/><stop offset=".4" stop-color="rgba(255,190,90,.5)"/><stop offset="1" stop-color="rgba(255,150,40,0)"/>
        </radialGradient>
        <pattern id="jr-sand" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#c9a96a"/><circle cx="1" cy="1" r=".25" fill="rgba(120,90,40,.35)"/><circle cx="3" cy="3" r=".2" fill="rgba(120,90,40,.3)"/>
        </pattern>
        <filter id="jr-soft"><feGaussianBlur stdDeviation=".35"/></filter>
      </defs>

      <!-- land: the Sinai / Negev / Edom-Moab corridor, drawn schematically -->
      <rect x="0" y="0" width="100" height="100" fill="url(#jr-sand)"/>
      <!-- Sea of Reeds (Gulf of Suez / Red Sea) along the south-west & south -->
      <path d="M 0 100 L 0 62 Q 10 60 18 62 Q 30 66 38 78 Q 44 88 48 100 Z" fill="url(#jr-sea)" opacity=".92"/>
      <!-- Gulf of Aqaba / Yam Suph arm reaching up to Ezion-geber -->
      <path d="M 48 100 Q 50 92 58 88 Q 66 84 70 90 Q 72 95 68 100 Z" fill="url(#jr-sea)" opacity=".9"/>
      <!-- Mediterranean hint at the north-west (Egypt's coast) -->
      <path d="M 0 0 H 40 Q 38 6 30 8 Q 18 10 0 8 Z" fill="url(#jr-sea)" opacity=".35"/>
      <!-- River Jordan at the east end -->
      <path d="M 93 4 Q 91 12 92 20 Q 93 30 90 38" fill="none" stroke="#6fb1ff" stroke-width=".7" stroke-linecap="round" opacity=".8"/>
      <!-- Dead Sea -->
      <ellipse cx="95" cy="30" rx="3.2" ry="7" fill="url(#jr-sea)" opacity=".9"/>

      <!-- region labels (true relative geography) -->
      <g font-family="var(--mono,monospace)" font-size="2.3" fill="rgba(40,28,10,.72)" letter-spacing=".08em">
        <text x="6" y="14">EGYPT · GOSHEN</text>
        <text x="46" y="30">WILDERNESS OF PARAN</text>
        <text x="30" y="70">SINAI PENINSULA</text>
        <text x="74" y="52">EDOM</text>
        <text x="84" y="10">MOAB</text>
        <text x="8" y="86" fill="rgba(210,230,255,.85)">NILE DELTA / RAAMSES</text>
        <text x="12" y="90" fill="rgba(210,230,255,.85)">→ SEA OF REEDS</text>
      </g>
      <!-- Nile delta hint -->
      <path d="M 2 92 Q 6 86 10 92 M 4 94 Q 8 88 12 94" fill="none" stroke="#6fb1ff" stroke-width=".35" opacity=".6"/>

      <!-- full itinerary (faint dashed line) -->
      <path id="jr-full" d="${path}" fill="none" stroke="rgba(230,216,168,.35)" stroke-width=".45" stroke-dasharray="1.6 1.6"/>
      <!-- walked portion (gold, drawn behind the traveller) -->
      <path id="jr-walked" d="${path}" fill="none" stroke="#d9b54a" stroke-width="1.0" stroke-linecap="round" stroke-dasharray="0 99999"/>
      <!-- sea-crossing segment (blue) -->
      <path id="jr-seacross" d="M ${STATIONS[3].x} ${STATIONS[3].y} Q 28 50 ${STATIONS[4].x} ${STATIONS[4].y}" fill="none" stroke="#6fb1ff" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="0 99999" opacity="0"/>

      <!-- stations -->
      ${stops}

      <!-- traveller: pillar of cloud by day / fire by night, with the camp -->
      <g id="jr-traveller" class="jr-traveler" style="transition:transform .6s cubic-bezier(.4,0,.2,1)">
        <circle r="4.5" fill="url(#jr-glow)" opacity=".75"/>
        <path d="M -1.1 1.6 Q -1.4 -2.4 0 -3.6 Q 1.4 -2.4 1.1 1.6 Z" fill="#ffd77a"/>
        <path d="M -.5 1.6 Q -.7 -.6 0 -1.5 Q .7 -.6 .5 1.6 Z" fill="#ff8a2a"/>
        <path d="M -2.2 2.6 L 2.2 2.6 L 0 -.4 Z" fill="#efe9d8" opacity=".85"/>
        <path d="M -2.2 2.6 L 0 -.4 L 0 2.6 Z" fill="#c9a43a"/>
      </g>
      <text id="jr-label" x="0" y="0" font-size="2.8" font-family="var(--display,serif)" fill="#fff7dd" text-anchor="middle" style="paint-order:stroke;stroke:rgba(20,20,10,.85);stroke-width:.8px"></text>
    </svg>
  </div>

  <div class="jr-controls">
    <button class="jr-btn primary" id="jr-play" aria-pressed="false">${esc(L("▶ Play the journey", "▶ ప్రయాణము ప్రారంభించు"))}</button>
    <button class="jr-btn" id="jr-prev" aria-label="${esc(L("Previous station", "మునుపటి వసతి"))}">←</button>
    <button class="jr-btn" id="jr-next" aria-label="${esc(L("Next station", "తరువాత వసతి"))}">→</button>
    <div class="jr-scrub">
      <span class="mono" id="jr-count">1 / ${STATIONS.length}</span>
      <input type="range" id="jr-range" min="0" max="${STATIONS.length - 1}" value="0" step="1" aria-label="${esc(L("Journey progress", "ప్రయాణ పురోగతి"))}">
    </div>
  </div>

  <div class="jr-readout" id="jr-readout" aria-live="polite"></div>

  <div class="jr-stages">${stageCards}</div>

  <div class="jr-note">
    ${esc(L("About this map: the forty-two stations are exactly those of Numbers 33:3-49, with Deuteronomy 10:6-7. Only a few sites (Rameses, Mount Sinai, Kadesh-barnea, Mount Hor, Ezion-geber, Mount Nebo and the plains of Moab) have well-established locations; the rest are placed schematically along the Sinai → Paran → Kadesh → Edom → Moab corridor, which is the route the Bible itself gives. Numbers 33 itself is the earliest written itinerary of this journey — Moses recorded each stage 'at the command of the LORD' (Num 33:2).",
             "ఈ పటము గురించి: 42 వసతులు సంఖ్యాకలు 33:3-49 మరియు ద్వితీయోపదేశకాండము 10:6-7 లోనివే. కొన్ని చోట్ల మాత్రమే (రామెసేసు, సీనాయి, కాదేష్ బార్నేయా, హోర్ పర్వతము, ఎస్యోన్ గేబెరు, నేబో, మోయాబు మైదానములు) స్థానములు ఖచ్చితరించబడినవి; మిగతవి సీనాయి → పారన్ → కాదేష్ → ఏదోము → మోయాబు మార్గమందు స్థూలముగా చూపబడినవి. సంఖ్యాకలు 33 ఈ ప్రయాణము యొక్క అతి పురాతన లిఖిత యాత్రావివరణ — మోషే యెహోవా ఆజ్ఞచేత వ్రాసియుండెను (సంఖ్యా 33:2)."))}
  </div>
</section>`;
  }

  /* ---------- runtime ---------- */
  function ptAt(pathEl, frac) {
    /* point on the path at a given length fraction */
    const len = pathEl.getTotalLength();
    return pathEl.getPointAtLength(len * frac);
  }

  function mount(root) {
    if (!root || document.getElementById("journey")) return;

    /* insert the journey section at the top of the history page body, right after the page head */
    const head = root.querySelector(".view-head");
    let host = head ? head.parentElement : null;
    if (!host) {
      /* fall back: history body root */
      host = root.querySelector(".wrap") || root;
    }
    /* the view-head is inside a .wrap — we insert a new sibling after that wrapper */
    const wrap = head ? head.closest(".wrap") : null;
    const holder = document.createElement("div");
    holder.className = "wrap";
    holder.innerHTML = markup();
    const section = holder.firstElementChild;
    if (wrap && wrap.parentElement) wrap.parentElement.insertBefore(section, wrap.nextSibling);
    else (host || root).prepend(section);

    injectCSS();
    wire(section);
  }

  function injectCSS() {
    if (document.getElementById("jr-css")) return;
    const st = document.createElement("style");
    st.id = "jr-css";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function wire(section) {
    const full = section.querySelector("#jr-full");
    const walked = section.querySelector("#jr-walked");
    const seacross = section.querySelector("#jr-seacross");
    const traveller = section.querySelector("#jr-traveller");
    const label = section.querySelector("#jr-label");
    const live = section.querySelector("#jr-live");
    const readout = section.querySelector("#jr-readout");
    const range = section.querySelector("#jr-range");
    const count = section.querySelector("#jr-count");
    const playBtn = section.querySelector("#jr-play");
    const cards = Array.from(section.querySelectorAll(".jr-stage-card"));
    const stops = Array.from(section.querySelectorAll(".jr-stop"));
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const total = full.getTotalLength();
    /* the path passes through every station in order; find its length-fraction for each station */
    const fractions = STATIONS.map((s) => {
      /* sample to find closest point on path to the station */
      let best = 0, bd = 1e9;
      for (let f = 0; f <= 1.0001; f += 0.002) {
        const p = full.getPointAtLength(total * f);
        const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
        if (d < bd) { bd = d; best = f; }
      }
      return best;
    });
    /* sea crossing fraction */
    const seaStart = fractions[3], seaEnd = fractions[4];

    let idx = 0;
    let timer = null;
    let playing = false;
    const DWELL = 1500; /* ms per station */

    function readoutHTML(s) {
      const note = isTE() ? (s.teNote || s.note) : s.note;
      return `
        <div>
          <div class="num">${esc(L("Station", "వసతి"))} ${s.n + 1} / ${STATIONS.length} · ${esc(L("Stage", "దశ"))} ${s.stage}</div>
          <div class="name">${esc(isTE() ? s.te : s.en)}</div>
          <span class="ref">${esc(s.ref)}</span>
        </div>
        <div><div class="note">${esc(note)}</div></div>`;
    }

    function render() {
      const s = STATIONS[idx];
      const f = fractions[idx];
      walked.setAttribute("stroke-dasharray", `${(total * f).toFixed(2)} 99999`);
      const sl = Math.max(0, Math.min(f, seaEnd) - seaStart);
      seacross.setAttribute("stroke-dasharray", `${(total * sl).toFixed(2)} 99999`);
      seacross.setAttribute("opacity", f > seaStart ? "1" : "0");
      traveller.setAttribute("transform", `translate(${s.x} ${s.y})`);
      label.setAttribute("x", s.x);
      label.setAttribute("y", s.y - 4.2);
      label.textContent = (idx + 1) + " · " + (isTE() ? s.te : s.en);
      /* keep label inside the viewbox */
      const lx = Math.max(8, Math.min(92, s.x));
      label.setAttribute("x", lx);
      range.value = String(idx);
      count.textContent = `${idx + 1} / ${STATIONS.length}`;
      readout.innerHTML = readoutHTML(s);
      const stg = STAGES[isTE() ? "te" : "en"].find((x) => x.k === s.stage);
      live.textContent = stg ? stg.title : "";
      live.classList.toggle("te", isTE());
      cards.forEach((c) => c.classList.toggle("on", Number(c.dataset.stage) === s.stage));
      stops.forEach((el) => el.classList.toggle("on", Number(el.dataset.n) === s.n));
    }

    function go(i) {
      idx = Math.max(0, Math.min(STATIONS.length - 1, i));
      render();
    }

    function tick() {
      if (idx >= STATIONS.length - 1) { stop(); return; }
      go(idx + 1);
    }

    function start() {
      if (idx >= STATIONS.length - 1) go(0);
      playing = true;
      playBtn.textContent = L("❚❚ Pause", "❚❚ ఆపు");
      playBtn.setAttribute("aria-pressed", "true");
      timer = setInterval(tick, reduce ? 1200 : DWELL);
    }
    function stop() {
      playing = false;
      playBtn.textContent = L("▶ Play the journey", "▶ ప్రయాణము ప్రారంభించు");
      playBtn.setAttribute("aria-pressed", "false");
      if (timer) { clearInterval(timer); timer = null; }
    }

    playBtn.addEventListener("click", () => (playing ? stop() : start()));
    section.querySelector("#jr-prev").addEventListener("click", () => { stop(); go(idx - 1); });
    section.querySelector("#jr-next").addEventListener("click", () => { stop(); go(idx + 1); });
    range.addEventListener("input", () => { stop(); go(Number(range.value)); });
    cards.forEach((c) => {
      const act = () => {
        stop();
        const k = Number(c.dataset.stage);
        const first = STATIONS.findIndex((s) => s.stage === k);
        go(first < 0 ? 0 : first);
      };
      c.addEventListener("click", act);
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
    });
    stops.forEach((el) => {
      const act = () => { stop(); go(Number(el.dataset.n)); };
      el.addEventListener("click", act);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); act(); } });
    });

    /* auto-start when the map scrolls into view (once) */
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { start(); io.disconnect(); }
        });
      }, { threshold: 0.45 });
      io.observe(section);
    }

    /* rebuild readout when the language changes (site re-renders the page, so this is a safety net) */
    render();
  }

  /* ---------- hook into the site router ----------
     srRender() is closure-scoped inside site-router.js, so instead of wrapping it we
     watch #app: whenever the History page is (re)rendered, mount the journey map. */
  let queued = false;
  function onAppChange() {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      mountNow();
    }, 0);
  }

  function observe() {
    const app = document.getElementById("app");
    if (!app || app.__jrObserved) return;
    app.__jrObserved = true;
    if (typeof MutationObserver === "function") {
      new MutationObserver(onAppChange).observe(app, { childList: true, subtree: true });
    }
    onAppChange();
  }

  function mountNow() {
    try {
      const app = document.getElementById("app");
      if (!app || document.getElementById("journey")) return;
      const hash = (location.hash || "").replace(/^#\/?/, "");
      const isHistory = app.dataset.pg === "history" || /(^|\/)history$/.test(hash) || hash === "history";
      if (isHistory) mount(app);
    } catch (e) { /* never break the site */ }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(observe, 60));
  } else {
    setTimeout(observe, 60);
  }
  window.addEventListener("hashchange", () => setTimeout(mountNow, 80));
})();
