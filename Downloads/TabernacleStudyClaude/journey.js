/* ============================================================================
   journey.js — "The Wilderness Journey" animated map for the History page
   ----------------------------------------------------------------------------
   YouTube-style player.

   • The whole map is shown first with a big play button in the middle.
   • Nothing moves until the user presses play.
   • Pressing play starts the animation and takes the player full screen
     (like a video); a minimise button, the ESC key and the F key leave or
     toggle full screen.
   • Instead of a timestamp, the bottom bar is the STATION LINE 0–42:
     every station number is written on the line and it stays visible all the
     time, even when the animation is paused or not started.
   • Under the line: the current station text (departure on the 15th day of
     the 1st month, the bitter waters of Marah, etc.).
   • Right-hand column, top to bottom:
       1. Route so far · Sea of Reeds (Yam Suph) · Full itinerary — Num 33
       2. The year (Year 1 — Egypt to Sinai / Years 2–40 / Year 40)
       3. Station 10 / 42 · Stage 1 — name — Num 33:13
       4. Information about the current stage

   SOURCE OF TRUTH: Numbers 33:1-49 (42 journeys), cross-checked with
   Deuteronomy 1:1-3; 10:6-7; Exodus 12; Numbers 10:11-12; 20:1; 33:38.
   Every stop below is a camp-site named in Numbers 33 — nothing is invented.

   Years (the Bible's own reckoning):
     Year 1     Exodus (Ex 12) → Sinai (3rd month, Ex 19:1); Tabernacle
                erected 1st day of the 2nd year (Ex 40:17).
     Year 2     Leave Sinai 20th day of the 2nd month (Num 10:11); Kadesh
                and the spies (Num 13-14) → 40 years of wandering begin.
     Year 40    Miriam dies at Kadesh, 1st month (Num 20:1); Aaron dies on
                Mount Hor, 1st day of the 5th month (Num 33:38); Israel
                reaches the plains of Moab; Moses speaks on the 1st day of
                the 11th month of the 40th year (Deut 1:3).
   ============================================================================ */
(function () {
  "use strict";

  /* ---------- the real itinerary: Numbers 33 (stations 0–42) ---------- */
  /* n = station number, en/te = name, ref = verse, note = what the verse says, x/y = map, stage 1-3 */
  const STATIONS = [
    { n: 0,  id: "rameses",    en: "Rameses",            te: "రామెసేసు",          ref: "Num 33:3-5",   x: 4,  y: 88, stage: 1,
      note: "Departure on the 15th day of the 1st month — the day after Passover. Israel left Egypt 'in the sight of all the Egyptians'.", teNote: "మొదటి నెల పదిహేనువ రోజు — పస్కా మరునాట — విడిపాటు. ఐగుప్తీయులదృష్టికి ఇశ్రాయేలు బయలుదేరెను." },
    { n: 1,  id: "succoth",    en: "Succoth",            te: "సుక్కోతు",         ref: "Num 33:5-6",   x: 18, y: 78, stage: 1,
      note: "The first camp after leaving Rameses.", teNote: "రామెసేసు నుండి మొదటి వసతి." },
    { n: 2,  id: "etham",      en: "Etham",              te: "ఏథాము",            ref: "Num 33:6",     x: 28, y: 66, stage: 1,
      note: "On the edge of the wilderness.", teNote: "అరణ్యపు అంచున." },
    { n: 3,  id: "pihahiroth", en: "Pi-hahiroth",        te: "పీ హహిరోతు",        ref: "Num 33:7-8",   x: 20, y: 52, stage: 1,
      note: "Israel 'turned back' and camped opposite Baal-zephon, near Migdol — before crossing the Sea of Reeds.", teNote: "బాల్ సెఫోనుకు ఎదురుగా, మిగ్దోలు దగ్గర — సముద్రము దాటిక ముందు." },
    { n: 4,  id: "marah",      en: "Marah",              te: "మారా",             ref: "Num 33:8",     x: 34, y: 52, stage: 1, sea: true,
      note: "Crossed through the sea; three days into the Wilderness of Etham. The waters were bitter (Ex 15:23).", teNote: "సముద్రము దాటి మూడు దినములు ఏథాము అరణ్యమందు నడిచిరి; నీళ్ళు చేదు (నిర్గమ 15:23)." },
    { n: 5,  id: "elim",       en: "Elim",               te: "ఏలీము",           ref: "Num 33:9",     x: 44, y: 44, stage: 1,
      note: "Twelve springs and seventy palm trees.", teNote: "పన్నెండు ఊటలు, డెబ్భై తాటి చెట్లు." },
    { n: 6,  id: "redsea",     en: "By the Red Sea",     te: "ఎఱ్ఱము సముద్రము దగ్గర", ref: "Num 33:10-11", x: 42, y: 60, stage: 1,
      note: "Camped by the Sea of Reeds (Yam Suph).", teNote: "ఎఱ్ఱము సముద్రము (యమ్ సూఫు) ఒడ్డున వసించిరి." },
    { n: 7,  id: "sin",        en: "Wilderness of Sin",  te: "సీన్ అరణ్యము",       ref: "Num 33:12",    x: 52, y: 52, stage: 1,
      note: "Between Elim and Sinai (Ex 16:1) — the whole congregation murmured for food.", teNote: "ఏలీముకు, సీనాయికి మధ్య — ఆహారము నిమిత్తమైన మండినట్టు (నిర్గమ 16:1)." },
    { n: 8,  id: "dophkah",    en: "Dophkah",            te: "దోప్కా",           ref: "Num 33:12-13", x: 58, y: 44, stage: 1,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 9,  id: "alush",      en: "Alush",              te: "ఆలూషు",           ref: "Num 33:13",    x: 64, y: 50, stage: 1,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 10, id: "rephidim",   en: "Rephidim",           te: "రెపీదీము",          ref: "Num 33:14",    x: 70, y: 40, stage: 1,
      note: "No water to drink (Ex 17:1); Amalek attacked (Ex 17:8).", teNote: "త్రాగుటకు నీళ్ళు లేవు (నిర్గమ 17:1); అమాలేకు యుద్ధము (నిర్గమ 17:8)." },
    { n: 11, id: "sinai",      en: "Wilderness of Sinai", te: "సీనాయి అరణ్యము",    ref: "Num 33:15-16", x: 76, y: 46, stage: 1, major: true,
      note: "Arrived in the third month of the first year (Ex 19:1). The Law was given and the Tabernacle was erected on the 1st day of the 2nd year (Ex 40:17). Israel camped here almost a year, and left on the 20th day of the 2nd month of the 2nd year (Num 10:11).", teNote: "మొదటి సంవత్సరము మూడవ నెలలో చేరిరి (నిర్గమ 19:1). ధర్మశాస్త్రము ఇయ్యబడెను; రెండవ సంవత్సరము మొదటి నెల మొదటి రోజు గుడారము నిలువబడెను (నిర్గమ 40:17). రెండవ సంవత్సరము రెండవ నెల పాడు రోజు బయలుదేరిరి (సంఖ్యా 10:11)." },
    { n: 12, id: "kibroth",    en: "Kibroth-hattaavah",  te: "కిబ్రోత్ హత్తావావహు", ref: "Num 33:16-17", x: 70, y: 34, stage: 2,
      note: "Left Sinai in the 2nd year, 2nd month, 20th day (Num 10:11). 'Graves of craving' — quail, plague (Num 11:34).", teNote: "రెండవ సంవత్సరము రెండవ నెల పాడు రోజు సీనాయి నుండి బయలుదేరిరి (సంఖ్యా 10:11). 'కాంక్షల సమాధులు' — క్వయిలు, విపత్తు (సంఖ్యా 11:34)." },
    { n: 13, id: "hazeroth",   en: "Hazeroth",           te: "హజేరోతు",          ref: "Num 33:17-18", x: 64, y: 26, stage: 2,
      note: "Miriam and Aaron spoke against Moses (Num 12).", teNote: "మిర్యాము మోషేకు విరోధముగా మాటలాడినది (సంఖ్యా 12)." },
    { n: 14, id: "rithmah",    en: "Rithmah",            te: "రిత్మా",           ref: "Num 33:18-19", x: 56, y: 22, stage: 2,
      note: "Rithmah is in the Wilderness of Paran (Num 12:16) — the region of Kadesh-barnea, reached in the 2nd year.", teNote: "పారన్ అరణ్యములోనిది (సంఖ్యా 12:16) — కాదేష్ బార్నేయా ప్రదేశము; రెండవ సంవత్సరములో చేరిరి." },
    { n: 15, id: "rimmonperez", en: "Rimmon-perez",       te: "రిమ్మోన్ పెరేజు",     ref: "Num 33:19-20", x: 48, y: 28, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 16, id: "libnah",     en: "Libnah",             te: "లిబ్నా",          ref: "Num 33:20-21", x: 40, y: 22, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 17, id: "rissah",     en: "Rissah",             te: "రిస్సా",          ref: "Num 33:21-22", x: 32, y: 30, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 18, id: "kehelathah", en: "Kehelathah",         te: "కేహలాతా",         ref: "Num 33:22-23", x: 36, y: 40, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 19, id: "shapher",    en: "Mount Shepher",       te: "షెఫేరు పర్వతము",     ref: "Num 33:23-24", x: 28, y: 44, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 20, id: "haradah",    en: "Haradah",            te: "హరదా",           ref: "Num 33:24-25", x: 34, y: 52, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 21, id: "makheloth",  en: "Makheloth",          te: "మఖేలోతు",         ref: "Num 33:25-26", x: 42, y: 46, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 22, id: "tahath",     en: "Tahath",             te: "తహతు",           ref: "Num 33:26-27", x: 48, y: 54, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 23, id: "terah",      en: "Terah",              te: "తేరా",           ref: "Num 33:27-28", x: 54, y: 60, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 24, id: "mithkah",    en: "Mithkah",            te: "మిత్కా",          ref: "Num 33:28-29", x: 60, y: 66, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 25, id: "hashmonah",  en: "Hashmonah",          te: "హష్మోనా",        ref: "Num 33:29-30", x: 68, y: 62, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 26, id: "moseroth",   en: "Moseroth",           te: "మోసేరోతు",        ref: "Num 33:30-31", x: 58, y: 72, stage: 2,
      note: "Moserah (Deut 10:6) — where Aaron died, near Mount Hor, in the 40th year.", teNote: "మోసేరా (ద్వితీయోపదేశకాండము 10:6) — హోర్ పర్వతము దగ్గర, అహరోను మరణించిన ప్రదేశము; 40వ సంవత్సరము." },
    { n: 27, id: "benejaakan", en: "Bene-jaakan",        te: "బెనే యాకాను",       ref: "Num 33:31-32", x: 50, y: 78, stage: 2,
      note: "The wells of Bene-jaakan (Deut 10:6); 'Bene-jaakan' = sons of Jaakan.", teNote: "యాకాను కుమారుల ఊటలు (ద్వితీ 10:6)." },
    { n: 28, id: "horhaggidgad", en: "Hor-haggidgad",     te: "హోర్ హగ్గిద్గాదు",     ref: "Num 33:32-33", x: 42, y: 84, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 29, id: "jotbathah",  en: "Jotbathah",          te: "యోత్బాతా",        ref: "Num 33:33-34", x: 48, y: 90, stage: 2,
      note: "A land of brooks of water (Deut 10:7).", teNote: "నీటి వాగుల దేశము (ద్వితీ 10:7)." },
    { n: 30, id: "abronah",    en: "Abronah",            te: "అబ్రోనా",         ref: "Num 33:34-35", x: 56, y: 84, stage: 2,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 31, id: "eziongeber", en: "Ezion-geber",         te: "ఎస్యోన్ గేబెరు",     ref: "Num 33:35-36", x: 64, y: 90, stage: 2,
      note: "On the shore of the Red Sea (Yam Suph), near Elath (1 Kin 9:26).", teNote: "ఎఱ్ఱము సముద్రము ఒడ్డున, ఏలాతు దగ్గర (1 రాజులు 9:26)." },
    { n: 32, id: "kadesh",     en: "Kadesh-barnea",      te: "కాదేష్ బార్నేయా",     ref: "Num 33:36-37", x: 70, y: 76, stage: 2, major: true,
      note: "Kadesh in the Wilderness of Zin. Israel stayed here most of the 40 years (Deut 1:19; Num 20:1). Miriam died here in the 1st month of the 40th year; Moses struck the rock (Num 20:11).", teNote: "జీన్ అరణ్యములోని కాదేష్. ఇక్కడ నలభై ఏళ్ళలో ఎక్కువ కాలము గడిపిరి (ద్వితీ 1:19). 40వ సంవత్సరము మొదటి నెలలో మిర్యాము ఇక్కడ మరణించెను; మోషే బండను కొట్టెను (సంఖ్యా 20:11)." },

    { n: 33, id: "mounthor",  en: "Mount Hor",           te: "హోర్ పర్వతము",     ref: "Num 33:37-40", x: 78, y: 64, stage: 3, major: true,
      note: "On the outskirts of the land of Edom. Aaron died here on the 1st day of the 5th month, in the 40th year (Num 20:28; 33:38), aged 123. King Arad the Canaanite attacked while Israel was on the way (Num 21:1; 33:40).", teNote: "ఏదోము దేశపు అంచిన. 40వ సంవత్సరము 5వ నెల మొదటి రోజు అహరోను ఇక్కడ మరణించెను (సంఖ్యా 20:28), వయస్సు 123. దారిలో కనానీయుల రాజు అరాదు దాడి చేసెను (సంఖ్యా 21:1)." },
    { n: 34, id: "zalmonah",  en: "Zalmonah",            te: "జల్మోనా",         ref: "Num 33:41",    x: 82, y: 56, stage: 3,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 35, id: "punon",      en: "Punon",              te: "పూనోను",          ref: "Num 33:42-43", x: 86, y: 48, stage: 3,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 36, id: "oboth",      en: "Oboth",              te: "ఓబోతు",          ref: "Num 33:43-44", x: 80, y: 40, stage: 3,
      note: "Num 21:10-11 — then to Iye-abarim.", teNote: "సంఖ్యా 21:10-11 — అనంతరము ఇయే అబారీముకు." },
    { n: 37, id: "iyeabarim",  en: "Iye-abarim",         te: "ఇయే అబారీము",       ref: "Num 33:44-45", x: 84, y: 32, stage: 3,
      note: "On the border of Moab.", teNote: "మోయాబు సరిహద్దున." },
    { n: 38, id: "iyim",       en: "Iyim (Ije-abarim)",  te: "ఇయీము",           ref: "Num 33:45",    x: 88, y: 24, stage: 3,
      note: "A separate camp named in Numbers 33:45 — 'they departed from Iyim and camped at Dibon-gad'.", teNote: "సంఖ్యాకలు 33:45లో ప్రత్యేకముగా పేర్కొనబడిన వసతి — 'ఇయీము నుండి బయలుదేరి దీబోన్ గాదులో వసించిరి'." },
    { n: 39, id: "dibongad",  en: "Dibon-gad",           te: "దీబోన్ గాదు",       ref: "Num 33:45-46", x: 91, y: 28, stage: 3,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 40, id: "almondiblathaim", en: "Almon-diblathaim", te: "అల్మోన్ దిబ్లాతయీము", ref: "Num 33:46-47", x: 88, y: 20, stage: 3,
      note: "Named in Numbers 33 only.", teNote: "సంఖ్యాకలు 33లో మాత్రమే పేర్కొనబడినది." },
    { n: 41, id: "abarim",     en: "Mountains of Abarim", te: "అబారీము పర్వతములు", ref: "Num 33:47-48", x: 92, y: 12, stage: 3,
      note: "Facing Nebo.", teNote: "నేబోకు ఎదురుగా." },
    { n: 42, id: "plainsmoab", en: "Plains of Moab",      te: "మోయాబు మైదానములు",  ref: "Num 33:48-49", x: 95, y: 20, stage: 3, major: true,
      note: "By the Jordan, opposite Jericho — the final camp, reached in the 40th year. Moses spoke to Israel on the 1st day of the 11th month of that year (Deut 1:3); he died on Nebo (Deut 34:1); Israel crossed under Joshua (Josh 3-4).", teNote: "యెర్రీకో ఎదుట యొర్దాను దగ్గర — చివరి వసతి, 40వ సంవత్సరములో చేరిరి. ఆ సంవత్సరము 11వ నెల మొదటి రోజు మోషే ఇశ్రాయేలుతో మాటలాడెను (ద్వితీ 1:3); నేబోపై మరణించెను (ద్వితీ 34:1); యెహోషువ క్రింద దాటిరి (యెహోషువ 3-4)." }
  ];

  /* ---------- the three biblical stages (years corrected to the Bible's own dates) ---------- */
  const STAGES = {
    en: [
      { k: 1, title: "Year 1 — Egypt to Sinai", verse: "Ex 12 – Num 10:10", year: "Year 1 (Ex 12 – Ex 40)",
        desc: "From Rameses on the 15th day of the 1st month of the first year (Ex 12:2, 6) to Sinai in the third month (Ex 19:1). Here the Law was given and the Tabernacle was erected on the 1st day of the 2nd year (Ex 40:17). Stations 0–11 belong to this first year." },
      { k: 2, title: "Years 2–40 — the wilderness wanderings", verse: "Num 10:11 – Num 20:1", year: "Years 2–40 (Num 10:11 – Num 20)",
        desc: "Israel left Sinai on the 20th day of the 2nd month of the 2nd year (Num 10:11). At Kadesh-barnea the spies were sent and the people refused to enter the land, so the forty years of wandering began (Num 13–14; 32:13). The itinerary of Numbers 33 names every camp of those years; Miriam died at Kadesh in the 1st month of the 40th year (Num 20:1). Stations 12–32 belong to this period." },
      { k: 3, title: "Year 40 — Edom and Moab to the promised land", verse: "Num 20:22 – Num 33:49", year: "Year 40 (Num 20 – Deut 1)",
        desc: "Around Edom. Aaron died on Mount Hor on the 1st day of the 5th month of the 40th year (Num 33:38); then past the Zered and the Arnon (Num 21) to the plains of Moab by the Jordan opposite Jericho. Moses spoke to Israel there on the 1st day of the 11th month of the 40th year (Deut 1:3). Stations 33–42 belong to this final year." }
    ],
    te: [
      { k: 1, title: "మొదటి సంవత్సరము — ఐగుప్తు నుండి సీనాయి", verse: "నిర్గమ 12 – సంఖ్యా 10:10", year: "మొదటి సంవత్సరము (నిర్గమ 12 – నిర్గమ 40)",
        desc: "మొదటి సంవత్సరము మొదటి నెల పదిహేనువ రోజు రామెసేసు నుండి (నిర్గమ 12:2, 6) మూడవ నెలలో సీనాయికి (నిర్గమ 19:1). ఇక్కడ ధర్మశాస్త్రము ఇయ్యబడెను, రెండవ సంవత్సరము మొదటి నెల మొదటి రోజు గుడారము నిలువబడెను (నిర్గమ 40:17). వసతులు 0–11 ఈ మొదటి సంవత్సరమునాటివి." },
      { k: 2, title: "2–40 సంవత్సరములు — అరణ్యమందు సంచారము", verse: "సంఖ్యా 10:11 – సంఖ్యా 20:1", year: "2–40 సంవత్సరములు (సంఖ్యా 10:11 – సంఖ్యా 20)",
        desc: "రెండవ సంవత్సరము రెండవ నెల పాడు రోజు సీనాయి నుండి బయలుదేరిరి (సంఖ్యా 10:11). కాదేష్ బార్నేయాలో గూఢచారులను పంపిరి, జనము దేశము ప్రవేశింపక నలభై ఏళ్ళు అరణ్యమందు సంచరించిరి (సంఖ్యా 13–14; 32:13). 40వ సంవత్సరము మొదటి నెలలో మిర్యాము కాదేష్లో మరణించెను (సంఖ్యా 20:1). వసతులు 12–32 ఈ కాలమునాటివి." },
      { k: 3, title: "40వ సంవత్సరము — ఏదోము, మోయాబు నుండి వాగ్దాన దేశము", verse: "సంఖ్యా 20:22 – సంఖ్యా 33:49", year: "40వ సంవత్సరము (సంఖ్యా 20 – ద్వితీ 1)",
        desc: "ఏదోము చుట్తూ. 40వ సంవత్సరము 5వ నెల మొదటి రోజు హోర్ పర్వతముపై అహరోను మరణించెను (సంఖ్యా 33:38); జెరేదు, అర్నోను దాటి యెర్రీకో ఎదుట యొర్దాను దగ్గర మోయాబు మైదానములకు. 40వ సంవత్సరము 11వ నెల మొదటి రోజు అక్కడ మోషే ఇశ్రాయేలుతో మాటలాడెను (ద్వితీ 1:3). వసతులు 33–42 ఈ చివరి సంవత్సరమునాటివి." }
    ]
  };

  const LAST = STATIONS.length - 1; /* 42 */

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
/* ===== The Wilderness Journey — YouTube-style player ===== */
.journey{position:relative;margin:34px 0 10px;border:1px solid rgba(217,181,74,.4);border-radius:16px;overflow:hidden;background:#0b1a3a;color:#efe9d8;box-shadow:0 18px 60px rgba(0,0,0,.45);display:flex;flex-direction:column}
.journey *{box-sizing:border-box}
/* static poster mode — only the map + play button; no other information */
.journey:not(.jr-active) .jr-side,.journey:not(.jr-active) .jr-bar,.journey:not(.jr-active) .jr-note{display:none !important}
.journey:not(.jr-active) .jr-main{grid-template-columns:1fr}
.journey:not(.jr-active) #jr-label{display:none}
.journey:not(.jr-active) .jr-stop{pointer-events:none}
.journey:not(.jr-active) .jr-player{cursor:pointer}
/* when active (play clicked): show side bars, station line, year/route info */
.journey.jr-active .jr-side{display:flex !important}
.journey.jr-active .jr-bar{display:block!important}
.journey.jr-active .jr-note{display:block!important}
.journey:fullscreen{margin:0;border:0;border-radius:0;background:#06122e;width:100vw;height:100vh;box-shadow:none}
.journey.jr-cssfs{position:fixed;inset:0;z-index:9999;margin:0;border:0;border-radius:0;background:#06122e;width:100vw;height:100vh}
.journey.jr-cssfs .jr-main{max-height:none}
.jr-main{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,300px);flex:1 1 auto;min-height:0}
.jr-player{position:relative;min-height:420px;background:#0b1a3a;overflow:hidden}
.jr-svg{width:100%;height:100%;display:block;position:absolute;inset:0;object-fit:contain}
.journey:not(.jr-cssfs):not(:fullscreen) .jr-svg{position:relative;height:auto;aspect-ratio:1.45}
.journey:not(.jr-cssfs):not(:fullscreen) .jr-player{min-height:0}
.jr-side{display:flex;flex-direction:column;gap:10px;padding:12px;border-left:1px solid rgba(217,181,74,.25);background:rgba(5,12,30,.55);overflow:auto}
.jr-box{border:1px solid rgba(217,181,74,.35);border-radius:10px;padding:10px 12px;background:rgba(255,255,255,.03)}
.jr-box .k{font-family:var(--display,serif);font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:#6fb1ff;margin-bottom:4px}
.jr-box .v{font-family:var(--mono,monospace);font-size:11.5px;color:#d9b54a}
.jr-box .t{font-family:var(--display,serif);font-size:15px;line-height:1.3;color:#ffd77a;margin:2px 0}
.jr-box .d{font-size:12.5px;line-height:1.5;color:#c8c0a8;margin-top:4px}
.jr-box .name{font-family:var(--display,serif);font-size:20px;line-height:1.2;color:#ffd77a}
.jr-box .ref{display:inline-block;font-family:var(--mono,monospace);font-size:11.5px;padding:2px 8px;border-radius:999px;border:1px solid rgba(111,177,255,.6);color:#bcd6ff;margin-top:4px}
.jr-box.on{border-color:#d9b54a;background:rgba(217,181,74,.1)}
.jr-route{display:grid;gap:4px;font-family:var(--mono,monospace);font-size:11.5px;letter-spacing:.04em;color:#e6d8a8}
.jr-route i{display:inline-block;width:14px;height:3px;border-radius:2px;background:#d9b54a;margin-right:6px;vertical-align:middle}
.jr-route i.cl{background:#6fb1ff}.jr-route i.ln{background:rgba(230,216,168,.4);height:1px}
.jr-route span{display:flex;align-items:center;gap:4px}
.jr-route b{color:#fff;font-weight:600}

/* big play button in the middle of the map */
.jr-bigplay{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:10px;background:none;border:0;cursor:pointer;color:#fff;z-index:4;padding:18px}
.jr-bigplay .disc{width:96px;height:66px;border-radius:16px;background:rgba(217,181,74,.95);display:grid;place-items:center;box-shadow:0 10px 40px rgba(0,0,0,.6),0 0 0 6px rgba(255,255,255,.12);transition:transform .2s,background .2s}
.jr-bigplay:hover .disc{transform:scale(1.06);background:#e9c862}
.jr-bigplay .disc::before{content:"";display:block;margin-left:8px;border-style:solid;border-width:18px 0 18px 30px;border-color:transparent transparent transparent #1b1408}
.jr-bigplay small{font-family:var(--display,serif);font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#fff;background:rgba(6,22,70,.8);padding:6px 12px;border-radius:999px;border:1px solid rgba(217,181,74,.5)}
.journey.jr-playing .jr-bigplay{display:none}

/* bottom control bar — always visible */
.jr-bar{position:relative;z-index:5;background:linear-gradient(180deg,rgba(3,10,38,.7),rgba(3,10,38,.96));border-top:1px solid rgba(217,181,74,.3);padding:8px 12px 10px}
.jr-line{position:relative;height:44px;margin:0 6px 6px;cursor:pointer}
.jr-line .track{position:absolute;left:0;right:0;top:15px;height:4px;border-radius:2px;background:rgba(230,216,168,.28)}
.jr-line .fill{position:absolute;left:0;top:15px;height:4px;border-radius:2px;background:#d9b54a;width:0;pointer-events:none}
.jr-line .head{position:absolute;top:11px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 0 10px #ffd77a;left:0;transform:translateX(-6px);pointer-events:none}
.jr-tick{position:absolute;top:11px;width:0;height:0;border:0;background:none;padding:0;font:700 10px var(--display,serif);color:#cfc6a8;cursor:pointer;transform:translateX(-50%)}
.jr-tick i{position:absolute;left:-5px;top:0;width:10px;height:4px;background:rgba(230,216,168,.35);border-radius:2px}
.jr-tick b{position:absolute;left:50%;top:8px;transform:translateX(-50%);font-weight:700}
.jr-tick.done{color:#d9b54a}.jr-tick.done i{background:#d9b54a}
.jr-tick.now{color:#fff}.jr-tick.now i{background:#fff;box-shadow:0 0 8px #fff}
.jr-tick:hover{color:#fff}.jr-tick:hover b{color:#ffd77a}
.jr-stops{display:none}
.jr-line .hover{position:absolute;top:-26px;transform:translateX(-50%);white-space:nowrap;background:rgba(6,22,70,.95);border:1px solid rgba(217,181,74,.5);color:#fff;font:500 11px var(--display,serif);padding:3px 8px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .15s}
.jr-line:hover .hover{opacity:1}
.jr-row{display:flex;align-items:center;gap:10px}
.jr-btn{font:inherit;font-size:14px;padding:7px 12px;border-radius:8px;border:1px solid rgba(217,181,74,.45);background:rgba(217,181,74,.08);color:#efe9d8;cursor:pointer;transition:background .2s;line-height:1.2}
.jr-btn:hover{background:rgba(217,181,74,.22)}
.jr-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}
.jr-btn.icon{padding:7px 9px}
.jr-status{display:flex;flex-direction:column;min-width:0;flex:1}
.jr-status .s1{font-family:var(--mono,monospace);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#d9b54a;white-space:nowrap}
.jr-status .s2{font-size:14px;line-height:1.45;color:#efe9d8;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.jr-keys{font-family:var(--mono,monospace);font-size:10.5px;color:#9fb6ee;white-space:nowrap;letter-spacing:.06em}
.jr-keys kbd{border:1px solid rgba(255,255,255,.4);border-radius:4px;padding:1px 5px;background:rgba(255,255,255,.08);color:#fff}
.jr-note{font-size:12.5px;line-height:1.5;color:#b8b09a;padding:10px 16px 14px;border-top:1px dashed rgba(217,181,74,.3)}
.jr-note a{color:#6fb1ff}
.jr-stop{cursor:pointer}
.jr-stop.on .jr-ring{stroke:#fff;stroke-width:.5}
.jr-traveler{transition:transform .6s cubic-bezier(.4,0,.2,1)}
.journey.jr-nomove .jr-traveler{transition:none}
@media (max-width:900px){.jr-main{grid-template-columns:1fr}.jr-side{border-left:0;border-top:1px solid rgba(217,181,74,.25);flex-direction:row;flex-wrap:wrap}.jr-box{flex:1 1 220px}}
@media (max-width:600px){.jr-tick:nth-child(even) b{display:none}.jr-keys{display:none}.jr-status .s2{-webkit-line-clamp:1}}
@media (prefers-reduced-motion:reduce){.jr-traveler{transition:none!important}}
`;

  /* ---------- markup ---------- */
  function markup() {
    const te = isTE();
    const path = routePath();
    const stops = STATIONS.map((s) => `
      <g class="jr-stop" data-n="${s.n}" transform="translate(${s.x} ${s.y})">
        <circle class="jr-ring" r="${s.major ? 1.6 : 1.0}" fill="none" stroke="rgba(255,215,122,.55)" stroke-width=".28"/>
        <circle class="jr-dot" r="${s.major ? 0.9 : 0.55}" fill="${s.major ? "#ffd77a" : "#e6d8a8"}"/>
      </g>`).join("");

    const stageCards = `<div class="jr-box jr-stage" id="jr-stagebox">
      <div class="k" id="jr-stage-k"></div>
      <div class="t" id="jr-stage-t"></div>
      <div class="v" id="jr-stage-v"></div>
      <div class="d" id="jr-stage-d"></div>
    </div>`;;

    const ticks = STATIONS.map((s) => `<button class="jr-tick" data-n="${s.n}" style="left:${s.x}%" aria-label="${esc(s.en)}"><i></i><b>${s.n}</b></button>`).join("");

    return `
<section class="journey" id="journey" aria-label="${esc(L("The Wilderness Journey — Numbers 33", "అరణ్యమందు ప్రయాణము — సంఖ్యాకలు 33"))}">
  <div class="jr-main">
    <div class="jr-player" id="jr-player">
      <svg class="jr-svg" id="jr-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="jr-sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d3b6e"/><stop offset="1" stop-color="#1b5fa6"/></linearGradient>
          <radialGradient id="jr-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(255,244,200,.95)"/><stop offset=".4" stop-color="rgba(255,190,90,.5)"/><stop offset="1" stop-color="rgba(255,150,40,0)"/></radialGradient>
          <pattern id="jr-sand" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#c9a96a"/><circle cx="1" cy="1" r=".25" fill="rgba(120,90,40,.35)"/><circle cx="3" cy="3" r=".2" fill="rgba(120,90,40,.3)"/></pattern>
          <filter id="jr-soft"><feGaussianBlur stdDeviation=".35"/></filter>
        </defs>
        <rect x="0" y="0" width="100" height="100" fill="url(#jr-sand)"/>
        <path d="M 0 100 L 0 62 Q 10 60 18 62 Q 30 66 38 78 Q 44 88 48 100 Z" fill="url(#jr-sea)" opacity=".92"/>
        <path d="M 48 100 Q 50 92 58 88 Q 66 84 70 90 Q 72 95 68 100 Z" fill="url(#jr-sea)" opacity=".9"/>
        <path d="M 0 0 H 40 Q 38 6 30 8 Q 18 10 0 8 Z" fill="url(#jr-sea)" opacity=".35"/>
        <path d="M 93 4 Q 91 12 92 20 Q 93 30 90 38" fill="none" stroke="#6fb1ff" stroke-width=".7" stroke-linecap="round" opacity=".8"/>
        <ellipse cx="95" cy="30" rx="3.2" ry="7" fill="url(#jr-sea)" opacity=".9"/>
        <g font-family="var(--mono,monospace)" font-size="2.3" fill="rgba(40,28,10,.72)" letter-spacing=".08em">
          <text x="6" y="14">EGYPT · GOSHEN</text>
          <text x="46" y="30">WILDERNESS OF PARAN</text>
          <text x="30" y="70">SINAI PENINSULA</text>
          <text x="74" y="52">EDOM</text>
          <text x="84" y="10">MOAB</text>
          <text x="8" y="86" fill="rgba(210,230,255,.85)">NILE DELTA / RAAMSES</text>
          <text x="12" y="90" fill="rgba(210,230,255,.85)">→ SEA OF REEDS</text>
        </g>
        <path d="M 2 92 Q 6 86 10 92 M 4 94 Q 8 88 12 94" fill="none" stroke="#6fb1ff" stroke-width=".35" opacity=".6"/>
        <path id="jr-full" d="${path}" fill="none" stroke="rgba(230,216,168,.35)" stroke-width=".45" stroke-dasharray="1.6 1.6"/>
        <path id="jr-walked" d="${path}" fill="none" stroke="#d9b54a" stroke-width="1.0" stroke-linecap="round" stroke-dasharray="0 99999"/>
        <path id="jr-seacross" d="M ${STATIONS[3].x} ${STATIONS[3].y} Q 28 50 ${STATIONS[4].x} ${STATIONS[4].y}" fill="none" stroke="#6fb1ff" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="0 99999" opacity="0"/>
        ${stops}
        <g id="jr-traveller" class="jr-traveler">
          <circle r="4.5" fill="url(#jr-glow)" opacity=".75"/>
          <path d="M -1.1 1.6 Q -1.4 -2.4 0 -3.6 Q 1.4 -2.4 1.1 1.6 Z" fill="#ffd77a"/>
          <path d="M -.5 1.6 Q -.7 -.6 0 -1.5 Q .7 -.6 .5 1.6 Z" fill="#ff8a2a"/>
          <path d="M -2.2 2.6 L 2.2 2.6 L 0 -.4 Z" fill="#efe9d8" opacity=".85"/>
          <path d="M -2.2 2.6 L 0 -.4 L 0 2.6 Z" fill="#c9a43a"/>
        </g>
        <text id="jr-label" x="0" y="0" font-size="2.8" font-family="var(--display,serif)" fill="#fff7dd" text-anchor="middle" style="paint-order:stroke;stroke:rgba(20,20,10,.85);stroke-width:.8px"></text>
      </svg>
      <button class="jr-bigplay" id="jr-bigplay" aria-label="${esc(L("Play the journey", "ప్రయాణము ప్రారంభించు"))}"><span class="disc"></span><small>${esc(L("Play the journey", "ప్రయాణము ప్రారంభించు"))}</small></button>
    </div>

    <aside class="jr-side" id="jr-side">
      <div class="jr-box jr-route">
        <span><i></i>${esc(L("Route walked so far", "ఇప్పటికి నడిచిన మార్గము"))}</span>
        <span><i class="cl"></i>${esc(L("Sea of Reeds (Yam Suph)", "ఎఱ్ఱము సముద్రము (యమ్ సూఫు)"))}</span>
        <span><i class="ln"></i>${esc(L("Full itinerary — Num 33", "పూర్ణ యాత్ర — సంఖ్యా 33"))}</span>
        <span><b id="jr-route-now"></b></span>
      </div>
      <div class="jr-box" id="jr-year"><div class="k">${esc(L("Year", "సంవత్సరము"))}</div><div class="t" id="jr-year-t"></div><div class="v" id="jr-year-v"></div></div>
      <div class="jr-box on" id="jr-current"><div class="k" id="jr-cur-k"></div><div class="name" id="jr-cur-name"></div><span class="ref" id="jr-cur-ref"></span></div>
      <div class="k" style="font-family:var(--display,serif);font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:#6fb1ff">${esc(L("Stage info", "దశ యొక్క సమాచారము"))}</div>
      <div id="jr-stagelist">${stageCards}</div>
    </aside>
  </div>

  <div class="jr-bar" id="jr-bar">
    <div class="jr-line" id="jr-line" aria-label="${esc(L("Station line 0 to 42", "వసతి రేఖ 0 – 42"))}">
      <div class="track"></div><div class="fill" id="jr-fill"></div><div class="head" id="jr-head"></div>
      ${ticks}
      <div class="hover" id="jr-hover"></div>
    </div>
    <div class="jr-row">
      <button class="jr-btn icon" id="jr-play" aria-label="${esc(L("Play", "ఆడియో"))}">▶</button>
      <button class="jr-btn icon" id="jr-prev" aria-label="${esc(L("Previous station", "మునుపటి వసతి"))}">‹</button>
      <button class="jr-btn icon" id="jr-next" aria-label="${esc(L("Next station", "తరువాత వసతి"))}">›</button>
      <div class="jr-status">
        <div class="s1" id="jr-count"></div>
        <div class="s2" id="jr-text"></div>
      </div>
      <button class="jr-btn icon" id="jr-min" title="${esc(L("Minimise (Esc)", "చిన్నది (Esc)"))}" aria-label="${esc(L("Minimise", "చిన్నది"))}" style="display:none">⧉</button>
      <button class="jr-btn icon" id="jr-fs" title="${esc(L("Full screen (F)", "పూర్తి తెర (F)"))}" aria-label="${esc(L("Full screen", "పూర్తి తెర"))}">⛶</button>
      <div class="jr-keys"><kbd>ESC</kbd> ${esc(L("minimise", "చిన్నది"))} · <kbd>F</kbd> ${esc(L("full screen", "పూర్తి తెర"))} · <kbd>Space</kbd> ${esc(L("play / pause", "ఆడియో / ఆపు"))}</div>
    </div>
  </div>

  <div class="jr-note">
    ${esc(L("About this map: the forty-two stations are exactly those of Numbers 33:3-49, with Deuteronomy 10:6-7; station 0 is the starting point at Rameses and station 42 the final camp in the plains of Moab. Only a few sites (Rameses, Mount Sinai, Kadesh-barnea, Mount Hor, Ezion-geber, Mount Nebo and the plains of Moab) have well-established locations; the rest are placed schematically along the Sinai → Paran → Kadesh → Edom → Moab corridor, which is the route the Bible itself gives. Numbers 33 itself is the oldest written itinerary of the journey — written by Moses at the LORD's command (Num 33:2).",
      "ఈ పటము గురించి: 42 వసతులు సంఖ్యాకలు 33:3-49 మరియు ద్వితీయోపదేశకాండము 10:6-7 లోనివే; వసతి 0 రామెసేసులో మొదలు, వసతి 42 మోయాబు మైదానములలో చివరి వసతి. కొన్ని చోట్ల మాత్రమే (రామెసేసు, సీనాయి, కాదేష్ బార్నేయా, హోర్ పర్వతము, ఎస్యోన్ గేబెరు, నేబో, మోయాబు మైదానములు) స్థానములు ఖచ్చితరించబడినవి; మిగతవి సీనాయి → పారన్ → కాదేష్ → ఏదోము → మోయాబు మార్గమందు స్థూలముగా చూపబడినవి. సంఖ్యాకలు 33 ఈ ప్రయాణము యొక్క అతి పురాతన లిఖిత యాత్రావివరణ — మోషే యెహోవా ఆజ్ఞచేత వ్రాసియుండెను (సంఖ్యా 33:2)."))}
  </div>
</section>`;
  }

  /* ---------- runtime ---------- */
  function injectCSS() {
    if (document.getElementById("jr-css")) return;
    const st = document.createElement("style");
    st.id = "jr-css";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  const stageOf = (n) => STAGES[isTE() ? "te" : "en"].find((x) => x.k === STATIONS[n].stage);

  function wire(section) {
    const $ = (id) => section.querySelector("#" + id);
    const full = $("jr-full"), walked = $("jr-walked"), seacross = $("jr-seacross");
    const traveller = $("jr-traveller"), label = $("jr-label");
    const fill = $("jr-fill"), head = $("jr-head"), hover = $("jr-hover"), line = $("jr-line");
    const playBtn = $("jr-play"), bigPlay = $("jr-bigplay"), minBtn = $("jr-min"), fsBtn = $("jr-fs");
    const count = $("jr-count"), text = $("jr-text");
    const routeNow = $("jr-route-now"), yearT = $("jr-year-t"), yearV = $("jr-year-v");
    const curK = $("jr-cur-k"), curName = $("jr-cur-name"), curRef = $("jr-cur-ref");
    const cards = Array.from(section.querySelectorAll(".jr-stage"));
    const stops = Array.from(section.querySelectorAll(".jr-stop"));
    const ticks = Array.from(section.querySelectorAll(".jr-tick"));
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let total = 0, fractions = [];
    /* the path length is measured lazily on first render (it needs layout) */
    function measure() {
      try {
        total = full.getTotalLength();
        fractions = STATIONS.map((s) => {
          let best = 0, bd = 1e9;
          for (let f = 0; f <= 1.0001; f += 0.004) {
            const p = full.getPointAtLength(total * f);
            const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
            if (d < bd) { bd = d; best = f; }
          }
          return best;
        });
      } catch (e) { total = 0; fractions = STATIONS.map((_, i) => i / LAST); }
    }
    const seaStart = () => fractions[3] || 0, seaEnd = () => fractions[4] || 0;

    let idx = 0;
    let timer = null;
    let playing = false;
    const DWELL = 1700; /* ms per station while playing */

    function render() {
      if (!total) { measure(); if (!total) return; }
      const s = STATIONS[idx];
      const f = fractions[idx] || 0;
      walked.setAttribute("stroke-dasharray", `${(total * f).toFixed(2)} 99999`);
      const sl = Math.max(0, Math.min(f, seaEnd()) - seaStart());
      seacross.setAttribute("stroke-dasharray", `${(total * sl).toFixed(2)} 99999`);
      seacross.setAttribute("opacity", f > seaStart() ? "1" : "0");
      traveller.setAttribute("transform", `translate(${s.x} ${s.y})`);
      const lx = Math.max(8, Math.min(92, s.x));
      label.setAttribute("x", lx);
      label.setAttribute("y", s.y - 4.2);
      label.textContent = s.n + " · " + (isTE() ? s.te : s.en);
      /* station line */
      const pct = s.x;
      fill.style.width = pct + "%";
      head.style.left = pct + "%";
      ticks.forEach((el) => { const n = Number(el.dataset.n); el.classList.toggle("done", n < s.n); el.classList.toggle("now", n === s.n); });
      /* readouts */
      const stg = stageOf(idx);
      const note = isTE() ? (s.teNote || s.note) : s.note;
      count.textContent = `${esc(L("Station", "వసతి"))} ${s.n} / ${LAST} · ${esc(L("Stage", "దశ"))} ${s.stage}`;
      text.textContent = note;
      routeNow.textContent = `${s.n} / ${LAST} · ${isTE() ? s.te : s.en}`;
      yearT.textContent = stg ? stg.year : "";
      yearV.textContent = stg ? stg.verse : "";
      curK.textContent = `${L("Station", "వసతి")} ${s.n} / ${LAST} · ${L("Stage", "దశ")} ${s.stage}`;
      curName.textContent = isTE() ? s.te : s.en;
      curRef.textContent = s.ref;
      const stgBox = stageOf(idx);
      const sk = section.querySelector("#jr-stage-k");
      const st = section.querySelector("#jr-stage-t");
      const sv = section.querySelector("#jr-stage-v");
      const sd = section.querySelector("#jr-stage-d");
      if (sk && stgBox) { sk.textContent = L("Stage","దశ") + " " + stgBox.k + " · " + stgBox.year; }
      if (st && stgBox) { st.textContent = stgBox.title; }
      if (sv && stgBox) { sv.textContent = stgBox.verse; }
      if (sd && stgBox) { sd.textContent = stgBox.desc; }
      stops.forEach((el) => el.classList.toggle("on", Number(el.dataset.n) === s.n));
    }

    function go(i) {
      idx = Math.max(0, Math.min(LAST, i));
      render();
    }

    function tick() {
      if (!playing) return;
      if (idx >= LAST) { pause(); return; }
      go(idx + 1);
    }

    /* ---------- full screen (YouTube style) ---------- */
    const doc = document;
    const isFs = () => !!(doc.fullscreenElement && doc.fullscreenElement === section) || section.classList.contains("jr-cssfs");
    function enterFs() {
      const el = section;
      try {
        if (el.requestFullscreen && !reduce) { const p = el.requestFullscreen(); if (p && p.catch) p.catch(() => section.classList.add("jr-cssfs")); return; }
      } catch (e) { /* fall through to CSS mode */ }
      section.classList.add("jr-cssfs");
      minBtn.style.display = "";
    }
    function exitFs() {
      try { if (doc.fullscreenElement) { const p = doc.exitFullscreen(); if (p && p.catch) p.catch(() => {}); } } catch (e) {}
      section.classList.remove("jr-cssfs");
      minBtn.style.display = "none";
    }
    function toggleFs() { isFs() ? exitFs() : enterFs(); }
    doc.addEventListener("fullscreenchange", () => { minBtn.style.display = isFs() ? "" : "none"; });

    /* ---------- play / pause ---------- */
    function play() {
      if (idx >= LAST) go(0);
      playing = true;
      section.classList.add("jr-playing");
      section.classList.add("jr-active");
      playBtn.textContent = "❚❚";
      playBtn.setAttribute("aria-label", L("Pause", "ఆపు"));
      timer = setInterval(tick, reduce ? 1200 : DWELL);
      /* like a video: start full screen automatically */
      if (!isFs()) enterFs();
    }
    function pause() {
      playing = false;
      section.classList.remove("jr-playing");
      playBtn.textContent = "▶";
      playBtn.setAttribute("aria-label", L("Play", "ఆడియో"));
      if (timer) { clearInterval(timer); timer = null; }
    }

    playBtn.addEventListener("click", () => (playing ? pause() : play()));
    bigPlay.addEventListener("click", () => { section.classList.add("jr-active"); pause(); play(); });
    section.querySelector("#jr-prev").addEventListener("click", () => { pause(); go(idx - 1); });
    section.querySelector("#jr-next").addEventListener("click", () => { pause(); go(idx + 1); });
    minBtn.addEventListener("click", exitFs);
    fsBtn.addEventListener("click", toggleFs);

    /* station line: click a number to jump; hover shows its name */
    line.addEventListener("click", (e) => { const b = e.target.closest(".jr-tick"); if (!b) return; pause(); go(Number(b.dataset.n)); });
    line.addEventListener("mousemove", (e) => {
      const b = e.target.closest(".jr-tick");
      if (!b) { hover.style.opacity = "0"; return; }
      const s = STATIONS[Number(b.dataset.n)];
      hover.textContent = s.n + " · " + (isTE() ? s.te : s.en) + "  (" + s.ref + ")";
      hover.style.left = s.x + "%"; hover.style.opacity = "1";
    });
    line.addEventListener("mouseleave", () => { hover.style.opacity = "0"; });
    ticks.forEach((b) => { b.addEventListener("pointerdown", (e) => e.stopPropagation()); });
    stops.forEach((el) => { el.addEventListener("click", () => { pause(); go(Number(el.dataset.n)); }); });
    cards.forEach((c) => {
      const k = Number(c.dataset.stage), first = STATIONS.findIndex((s) => s.stage === k);
      c.addEventListener("click", () => { pause(); go(first < 0 ? 0 : first); });
    });

    /* keyboard: F = full screen, Esc = minimise, Space = play/pause, arrows = stations */
    function onKey(e) {
      if (!section.isConnected) return;
      const inFs = isFs();
      const focused = section.contains(doc.activeElement);
      if (!inFs && !focused) return; /* only inside the player or while full screen */
      if (e.key === "f" || e.key === "F") { e.preventDefault(); toggleFs(); return; }
      if (e.key === "Escape" && section.classList.contains("jr-cssfs")) { e.preventDefault(); exitFs(); return; }
      if (e.key === " " || e.key === "k") { e.preventDefault(); playing ? pause() : play(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); pause(); go(idx + 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); pause(); go(idx - 1); return; }
    }
    doc.addEventListener("keydown", onKey);
    section.addEventListener("DOMNodeRemoved", () => doc.removeEventListener("keydown", onKey));

    render();
  }

  /* ---------- hook into the site router ----------
  /* journey must never cause a page re-render loop: no MutationObserver on #app.
     We mount once per History render, triggered by the same events the site uses
     (hashchange, load, language button click, and a light poll that stops itself). */
  function mountNow() {
    try {
      const app = document.getElementById("app");
      if (!app) return;
      const hash = (location.hash || "").replace(/^#\/?/, "");
      const isHistory = app.dataset.pg === "history" || /(^|\/)history$/.test(hash) || hash === "history";
      if (!isHistory) return;
      if (document.getElementById("journey")) return;
      injectCSS();
      const holder = document.createElement("div");
      holder.innerHTML = markup();
      const section = holder.firstElementChild;
      app.appendChild(section);
      wire(section);
    } catch (e) { /* never break the site */ if (window.console) console.warn("journey:", e); }
  }

  let pollT = 0;
  function pollUntilMounted() {
    clearInterval(pollT);
    let tries = 0;
    pollT = setInterval(() => {
      tries++;
      if (document.getElementById("journey") || tries > 40) { clearInterval(pollT); return; }
      mountNow();
    }, 250);
  }

  function boot() {
    mountNow();
    pollUntilMounted();
    window.addEventListener("hashchange", () => { setTimeout(() => { mountNow(); pollUntilMounted(); }, 80); });
    /* language buttons re-render the page */
    ["lang-en", "lang-te"].forEach((id) => { const b = document.getElementById(id); if (b) b.addEventListener("click", () => setTimeout(() => { mountNow(); pollUntilMounted(); }, 300)); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 120));
  else setTimeout(boot, 120);
})();
