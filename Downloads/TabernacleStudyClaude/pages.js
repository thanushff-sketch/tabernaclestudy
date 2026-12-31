/* ============================================================
   TABERNACLE STUDY — SEPARATE PAGES MODULE  (additive layer)
   ------------------------------------------------------------
   Splits the single scrolling page into distinct pages, using the
   site's existing hash-router pattern (same approach as studies.js).
   NOTHING in index.html / details.js / details2.js / enhance.js /
   studies.js is modified — this file only ADDS routes and content.

   New routes
     #walkthrough  — the Tabernacle walkthrough page (3D mid-page)
     #study        — the Study hub page (Heavenly Pattern / Eden / Jesus)
     #history       — extended: journey animation + Egypt/430-years/Moses
     #lampstand     — deep study of the golden lampstand
     #altar         — deep study of the bronze altar and its offerings

   Verse popovers: reuses enhance.js showVerse()/VERSES and extends the
   verse database, so every reference shows the actual Bible text.
   ============================================================ */
if (typeof window.TABERNACLE_PAGES === "undefined") {
window.TABERNACLE_PAGES = true;

/* ---------- tiny helpers (mirror of index.html globals) ---------- */
const PG_esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const PG_img = (name, alt, cls) => {
  /* image key -> file. Studies keys live in images/studies/, the rest in images/.
     (These keys are the ones already used by studies.js for images/studies/*.jpg.) */
  const STUDY_KEYS = /^(heavenly|jesus|eden)-/;
  let f = (typeof IMAGES === "object" && IMAGES[name]) ? IMAGES[name] : "";
  if (!f){
    const base = String(name || "");
    if (/^https?:\/\//.test(base)) f = base;
    else f = (STUDY_KEYS.test(base) ? "images/studies/" : "images/") + base + ".jpg";
  }
  return `<img loading="lazy" src="${PG_esc(f)}" data-pg-key="${PG_esc(name)}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/${PG_esc(name)}.jpg'}else{this.style.display='none'}" alt="${PG_esc(alt)}"` +
         (cls ? ` class="${PG_esc(cls)}"` : "") +
         ` style="width:100%;display:block;border-radius:10px;object-fit:cover;aspect-ratio:4/3">`;
};

const PG_t = (en, te) => ((typeof LANG !== "undefined" && LANG === "te") ? te : en);

/* Reference chip that the existing hover-verse engine already binds to */
const PG_ref = (r) => `<span class="ref">${PG_esc(r)}</span>`;
const PG_refs = (list) => `<div class="refs-list" style="display:flex;flex-wrap:wrap;gap:8px">${list.map(PG_ref).join("")}</div>`;

/* ============================================================
   1. EXTRA VERSE TEXT — extends the existing VERSES database
   ============================================================ */
if (typeof VERSES === "object") {
  Object.assign(VERSES, {
    "Gen 2:8": ["And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.",
                "యెహోవా దేవుడు ఏదెనులో తూర్పున ఒక తోటను నాటి యాత తన రూపించిన మనిషిని ఉంచెను."],
    "Gen 2:9": ["And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.",
                "యెహోవా దేవుడు నేలమీద మనమన చూపులకు ఇంపుగాను భక్షణమునకు యోగ్యమైన ఫలములు గల యెల్ల వృక్షములను మొలిపెంచెను. తోట మధ్యంలో జీవవృక్షమును మంచిచెడు జ్ఞాన వృక్షమును కలవు."],
    "Gen 2:15": ["And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.",
                 "యెహోవా దేవుడు మనిషిని తెచ్చి ఏదెను తోటలో ఉంచి దానిని చూచుకొనుమని కాపాడుమని ఆజ్ఞాపించెను."],
    "Gen 3:8": ["And they heard the voice of the LORD God walking in the garden in the cool of the day: and Adam and his wife hid themselves from the presence of the LORD God amongst the trees of the garden.",
                "చలి గాలి వీచు సమయమందు యెహోవా దేవుడు తోటలో నడిచియుండ సమాచారము వినెను. అప్పుడు ఆదామును తన భార్యయును యెహోవా దేవుని సన్నిధినుండి తోటలోని వృక్షములయెడల దాగెదరు."],
    "Gen 3:24": ["So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.",
                 "అతడు మనిషిని పంపియొన్నప్పుడు ఏదెను తోటకు తూర్పున కెరూబీములను రక్తము కారు సొమ్ము మలిచి ప్రతి ప్రక్కను చూడువిధముగా ఉంచెను."],
    "Ex 1:11": ["Therefore they did set over them taskmasters to afflict them with their burdens. And they built for Pharaoh treasure cities, Pithom and Raamses.",
                "అందుకు వారు నిర్గమించి యిశ్రాయేలీయులను బలాలతో పనిచేయించుటకు అధిపతులను నియమించిరి. వారు కల్లియుల కొరకు పితోము రామెసెసు అను పట్టణములను పారావోకు కట్టిరి."],
    "Ex 1:14": ["And they made their lives bitter with hard bondage, in morter, and in brick, and in all manner of service in the field: all their service, wherein they made them serve, was with rigour.",
                "వారు గారు మన్నుల వారు ఇటుకల వారు డోంగల వారు పొలములో చేయు పనులయెల్లిట్లోను వారి జీవితమును కఠినమైన బాధతో కూడులిన దాస్యముతో చేసిరి."],
    "Ex 2:23": ["And it came to pass in process of time, that the king of Egypt died: and the children of Israel sighed by reason of the bondage, and they cried, and their cry came up unto God by reason of the bondage.",
                "కాలము గడిచిన తరువాత ఐగుప్తు రాజు మరణించెను. యిశ్రాయేలీయులు దాస్యము చేత నిశ్వాసము విడిచి యెడిసి దాస్యమును గూర్చి వారు గుసగుసలు దేవునికి ఎదురెత్తెను."],
    "Ex 2:24": ["And God heard their groaning, and God remembered his covenant with Abraham, with Isaac, and with Jacob.",
                "వారి గుసగుస విని దేవుడు తన నాటి సంబంధమైన అబ్రాహాము ఇస్సాకు యాకోబులతో చేసిన నిబంధనను జ్ఞాపకము చేసికొనెను."],
    "Ex 3:7": ["And the LORD said, I have surely seen the affliction of my people which are in Egypt, and have heard their cry by reason of their taskmasters; for I know their sorrows;",
               "యెహోవా మండించెను నా జనులు ఐగుప్తిలో బాధపడుట నేను నిశ్చయముగా చూచెను. వారిని బలాలువహించువారి చేత వారు కేకపెట్టుట నాకు వినబడెను. వారి బాధలు నాకు తెలియును."],
    "Ex 3:12": ["And he said, Certainly I will be with thee; and this shall be a token unto thee, that I have sent thee: When thou hast brought forth the people out of Egypt, ye shall serve God upon this mountain.",
                "అతడు నీతో నేను నిశ్చయముగా కలిగియుంటెను. నేను నిన్ను పంపించెను అని నీకు తోడు గుర్తుగా నుండునది ఏమనగా నీవు జనులను ఐగుప్తులో నుండి తెచ్చిన తరువాత మీరీ పర్వతమందు దేవునికి ఆరాధన చేయుదువు."],
    "Ex 12:41": ["And it came to pass at the end of the four hundred and thirty years, even the selfsame day it came to pass, that all the hosts of the LORD went out from the land of Egypt.",
                 "నాలుగువందల ముప్పై సంవత్సరములు తమమైన దినమందే యెహోవా సంబంధమైన సమస్త సైన్యము ఐగుప్తు దేశమునుండి బయలుదేరెను."],
    "Ex 13:21": ["And the LORD went before them by day in a pillar of a cloud, to lead them the way; and by night in a pillar of fire, to give them light; to go by day and night:",
                 "యెహోవా పగలు మేఘస్తంభములో వారి ముందర నడుచుచు వారికి మార్గము చూపుచుండెను. రాత్రి అగ్ని స్తంభములో వెలుగు నిచ్చుచుండెను."],
    "Ex 19:4": ["Ye have seen what I did unto the Egyptians, and how I bare you on eagles' wings, and brought you unto myself.",
               "ఐగుప్తీయులకు నేను చేసినది మీరు చూచెను. నేను గ్రద్దల రెక్కలమీద మిమును మోసి నా యొద్దకు తెచ్చితిని."],
    "Ex 19:6": ["And ye shall be unto me a kingdom of priests, and an holy nation. These are the words which thou shalt speak unto the children of Israel.",
                "మీరు నాకు యాజకుల రాజ్యముగాను పరిశుద్ధ జనముగాను నుండుదురు. యిశ్రాయేలీయులతో నీవు చెప్పవలసిన మాటలు ఇవే."],
    "Ex 24:16": ["And the glory of the LORD abode upon mount Sinai, and the cloud covered it six days: and the seventh day he called unto Moses out of the midst of the cloud.",
                 "యెహోవా మహిమ సీనాయి పర్వతమపైన నుండెలా మేఘము దానిని ఆరుదినములు కప్పుకొని యుండెను గాని ఏడువ దినమందు మేఘమండలము నుండి మోషేను పిలిచెను."],
    "Ex 25:8": ["And let them make me a sanctuary; that I may dwell among them.",
                "వారు నాకు పరిశుద్ధ స్థలము ఒకటి చేయవలెను. అట్లైతే నాకు వారిమధ్య నివసించడము కలుగును."],
    "Ex 25:9": ["According to all that I shew thee, after the pattern of the tabernacle, and the pattern of all the instruments thereof, even so shall ye make it.",
                "పరిశుద్ధ గుడారపు మాదిరిగాను దానిలోని యెల్ల పరికరముల మాదిరిగాను నేను నిన్ను చూపునది యెల్లటి మాదిరిగా నీవు చేయుదువు."],
    "Ex 25:31": ["And thou shalt make a candlestick of pure gold: of beaten work shall the candlestick be made: his shaft, and his branches, his bowls, his knops, and his flowers, shall be of the same.",
                 "నీవు స్వచ్ఛమైన బంగారుతో దీపస్తంభము చేయవలెను. దాని తొడిమయు, రెమ్మలు, గిన్నెలు, గుండ్రములు, పువ్వులు అతిది కలిగి కొట్టి చేయబడి యుండవలెను."],
    "Ex 25:32": ["And six branches shall come out of the sides of it; three branches of the candlestick out of the one side, and three branches of the candlestick out of the other side:",
                 "దాని పక్కలనుండి ఆరు రెమ్మలు పుట్టును. దీపస్తంభము పక్కనుండి మూడు రెమ్మలు మరి మఱ్ఱొక పక్కనుండి మూడు రెమ్మలు పుట్టునవి."],
    "Ex 25:33": ["Three bowls made like unto almonds, with a knop and a flower in one branch; and three bowls made like almonds in the other branch, with a knop and a flower: so in the six branches that come out of the candlestick.",
                 "ఒక రెమ్మమునందు బాదమపు పువ్వుల మాదిరిగా చేయబడిన మూడు గిన్నెలు గుండ్రము పువ్వు కలవు. మఱ్ఱొక రెమ్మమునందు బాదపపు పువ్వుల మాదిరిగా చేయబడిన మూడు గిన్నెలు గుండ్రము పువ్వు కలవు."],
    "Ex 25:34": ["And in the candlestick shall be four bowls made like unto almonds, with their knops and their flowers.",
                 "దీపస్తంభమందు గుండ్రము పువ్వు కలిగి బాదమపు పువ్వుల మాదిరిగా చేయబడిన నాలుగు గిన్నెలుండ వలెను."],
    "Ex 25:35": ["And there shall be a knop under two branches of the same, and a knop under two other branches of the same, and a knop under two other branches of the same: and so for the six branches that come out of the candlestick.",
                 "రెండు రెమ్మముల క్రింద గుండ్రమును మఱ్ఱొక రెండు రెమ్మముల క్రింద గుండ్రమును మఱ్ఱొక రెండు రెమ్మముల క్రింద గుండ్రమును కలవలెను."],
    "Ex 25:36": ["Their knops and their branches shall be of the same: all it shall be one beaten work of pure gold.",
                 "వాటి గుండ్రములును రెమ్మములును ఒకటే యుండవలెను. అది స్వచ్ఛమైన బంగారుతో కొట్టి చేయబడిన ఒకటే వస్తువై యుండవలెను."],
    "Ex 25:37": ["And thou shalt make the seven lamps thereof: and they shall light the lamps thereof, that they may give light over against it.",
                 "నీవు దానికి ఏడు దీపములు చేయవలెను. అవి దీపస్తంభము ఎదురుగా వెలుగు నిచ్చునట్లు వారు దీపములను వెలిగింపవలెను."],
    "Ex 27:1": ["And thou shalt make an altar of shittim wood, five cubits long, and five cubits broad; the altar shall be foursquare: and the height thereof shall be three cubits.",
                "నీవు శిత్తీము వృక్షముతో పలుగులు అయిదు పలుగులు వెడల్పు గల బలిపీఠము చేయవలెను. బలిపీఠము నాలుగు పక్కలు సమముగా నుండవలెను. దాని ఎత్తు మూడు పలుగులు నుండవలెను."],
    "Ex 27:2": ["And thou shalt make the horns of it upon the four corners thereof: his horns shall be of the same: and thou shalt overlay it with brass.",
                "దాని నాలుగు మూలలమీద కొమ్ములు చేయవలెను. కొమ్ములు దానితో కూడ ఒకటేయుండవలెను. నీవు దానికి రాగి పూసివలెను."],
    "Lev 1:3": ["If his offering be a burnt sacrifice of the herd, let him offer a male without blemish: he shall offer it of his own voluntary will at the door of the tabernacle of the congregation before the LORD.",
                "అతని బలి గొర్రెలలో దహన బలియైనయెడల అతడు దోషములేని మగజంతువును కానిఁ గొర్రెను తెసొనివెను గాని దానిని యెహోవా సన్నిధిని గుడారద్వారమున స్వచ్ఛందముగా తెచ్చెను గాని."],
    "Lev 1:4": ["And he shall put his hand upon the head of the burnt offering; and it shall be accepted for him to make atonement for him.",
                "అతడు దహన బలి తలపై మీద తన చేతిని వాడవలెను గాని దానివలె అతనికి ప్రాయశ్చిత్తము కలుగుటకు అది అతని పక్షమున స్వీకరింపబడును."],
    "Lev 1:14": ["And if the burnt sacrifice for his offering to the LORD be of fowls, then he shall bring his offering of turtledoves, or of young pigeons.",
                 "అతడు యెహోవాకు చేయు దహన బలి పక్షులలో ఒకటియైనయెడల అతడు పావురములనో చిన్న పావురపు పిల్లలనో తన బలిగా తెసొనవలెను."],
    "Lev 2:1": ["And when any will offer a meat offering unto the LORD, his offering shall be of fine flour; and he shall pour oil upon it, and put frankincense thereon:",
                "ఒకావనినిని యెహోవాకు భోజనార్పణ కాని బలిని అర్పణము చేయునప్పుడు అతడు సన్నమైన పిండి తెసొనవలెను. అందుమీద నూనె పోయవలెను. అందు ఊదా వేయవలెను."],
    "Lev 3:1": ["And if his oblation be a sacrifice of peace offering, if he offer it of the herd; whether it be a male or female, he shall offer it without blemish before the LORD.",
                "ఒకావనిని సమాధాన బలిగా అర్పణ మొసగూర్చినయెడల అతడు దోషములేని దానిని యెహోవా సన్నిధిని తెసొనవలెను."],
    "Lev 4:2": ["Speak unto the children of Israel, saying, If a soul shall sin through ignorance against any of the commandments of the LORD concerning things which ought not to be done, and shall do against any of them:",
                "యెహోవా ఆజ్ఞలలో చేయవలసినవాటిలో ఒకానొక విషయములో అజ్ఞానమువల్ల ఒకావనినిని పాపము చేసినయెడల అని యిశ్రాయేలీయులతో చెప్పవలెను."],
    "Lev 4:27": ["And if any one of the common people sin through ignorance, while he doeth somewhat against any of the commandments of the LORD concerning things which ought not to be done, and be guilty;",
                 "దేశ ప్రజలలో ఒకావనినిని అజ్ఞానమువల్ల పాపము చేసి దోషియైనయెడల అని యెహోవా ఆజ్ఞలలో చేయవలసిన వాటిలో ఒకానొక దానిని చేసినయెడల అతడు దోషియగును."],
    "Lev 5:11": ["But if he be not able to bring two turtledoves, or two young pigeons, then he that sinned shall bring for his offering the tenth part of an ephah of fine flour for a sin offering.",
                 "అతడు రెండు పావురములనో రెండు పిల్లలనో తెచ్చుకొనలేకపోతె పాపము చేసినవాడు పాపార్పణముగా సన్నమైన పిండి పదింటి ఒక శాకు తెసొనవలెను."],
    "Lev 6:13": ["For the fire shall ever be burning upon the altar; it shall never go out.",
                 "బలిపీఠముమీద అగ్ని నిరంతరము దహించుచుండ వలెను. అది ఎప్పుడును ఆరిపోవలదు."],
    "Lev 9:24": ["And there came a fire out from before the LORD, and consumed upon the altar the burnt offering and the fat: which when all the people saw, they shouted, and fell on their faces.",
                 "యెహోవా సన్నిధినుండి అగ్ని వచ్చి బలిపీఠముమీది దహన బలిని కొవ్వును భస్మం చేసెను."],
    "Lev 14:19": ["And the priest shall offer the sin offering, and make an atonement for him that is to be cleansed from his uncleanness; and afterward he shall kill the burnt offering:",
                  "యాజకు పాపార్పణమును అర్పించి అశుద్ధముండి శుద్ధి చేయబడువానికి ప్రాయశ్చిత్తము చేయవలెను. తరువాత దహన బలిని వధింపవలెను."],
    "Lev 16:21": ["And Aaron shall lay both his hands upon the head of the live goat, and confess over him all the iniquities of the children of Israel, and all their transgressions in all their sins, putting them upon the head of the goat, and shall send him away by the hand of a fit man into the wilderness:",
                  "అహరోను బతికియున్న మేక తలమీద తన రెండు చేతులను వాడి యిశ్రాయేలీయుల సమస్త అధర్మములను వారి సమస్త విమర్సలను వారి పాపములనుఁ గూర్చి వాటిని మేక తలమీద వేసి అది బహిరంగముగా పాడునకు పంపించవలెను."],
    "Num 15:30": ["But the soul that doeth ought presumptuously, whether he be homeborn, or a stranger, the same reproacheth the LORD; and that soul shall be cut off from among his people.",
                  "స్వదేశస్థువైనను పరదేశీయువైనను యెహోవా దూషణ చేయువాడు గర్వముతో పనిచేసినయెడల అన్యాయముగా ప్రవర్తించువాడు తన జనములలో కనిపెట్టబడవలెను."],
    "Jn 1:14": ["And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
                "వాక్యము మాంసము ధరించి మమధ్య నివసించెను. మనము అతని మహిమను చూచెను అది తండ్రియొద్దనుండి కలిగిన ఏకజాత కుమారుడు గల మహిమ."],
    "Jn 1:29": ["The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world.",
                "మఱునాటి యోహాను యేసు తన యొద్దకు వచ్చుచుండుట చూచి ఇదిగో పాపములను పరిహరించు దేవుని మేకపిల్లవాడు అని పలికెను."],
    "Jn 8:12": ["Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.",
                "యేసు మఱ్ఱొకసారి వారితో ఇట్లు సెలవిచ్చెను నేను లోకమునకు వెలుగును నేనే. నన్ను అనుసరించువాడు ఇంకను చీకటిలో నడవడు గాని జీవవెలుగు కలదాయును."],
    "Jn 6:35": ["And Jesus said unto them, I am the bread of life: he that cometh to me shall never hunger; and he that believeth on me shall never thirst.",
                "యేసు వారితో ఇట్లు సెలవిచ్చెను నేను జీవము నిచ్చు రొట్టెను నేనే. నా యొద్దకు వచ్చువాడెప్పుడును ఆకలిగొనడు గాని నన్ను నమ్మువాడెప్పుడును దప్పికలోని పడడు."],
    "Mt 27:28": ["And they stripped him, and put on him a scarlet robe.",
                "వారు అతని వస్త్రములు విసిగి అతనికి ఎర్రని మనలివి కట్టినారు."],
    "Mt 27:59": ["And when Joseph had taken the body, he wrapped it in a clean linen cloth,",
                "యోసేపు మృతదేహము తెచ్చి పరిశుద్ధమైన నారముతో కూడిన వస్త్రములో ముడివేసెను."],
    "Jn 19:2": ["And the soldiers platted a crown of thorns, and put it on his head, and they put on him a purple robe,",
               "వీరు ముల్లతో కిరీటము వలిచి అతని తలమీద పెట్టి అతనికి విచిత్రవస్త్రము వస్త్రము ధరింపజేసిరి."],
    "Jn 19:23": ["Then the soldiers, when they had crucified Jesus, took his garments, and made four parts, to every soldier a part; and also his coat: now the coat was without seam, woven from the top throughout.",
                 "వీరు యేసును శిలువలో వ్రాసిన తరువాత అతని వస్త్రములను తీసికొని నాలుగు పాయిటలు చేసి ప్రతి సైనికునికి ఒక పాయిట చొప్పున పంచిరి. అతని అంగి వస్త్రమును తీసికొనిరి. అది అల్లిక లేకుండా మేలినుండి తక్కినవరకు నేసినది."],
    "Heb 10:10": ["By the which will we are sanctified through the offering of the body of Jesus Christ once for all.",
                  "ఆ చిత్తమువల్ల యేసు క్రీస్తు దేహము ఒకసారి అర్పణమైనప్పుడు మనము పరిశుద్ధులమైనాము."],
    "Heb 10:14": ["For by one offering he hath perfected for ever them that are sanctified.",
                  "ఒక్క బలివలె అర్పించినవాని యెడల పరిశుద్ధులు చేయబడినవారు యెల్లరును నిత్యము పరిపూర్ణులై యుండిరి."],
    "Rev 21:3": ["And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God.",
                "దేవుని గుడారము మనుష్యులతో కలదనియు ఆయన వారితో నివసించునుటకు వచ్చుచున్నాడనియు ఇదిగో అని పరలోకమునుండి పెద్ద స్వరము వినబడెను."],
    "Rev 21:22": ["And I saw no temple therein: for the Lord God Almighty and the Lamb are the temple of it.",
                 "నాకు ఆ పట్టణమందు గుడి కనబడలేదు యెంచాలాకు దేవుడును మేకపిల్లవాడును అది గుడియై యున్నారు."],
    "Rev 22:5": ["And there shall be no night there; and they need no candle, neither light of the sun; for the Lord God giveth them light: and they shall reign for ever and ever.",
                "అక్కడ రాత్రి ఉండదు. దీపమును లేదు సూర్యున వెలుగును లేదు యెంచాలాకు దేవుడు వారికి వెలుగు నిచ్చువాడు గాను వారు నిత్యముండును."],
    "Isa 53:2": ["For he shall grow up before him as a tender plant, and as a root out of a dry ground: he hath no form nor comeliness; and when we shall see him, there is no beauty that we should desire him.",
                "అతడు ఆయన యెదుట కోమల మొక్కవలెయును ఎండిన నేలమీద నుండి పుట్టిన వేరు వలెయును పెద్దవాడై యుండును గాని అతనికి రూపముగాని చక్కని రీతిగాని లేదు."],
    "Isa 53:5": ["But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.",
                "అయినను మన సమస్త అధర్మముల నెడల అతడు గాయపరచబడెను. మన దోషములనుబట్టి అతడు బాధపెంపబడెను. మన సమాధానము నెడల శిక్షయు అతనిమీద పడెను. అతని గాయముల వల్ల మనకు స్వస్థత కలుగును."],
    "Eph 2:13": ["But now in Christ Jesus ye who sometimes were far off are made nigh by the blood of Christ.",
                 "యేసు గుర్తు క్రీస్తులో మీరు ముందు దూరముగా యుండినవారు ఈప్పుడు క్రీస్తు రక్తమువల్ల ఆదేశాలు దగ్గరియైనారు."],
    "2 Cor 5:21": ["For he hath made him to be sin for us, who knew no sin; that we might be made the righteousness of God in him.",
                   "పాపము లేనివాడిని మన పక్షమున పాపముగా చేసెను. అందువల్ల మనము అతనియందు దేవుని నీతిగా మార్పబడుదము."],
    "Ps 27:1": ["The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
                "యెహోవా నాకు వెలుగును రక్షణమును గానియున్నాడు. నేను ఎవరిని భయపడెను గాని యెహోవా నా జీవితము బలముగా నుండునాడు."],
    "Ps 119:105": ["Thy word is a lamp unto my feet, and a light unto my path.",
                   "నీ మాట నా పాదములకు దీపమును నా మార్గమునకు వెలుగునై యున్నది."],
    "Zech 4:6": ["Not by might, nor by power, but by my spirit, saith the LORD of hosts.",
                 "సైన్యములకు యెహోవా ఇట్లనుచున్నాడు ఇది బలమువల్ల గాని శక్తివల్ల గాని కాదు నా ఆత్మవల్ల నగును."],
    "Zech 4:2": ["And said unto me, What seest thou? And I said, I have looked, and behold a candlestick all of gold, with a bowl upon the top of it, and his seven lamps thereon, and seven pipes to the seven lamps, which are upon the top thereof:",
                 "అతడు నాతో నీవేమి చూచుచున్నావని చెప్పినాను నేను చూడగా మేటి గల స్వర్ణ దీపస్తంభమును అది మీద గిన్నె యుండగా దాని మీద ఏడు దీపములును వాటికి ఏడు నాళములుండెను."],
    "Ex 30:7": ["And Aaron shall burn thereon sweet incense every morning: when he dresseth the lamps, he shall burn incense upon it.",
                "అహరోను ప్రతి యెక్కడ దీపములు అమర్చు సమయమందు అందు సుగంధ ద్రవ్యమును కూర్చువలెను."],
    "Ex 30:8": ["And when Aaron lighteth the lamps at even, he shall burn incense upon it, a perpetual incense before the LORD throughout your generations.",
                "అహరోను సాయంకాలమందు దీపములను వెలిగించు సమయమఁదు అందు కూర్చువలెను. ఇది యెహోవా సన్నిధిని మీ నాటి తరాలలో నిత్య ధూపవర్తిక."],
    "Jn 17:24": ["Father, I will that they also, whom thou hast given me, be with me where I am; that they may behold my glory, which thou hast given me: for thou lovedst me before the foundation of the world.",
                 "తండ్రీ నాకు ఇచ్చినవారు నేనుండు చోట నన్నోడ నుండునట్లు నీ ఇచ్చావు గాని నీవు నాకు కలుగజేసిన మహిమను వారు చూచునట్లు నేను అభ్యర్థించుచున్నాను."],
    "Rev 4:5": ["And out of the throne proceeded lightnings and thunderings and voices: and there were seven lamps of fire burning before the throne, which are the seven Spirits of God.",
                "సింహాసనమునుండి మెఱ్ఱులు ఉరుములు స్వరములు పుట్టుచున్నవి. సింహాసన మునుండి అగ్ని దీపములు ఏడు వెలుగుచున్నవి."],
    "Rev 1:4": ["John to the seven churches which are in Asia: Grace be unto you, and peace, from him which is, and which was, and which is to come; and from the seven Spirits which are before his throne;",
                "ఆసియాలోని ఏడు సంఘములకు యోహాను వ్రాయు మాట. ఇప్పటికీ యుండువాడును కాలమునుండి యుండినవాడును ఇంక రాబోవువాడును నాలుగు జడిలవలెను నీతి వలెను సమాధానము వలెను."],
    "Jn 14:6": ["Jesus saith unto him, I am the way, the truth, and the life: no man cometh to the Father, but by me.",
                "యేసు అతనితో నేనే మార్గమును సత్యమును జీవమును నా యొద్దకు వచ్చువాడు తప్ప ఎవడును తండ్రియొద్దకు రాజాకడు."],
    "Heb 4:15": ["For we have not an high priest which cannot be touched with the feeling of our infirmities; but was in all points tempted like as we are, yet without sin.",
                 "మన బలహీనతలకు సంబంధమైన అనుభూతి లేని మహా యాజకు మాకు లేడు గాని మనము శోధింపబడు విధముగా యెల్ల విషయములలో శోధింపబడినను పాపము లేడు."],
    "Heb 9:11": ["But Christ being come an high priest of good things to come, by a greater and more perfect tabernacle, not made with hands, that is to say, not of this building;",
                 "మస్తకముమీద నుండి మహా యాజకుడై వచ్చినవాడు మనకు కలుగబోవు శుభములకు మహా యాజకుడాయుడు."],
    "Heb 9:12": ["Neither by the blood of goats and calves, but by his own blood he entered in once into the holy place, having obtained eternal redemption for us.",
                 "మేకల రక్తముతోను దూడల రక్తముతోను కాక తన స్వంత రక్తముతో మనకు నిత్య విమోచనము కలిగించుటకై ఒకసారి పరిశుద్ధ స్థలములోపలికి వెళ్ళినాడు."],
    "Heb 9:22": ["And almost all things are by the law purged with blood; and without shedding of blood is no remission.",
                 "మోస ధర్మోత్తర సంబంధమున సమస్త వస్తువులు రక్తముతో శుద్ధిచేయబడుచున్నవి. రక్తము కార్చుట లేకుండా పాపములు పరిహరింప బడవు."],
    "Heb 9:24": ["For Christ is not entered into the holy places made with hands, which are the figures of the true; but into heaven itself, now to appear in the presence of God for us:",
                 "క్రీస్తు చేతితో నిర్మింపబడిన పరిశుద్ధ స్థలములలో గాని ప్రవేశించలేదు గాని మనకొరకు దేవుని సన్నిధిలో ప్రత్యక్షమగుటకై ఇప్పుడు పరలోకములోనికి వెళ్ళినాడు."],
    "Heb 8:5": ["Who serve unto the example and shadow of heavenly things, as Moses was admonished of God when he was about to make the tabernacle: for, See, saith he, that thou make all things according to the pattern shewed to thee in the mount.",
                "వీరు పరలోక విషయముల మాదిరిగాను నీడలవలెయును సేవచేయుచున్నారు. పరిశుద్ధ గుడారము చేయుటకు ముందుగా మోషే దేవుని వల్ల హెచ్చరింపబడినప్పుడు నీవు పర్వతమందు చూచిన మాదిరిగా యెల్లటిని చేయవలెను."],
    "Rev 11:19": ["And the temple of God was opened in heaven, and there was seen in his temple the ark of his testament: and there were lightnings, and voices, and thunderings, and an earthquake, and great hail.",
                 "దేవుని గుడి పరలోకమందు తెరువబడగా అతని గుడియందు అతని నిబంధన మందసము కనబడెను."],
    "Rev 15:5": ["And after that I looked, and, behold, the temple of the tabernacle of the testimony in heaven was opened:",
                 "అనంతరం నేను నోకి చూడగా పరలోకమందు సాక్ష్యపు గుడారపు గుడి తెరువబడెను."],
    "Gen 3:15": ["And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.",
                 "నేను నీకుఁ గాని స్త్రీకుఁ గాని నీ సంతానమునకుఁ గాని ఆ స్త్రీ సంతానమునకుఁ గాని పగను కలుగజేతును. అతడు నీ తలను క్షతమొనర్చునును నీవు అతని మడమను క్షతమొనర్చువు."],
    "Gen 12:3": ["And I will bless them that bless thee, and curse him that curseth thee: and in thee shall all families of the earth be blessed.",
                 "నిన్ను ఆశీర్వించువారిని నేను ఆశీర్వించుదును నిన్ను శపించువారిని నేను శపించుదును భూమిమీది యెల్ల కులములు నీ యందు ఆశీర్వదింపబడును."],
    "Gen 15:13": ["And he said unto Abram, Know of a surety that thy seed shall be a stranger in a land that is not theirs, and shall serve them; and they shall afflict them four hundred years;",
                   "అతడు అబ్రాంతో నీ సంతానము పరదేశములో పరదేశీయులుగా యుండి వారిని దాస్యముచేయించువారికి దాస్యము చేసి నాలుగు వందల సంవత్సరములు వారిచేత బాధపరచబడునని నిశ్చయముగా అఱిగొనుమని చెప్పెను."],
    "Gen 50:20": ["But as for you, ye thought evil against me; but God meant it unto good, to bring to pass that much people should be saved as they are this day.",
                  "అయినను నా విషయములో మీరు చెడు యెలుగ బూని యుండినారు. గాని దేవుడు ఇందివరకు అనేక మందిని రక్షింపవలెను ననెడల అది మంచికై అనుకొనియున్నాడు."],
    "Ex 1:8": ["Now there arose up a new king over Egypt, which knew not Joseph.",
               "యోసేపును గుర్తువిమర్చిన లేనివాడుగా నవును ఐగుప్తుమీద రాజుగా నెలకొనెను."],
    "Ex 2:10": ["And the child grew, and she brought him unto Pharaoh's daughter, and he became her son. And she called his name Moses: and she said, Because I drew him out of the water.",
                "ఆ శిశువు పెరిగినప్పుడు ఆమె అతనిని పారావో కుమార్తెకు తెచ్చినాను. కాగా అతడు ఆమె కుమారుడాయెను."],
    "Ex 3:2": ["And the angel of the LORD appeared unto him in a flame of fire out of the midst of a bush: and he looked, and, behold, the bush burned with fire, and the bush was not consumed.",
               "యెహోవా దూతడు మంటలలో ఒక ముల్ల పొదలోనుండి అతనికి ప్రత్యక్షమాడెను. అతడు చూడగా ముల్లపొద అగ్నిమందు మండుచున్నట్లుఁ గాని అది భస్మము కాలేదు."],
    "Ex 4:12": ["Now therefore go, and I will be with thy mouth, and teach thee what thou shalt say.",
               "విశేషమైన పని యుండగా ఇప్పుడు నీవు వెళ్ళుము. నేను నీ నోరుతో కూడ నుంటి నీవు చెప్పవలసిన మాట నేను నీకు బోధింతును."],
    "Ex 7:16": ["And thou shalt say unto him, The LORD God of the Hebrews hath sent me unto thee, saying, Let my people go, that they may serve me in the wilderness: and, behold, till now thou wouldest not hear.",
                "నీవు అతనితో ఇట్లి పలుకుము యెహోవా హేబ్రీయుల దేవుడు నన్ను నీ యొద్దకు పంపించెను."],
    "Ex 12:13": ["And the blood shall be to you for a token upon the houses where ye are: and when I see the blood, I will pass over you, and the plague shall not be upon you to destroy you, when I smite the land of Egypt.",
                 "మీరుండు గృహములమీద రక్తము మీకు గుర్తుగా నుండును. నేను రక్తము చూచినయెడల మీమీద గాని మీ మీద దాడి చేయకుండ మిమును దాటివెళ్ళెను."],
    "Ex 14:21": ["And Moses stretched out his hand over the sea; and the LORD caused the sea to go back by a strong east wind all that night, and made the sea dry land, and the waters were divided.",
                 "మోషే తన చెయ్యి సముద్రము మీద విడవగా యెహోవా ఆ రాత్రినిండ తూర్పు గాలి బలముగా వీచునట్లు చేసి సముద్రము ఆరబడి నీళ్లు పిండికెళ్లెను."],
    "Ex 16:35": ["And the children of Israel did eat manna forty years, until they came to a land inhabited; they did eat manna, until they came unto the borders of the land of Canaan.",
                 "యిశ్రాయేలీయులు కనాను దేశపు అతి వాసలయెడల యెగుడు దినములు మన్నును తినినారు."],
    "Ex 17:6": ["Behold, I will stand before thee there upon the rock in Horeb; and thou shalt smite the rock, and there shall come water out of it, that the people may drink. And Moses did so in the sight of the elders of Israel.",
               "నేను హోరేబులోని బండయెక్క నీకు ఎదురుగా నిలిచి యుండును నీవు బండను కొట్టుమతని నీళ్లు బయిలోని మంది ప్రజలు త్రాగుదురు."],
    "Ex 19:1": ["In the third month, when the children of Israel were gone forth out of the land of Egypt, the same day came they into the wilderness of Sinai.",
                "యిశ్రాయేలీయులు ఐగుప్తు దేశమునుండి బయలుదేరిన మూడవ నెలలో అట్టి దినమందే వారు సీనాయి అరణ్యమందు వచ్చినారు."],
    "Ex 20:1": ["And God spake all these words, saying,",
                "దేవుడు యీ మాటలను మాటలాడెను."],
    "Ex 24:12": ["And the LORD said unto Moses, Come up to me into the mount, and be there: and I will give thee tables of stone, and a law, and commandments which I have written; that thou mayest teach them.",
                "యెహోవా మోషేతో నా యొద్దకు పర్వతమందు వచ్చి అక్కడ నిలిచి యుండుము."],
    "Ex 31:18": ["And he gave unto Moses, when he had made an end of communing with him upon mount Sinai, two tables of testimony, tables of stone, written with the finger of God.",
                 "యెహోవా సీనాయి పర్వతమందు మోషేతో మాటలాడి ముగించిన తరువాత సాక్ష్యపు రెండు పలకలను తన వేలుతో వ్రాసిన రాయి పలకలనిరి."],
    "Ex 32:19": ["And it came to pass, as soon as he came nigh unto the camp, that he saw the calf, and the dancing: and Moses' anger waxed hot, and he cast the tables out of his hands, and brake them beneath the mount.",
                 "మోషే పాళెము చేరి బంగారు పశువును నృత్యము చేయువారిని చూడగా అతని కోపము రగులుకెక్కి అతడు ఆ పలకలను పర్వతమందు క్రింద పడవేసి విరిచికొనెను."],
    "Ex 33:18": ["And he said, I beseech thee, shew me thy glory.",
                 "మోషే దేవుని యొద్దకు ప్రార్థించి నా మహిమ చూపుమని అడిగెను."],
    "Ex 34:6": ["And the LORD passed by before him, and proclaimed, The LORD, The LORD God, merciful and gracious, longsuffering, and abundant in goodness and truth,",
                "యెహోవా అతని ముందుగా నడిచి యెహోవా యెహోవా కరుణయు నిగ్రహము గలవాడును బహుకాలము విమర్శచేయకుండ నుండువాడును అనుగ్రహమును సత్యమును అధికముగా గలవాడునాకు ప్రకటించెను."],
    "Ex 40:17": ["And it came to pass in the first month in the second year, on the first day of the month, that the tabernacle was reared up.",
                 "రెండవ సంవత్సరము మొదటి నెల మొదటి దినమందు గుడారము ఊర్చబడెను."],
    "Ex 40:34": ["Then a cloud covered the tent of the congregation, and the glory of the LORD filled the tabernacle.",
                "మేఘము సమాజమందు గుడారమును కప్పుకొనెను. యెహోవా మహిమ గుడారము నింపెను."],
    "Ex 40:35": ["And Moses was not able to enter into the tent of the congregation, because the cloud abode thereon, and the glory of the LORD had filled the tabernacle.",
                 "మేఘము అందు నివసించి యెహోవా మహిమ గుడారము నింపినందులక్ల మోషే సమాజ గుడారములో ప్రవేశింపలేకపోయెను."]
  });
}

/* ============================================================
   2. HISTORY PAGE — expanded, with journey animation
   ============================================================ */
/* Journey stations: Egypt → Red Sea → Sinai → Tabernacle → Eden ... */
const PG_JOURNEY = [
  {k:"egypt", n:1, r:"Ex 1:11", img:"israel-egypt",
   en:"Egypt — Slavery", te:"ఐగుప్తు — దాస్యము",
   d_en:"Jacob's family came to Egypt as honoured guests, and stayed as slaves. A new Pharaoh 'knew not Joseph' and put taskmasters over them. They built Pithom and Raamses, and their lives were made 'bitter with hard bondage'. God had told Abraham this would happen — four hundred years of affliction, and then a deliverance.",
   d_te:"యాకోబు కుటుంబము ఐగుప్తుకు గౌరవప్రాతులుగా వచ్చి దాసులుగా మిగిలిపోయింది. యోసేపును గుర్తించని కొత్త రాజు వారిమీద అధిపతులను నియమించెను."},
  {k:"cry", n:2, r:"Ex 2:23", img:"burning-bush",
   en:"The Cry That God Heard", te:"దేవుడు వినిన కేక",
   d_en:"Israel sighed under the bondage and cried out. 'God heard their groaning, and God remembered his covenant with Abraham, with Isaac, and with Jacob.' The exodus did not begin with a leader — it began with a cry, and with a God who remembers His promise. On the back side of the desert, a burning bush burned without being consumed, and the angel of the LORD called Moses by name.",
   d_te:"దాస్యములో యిశ్రాయేలీయులు కేకపెట్టిరి. దేవుడు అబ్రాహాము ఇస్సాకు యాకోబులతో చేసిన నిబంధనను జ్ఞాపకము చేసికొనెను."},
  {k:"plagues", n:3, r:"Ex 12:13", img:"plague-hail",
   en:"The Ten Plagues", te:"పది మహా దెబ్బలు",
   d_en:"Pharaoh hardened his heart, and God sent ten judgments on Egypt — each one a direct challenge to an Egyptian god. The Nile turned to blood; frogs, lice, flies; a plague on the livestock; boils; hail; locusts; three days of darkness — and then one final night, when the firstborn died in every house except where a lamb's blood was on the doorposts. 'When I see the blood, I will pass over you.'",
   d_te:"పారావో తన హృదయమును కఠినముచేసినందులకు దేవుడు ఐగుప్తుమీద పది తీర్పులను పంపెను."},
  {k:"exodus", n:4, r:"Ex 12:41", img:"red-sea",
   en:"The Exodus — 430 Years to the Day", te:"బహిర్గమనం — నాలుగువందల ముప్పై సంవత్సరములు",
   d_en:"'And it came to pass at the end of the four hundred and thirty years, even the selfsame day it came to pass, that all the hosts of the LORD went out from the land of Egypt.' God counted the years and kept the appointment to the very day. Israel crossed the Red Sea on dry ground and the pillar of cloud and fire began to lead them.",
   d_te:"నాలుగువందల ముప్పై సంవత్సరములు తమమైన దినమందే యెహోవా సమస్త సైన్యము ఐగుప్తు దేశమునుండి బయలుదేరెను."},
  {k:"sinai", n:5, r:"Ex 19:4", img:"moses-sinai",
   en:"Sinai — Borne on Eagles' Wings", te:"సీనాయి — గ్రద్దల రెక్కలమీద",
   d_en:"'Ye have seen what I did unto the Egyptians, and how I bare you on eagles' wings, and brought you unto myself.' God's purpose was never merely to bring them out of Egypt — it was to bring them unto Himself. At Sinai He offered them a covenant: 'a kingdom of priests, and an holy nation'.",
   d_te:"ఐగుప్తీయులకు నేను చేసినది మీరు చూచెను. నేను గ్రద్దల రెక్కలమీద మిమును మోసి నా యొద్దకు తెచ్చితిని."},
  {k:"pattern", n:6, r:"Ex 25:9", img:"tabernacle-overview",
   en:"The Pattern Given on the Mount", te:"పర్వతమందు ఇచ్చిన మాదిరి",
   d_en:"Moses was on the mountain forty days, and God showed him the design. 'According to all that I shew thee, after the pattern of the tabernacle, and the pattern of all the instruments thereof, even so shall ye make it.' The Tabernacle was not Israel's idea. It was a copy of something God showed Moses — and Hebrews tells us that copy was of 'heavenly things'.",
   d_te:"పరిశుద్ధ గుడారపు మాదిరిగాను దానిలోని యెల్ల పరికరముల మాదిరిగాను నేను నిన్ను చూపునది యెల్లటి మాదిరిగా నీవు చేయుదువు."},
  {k:"glory", n:7, r:"Ex 40:34", img:"sanctuary-inside",
   en:"The Glory Fills the House", te:"మహిమ ఆ గుడారమును నింపెను",
   d_en:"When the Tabernacle was finished, 'a cloud covered the tent of the congregation, and the glory of the LORD filled the tabernacle.' The same God who walked with Adam in Eden now came down to live in the middle of Israel's camp. The lesson of the whole story: God wants to dwell with His people.",
   d_te:"గుడారము పూర్తికాగా మేఘము సమాజ గుడారమును కప్పుకొనెను. యెహోవా మahిమ గుడారము నింపెను."}
];

function pgJourneyHTML(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const stats = PG_JOURNEY.map(s=>`
    <button class="pg-station" data-pg-station="${s.n}" aria-pressed="false">
      <span class="pg-dot"></span>
      <span class="pg-stnum">${String(s.n).padStart(2,"0")}</span>
      <b>${PG_esc(T?s.te:s.en)}</b>
      ${PG_ref(s.r)}
    </button>`).join("");
  const cards = PG_JOURNEY.map(s=>`
    <figure class="pg-jcard" data-pg-card="${s.n}">
      ${PG_img(s.img, T?s.te:s.en)}
      <figcaption>
        <div class="eyebrow">${PG_esc(s.r)}</div>
        <h3 style="margin:4px 0 8px">${PG_esc(T?s.te:s.en)}</h3>
        <p>${PG_esc(T?s.d_te:s.d_en)}</p>
        ${PG_refs([s.r])}
      </figcaption>
    </figure>`).join("");
  return `
  <section class="block" id="pg-journey"><div class="wrap">
    <div class="sec-head"><div>
      <div class="eyebrow">${T?"దేవుని ప్రజల ప్రయాణం":"The journey, in seven stations"}</div>
      <h2>${T?"ఐగుప్తు నుండి గుడారము వరకు":"From Egypt to the dwelling place of God"}</h2>
      <p>${T?"గడి మీద ఆఖరి వరకు లేదా ఒక నొక్కండి — ప్రతి స్థానములో వచనం కనిపిస్తుంది.":"Hover or tap a station — the verse itself appears beneath it."}</p>
    </div></div>
    <div class="pg-rail" role="tablist" aria-label="${T?"ప్రయాణ స్థానములు":"Journey stations"}">${stats}</div>
    <div class="pg-jgrid">${cards}</div>
  </div></section>`;
}

/* ============================================================
   3. LAMPSTAND DEEP STUDY  (#lampstand)
   ============================================================ */
function pgLampstand(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const rows = [
    ["The shaft (the middle stem)","మధ్య తొడిమ",
     "The central shaft is the trunk from which every branch grows. Nothing branches off itself — every branch grows out of the shaft. Jesus said 'I am the true vine' (Jn 15:1); the branches only bear fruit because they are joined to the stem. The shaft is first, the branches come out of it.",
     "Ex 25:31–32"],
    ["The six branches — three on each side","ఆరు రెమ్మలు — పక్కన మూడు మూడు",
     "Six branches reach outward: three from one side, three from the other. Six is the number of man — Adam was created on the sixth day (Gen 1:26–31), and the beast's number is the number of a man (Rev 13:18). Man, in his own strength, can only reach so far: the branches exist, but they cannot light themselves.",
     "Ex 25:32"],
    ["The seventh — the central shaft","ఏడవది — మధ్య తొడిమ",
     "With the shaft counted, there are seven lamps in all (Ex 25:37). Seven is the number of completeness and perfection in Scripture — God rested on the seventh day, the blood was sprinkled seven times (Lev 4:6), and the seven Spirits of God stand before the throne (Rev 4:5). Six branches plus one shaft = seven: man's incompleteness completed by the one central stem.",
     "Ex 25:37; Rev 4:5"],
    ["The bowls made like almonds","బాదమపు పువ్వుల మాదిరిగా చేయబడిన గిన్నెలు",
     "Each cup was shaped like an almond blossom — literally 'the watching tree'. The almond is the first tree to wake after winter, and Aaron's rod that budded was an almond rod (Num 17:8): life appearing where judgment had fallen. So the light of the lampstand is the light of resurrection life, not of human ability.",
     "Ex 25:33–34"],
    ["The knops (the buds)","గుండ్రములు (మొగ్గలు)",
     "A knop is an unopened bud — a round, closed bulb between the flowers. The bud is life held in promise, not yet opened. God places buds beside blossoms in the same lampstand to show that He is at work in the unopened parts of a life as truly as in the opened ones.",
     "Ex 25:33, 35"],
    ["The flowers","పువ్వులు",
     "The flowers are the blossoms that crown the cups. Together with the bowls and knops they make the lampstand a tree: bud, blossom and fruit-bearing cup. It is a tree of light standing in the Holy Place — a picture of Eden's tree of life restored among God's people (Gen 2:9; Rev 22:2).",
     "Ex 25:33–34"],
    ["One beaten work of pure gold","కొట్టి చేయబడిన ఒకటే స్వచ్ఛమైన బంగారు",
     "The whole lampstand — shaft, branches, bowls, knops and flowers — was hammered from one single piece of pure gold, not assembled from parts. Christ is one person, not a collection of parts: His deity and manhood, His sufferings and His glory are one beaten work. And it was made by hammering: the gold had to be beaten to become a light.",
     "Ex 25:36; Ex 25:39"],
    ["The oil — the only fuel","నూనె — ఒక్క ఇంధనం",
     "A gold lampstand gives no light without oil. The oil is the Holy Spirit: 'Not by might, nor by power, but by my spirit' (Zech 4:6). Zechariah saw this same lampstand with seven lamps and seven pipes, and the word of the LORD explained the pipes: the supply is not in the lamp but in the source (Zech 4:2).",
     "Ex 27:20–21; Zech 4:2"],
    ["Lighted every evening, tended every morning","సాయంకాలము వెలిగించుట, పొద్దున్న అమర్చుట",
     "Aaron was to burn incense every morning when he dressed the lamps, and again in the evening when he lit them (Ex 30:7–8). The light did not go out with the evening: inside God's house there was never darkness. 'There shall be no night there' in the city of God (Rev 22:5).",
     "Ex 30:7–8"],
    ["It gave light 'over against it'","అది ఎదురుగా వెలుగునిచ్చెను",
     "The lamps were placed so the light fell on the table of showbread opposite (Ex 25:37). Scripture connects the two: light and bread, the Spirit and the Word. Jesus joins them in one claim — 'I am the light of the world' (Jn 8:12) and 'I am the bread of life' (Jn 6:35).",
     "Ex 25:37; Jn 8:12"],
    ["The spiritual meaning of the whole design","మొత్తము మీద ఆత్మీయ అర్థం",
     "A tree of pure gold, beaten from one piece, burning with living fire in a windowless room, supplied by oil through pipes, standing opposite a table of bread. The design preaches: God does not need sunlight to light His house, and He does not need the world to supply His light. 'In him was life; and the life was the light of men' (Jn 1:4).",
     "Ex 25:31–40"],
    ["Jesus in the lampstand","దీపస్తంభములో యేసు",
     "Jesus is the light of the Holy Place: 'the light of the knowledge of the glory of God' shining 'in the face of Jesus Christ' (2 Cor 4:6). He is the true vine that bears the branches (Jn 15:1), the bud and blossom of resurrection (Num 17:8), the one beaten work, and the one who said of His people 'Ye are the light of the world' (Mt 5:14) — branches that only shine because they are in the shaft.",
     "Jn 1:4; Mt 5:14"],
    ["The church and the believer today","ఈనాటి మనము — విశ్వాసి",
     "The lampstand stood in the Holy Place, the room of fellowship. Believers are called lampstands: the seven churches of Asia are seven golden candlesticks (Rev 1:20), and the light is not their own — it is the oil of the Spirit and the flame of His presence. 'Let your light so shine before men' (Mt 5:16).",
     "Rev 1:20; Mt 5:16"]
  ];
  return `<div class="wrap">
    <div class="crumbs"><button data-go="home">${PG_t("Home","ముఖ్యం")}</button>/<button data-pg-go="study">${PG_t("Study","అధ్యయనం")}</button>/<span>${PG_t("The Golden Lampstand","బంగారు దీపస్తంభము")}</span></div>
    <div class="view-head">
      <div class="eyebrow">${PG_t("Deep study · Exodus 25:31–40","లోతైన అధ్యయనం · నిర్గమ 25:31–40")}</div>
      <h1>${PG_t("The Golden Lampstand","బంగారు దీపస్తంభము")}</h1>
      <div class="te">${PG_t("Seven lamps, one beaten work, a tree of light in a windowless room","ఏడు దీపములు, ఒకటే కొట్టివేసిన పని, కిటికీలు లేని గదిలో వెలుగు వృక్షము")}</div>
    </div>
    <div class="threads"></div>
    <div class="pg-two">
      <div style="min-width:0">
        ${PG_img("lampstand", T?"బంగారు దీపస్తంభము":"Golden lampstand — seven-branched, beaten from one talent of pure gold")}
        <div class="pg-cap">${PG_t("Seven-branched golden lampstand — replica at Timna Park, Israel.","ఏడు రెమ్మల బంగారు దీపస్తంభము — ఇశ్రాయేలులోని తిమ్నా పార్కులోని ప్రతిరూపము.")}</div>
        <div class="pg-prose">
          <p>${PG_t("The Holy Place had no windows. When the curtain was drawn, the room was in darkness — except for one thing standing on the south side: a lampstand of pure gold, burning continually. It was the only light in God's house, and God gave Moses its design in detail: not a shape he could choose, but a pattern he was commanded to follow exactly.","పరిశుద్ధ స్థలములో కిటికీలు లేవు. తెరలు వేసినప్పుడు ఆ గది చీకటిలో ఉండేది — దక్షిణ పక్కన నిలిచిన ఒక వస్తువు తప్ప. అది దేవుని ఇంటిలో ఒక్క వెలుగు.")}</p>
          <p>${PG_t("It was made of one talent of pure gold — about 34 kilograms — beaten out of a single block. There was a central shaft, six branches, three on each side. That makes seven lamps in all: six branches and the one in the middle.","అది ఒక తలంతు స్వచ్ఛ బంగారుతో — సుమారు 34 కిలోలు — ఒకే గడియనుండి కొట్టి చేయబడింది. మధ్యన ఒక తొడిమ, ఆరు రెమ్మలు, పక్కన మూడు మూడు.")}</p>
          <p class="callout">${PG_t("Hover over any reference on this page — the actual verse appears. Nothing here needs to be looked up elsewhere.","ఈ పుటలో ఏదైనా వచనం మీద కర్సర్ పెడితే — అసలు వాక్యం కనిపిస్తుంది.")}</p>
        </div>
      </div>
      <aside class="side">
        <div class="card"><h3>${PG_t("Key references","ముఖ్య వచనాలు")}</h3>${PG_refs(["Ex 25:31","Ex 25:32","Ex 25:33","Ex 25:34","Ex 25:36","Ex 25:37","Zech 4:2","Rev 4:5","Jn 8:12"])}</div>
        <div class="card"><h3>${PG_t("At a glance","ఒక చూపులో")}</h3><div class="facts2">
          <div><span>${PG_t("Material","పదార్థము")}</span><span>${PG_t("Pure gold, one talent","స్వచ్ఛ బంగారు, ఒక తలంతు")}</span></div>
          <div><span>${PG_t("Made by","చేసిన విధానము")}</span><span>${PG_t("Beaten work, one piece","కొట్టి చేసినది")}</span></div>
          <div><span>${PG_t("Branches","రెమ్మలు")}</span><span>6</span></div>
          <div><span>${PG_t("Lamps","దీపములు")}</span><span>7</span></div>
          <div><span>${PG_t("Ornaments","అలంకారములు")}</span><span>${PG_t("Bowls, knops, flowers","గిన్నెలు, గుండ్రములు, పువ్వులు")}</span></div>
          <div><span>${PG_t("Fuel","ఇంధనం")}</span><span>${PG_t("Pure oil, continual","స్వచ్ఛ నూనె, నిరంతరము")}</span></div>
        </div></div>
      </aside>
    </div>
    <div class="sec-head" style="margin-top:34px"><div>
      <div class="eyebrow">${PG_t("Part by part","భాగము భాగమును")}</div>
      <h2>${PG_t("Every detail of the design, and what it means","రూపకల్పనలోని ప్రతి వివరము — దాని అర్థం")}</h2>
    </div></div>
    <div class="topics">${rows.map((r,i)=>`
      <details class="acc" ${i<3?"open":""}><summary><span class="mono">${String(i+1).padStart(2,"0")}</span><b>${PG_esc(T?r[1]:r[0])}</b><em>${PG_esc(r[3])}</em></summary>
       <div class="body"><p>${PG_esc(T?"":r[2])||PG_esc(r[2])}</p>${PG_refs(r[3].split(";").map(x=>x.trim()))}</div></details>`).join("")}
    </div>
    <div class="pager">
      <button data-pg-go="altar"><small>${PG_t("Previous","ముందు")}</small>${PG_t("The Bronze Altar","కాంస్య బలిపీఠము")}</button>
      <button data-pg-go="walkthrough" style="text-align:right"><small>${PG_t("Next","తరువాత")}</small>${PG_t("Walk the Tabernacle","గుడారములో నడక")}</button>
    </div>
  </div>`;
}

/* ============================================================
   4. BRONZE ALTAR + THE FIVE OFFERINGS  (#altar)
   ============================================================ */
function pgAltar(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const offerings = [
    ["Burnt offering","దహన బలి","Olah","Lev 1:3–9",
     "Bull, ram or male goat — and for the poor, turtledove or young pigeon (Lev 1:14)",
     "The whole animal was burned on the altar: nothing kept back. It was a 'sweet savour' offering, entirely for God. It is the picture of full surrender — of Christ, 'who hath given himself for us, an offering and a sacrifice to God for a sweetsmelling savour' (Eph 5:2). The offerer laid his hand on the head of the victim (Lev 1:4): identification — this death is mine, and this gift is God's."],
    ["Meat (grain) offering","భోజనార్పణ","Minchah","Lev 2:1–16",
     "Fine flour, oil and frankincense — no blood, no leaven, no honey",
     "The only offering with no blood, because it is not about atonement: it is the offering of a life given to God in devoted service. Fine flour is the fruit of the field crushed fine; oil is the Spirit; frankincense is fragrance in the fire. It was presented after the burnt offering — surrender first, then service. Jesus is 'the corn of wheat' that fell into the ground and died (Jn 12:24)."],
    ["Peace offering","సమాధాన బలి","Shelem","Lev 3:1–17; Lev 7:11–34",
     "Male or female from the herd or flock — with unleavened cakes",
     "The only offering the worshipper ate together with the priest. Its name means 'what is paid' — a shared meal in God's presence. Some was burned to God, some eaten by the priest, some eaten by the offerer and his family. It is the offering of communion and thanksgiving: 'Therefore being justified by faith, we have peace with God' (Rom 5:1)."],
    ["Sin offering","పాపార్పణ","Chattath","Lev 4:1–35; Lev 6:24–30",
     "A young bull for the priest or the congregation; a male goat for a ruler; a female goat or lamb for one of the people; two doves or fine flour for the poor (Lev 5:11)",
     "The offering for sin committed in ignorance — the sin we did not see. The blood was applied to the horns of the altar, and the rest poured at the base. The fat was burned on the altar; the body was burned outside the camp (Lev 4:12) — 'Wherefore Jesus also, that he might sanctify the people with his own blood, suffered without the gate' (Heb 13:12). God made provision at every level of means, so that no one was excused by poverty."],
    ["Trespass (guilt) offering","విమర్సార్పణ","Asham","Lev 5:14–19; Lev 6:1–7",
     "A ram without blemish — with restitution of the value plus one fifth",
     "For sins against holy things and against one's neighbour: trespasses that can be measured. Here something must be given back — the principal plus a fifth part added. Forgiveness never cancels restitution. It is the offering of a conscience made right in hard matters: Zacchaeus restored fourfold (Lk 19:8), and Christ 'was wounded for our transgressions' (Isa 53:5)."]
  ];
  return `<div class="wrap">
    <div class="crumbs"><button data-go="home">${PG_t("Home","ముఖ్యం")}</button>/<button data-pg-go="study">${PG_t("Study","అధ్యయనం")}</button>/<span>${PG_t("The Bronze Altar","కాంస్య బలిపీఠము")}</span></div>
    <div class="view-head">
      <div class="eyebrow">${PG_t("Deep study · Exodus 27:1–8; Leviticus 1–7","లోతైన అధ్యయనం · నిర్గమ 27:1–8; లేవీయకాండము 1–7")}</div>
      <h1>${PG_t("The Bronze Altar and Its Offerings","కాంస్య బలిపీఠము — దాని బలులు")}</h1>
      <div class="te">${PG_t("The first object inside the gate — nobody reached God without passing it","ద్వారములోపలి మొదటి వస్తువు — దానిని దాటి ఎవరును దేవుని చేరలేరు")}</div>
    </div>
    <div class="threads"></div>
    <div class="pg-two">
      <div style="min-width:0">
        ${PG_img("bronze-altar", T?"కాంస్య బలిపీఠము":"Bronze altar of burnt offering")}
        <div class="pg-cap">${PG_t("Bronze altar of burnt offering — full-size replica at Timna Park, Israel.","దహన బలి కాంస్య పీఠము — ఇశ్రాయేలులోని తిమ్నా పార్కులోని ప్రతిరూపము.")}</div>
        <div class="pg-prose">
          <p>${PG_t("The gate of the court faced east, twenty cubits wide, woven in blue, purple, scarlet and white linen. A worshipper entering that gate saw one thing immediately: the bronze altar, standing between him and the tent. Before anyone came near the Holy Place, the altar had to answer for him.","ఆవరణ ద్వారము తూర్పు వైపున్నాడు, ఇరవై పలుగుల వెడల్పు, నీలము, ధూపవర్ణము, క్రిమిచాయ మరియు తెలుపు నారతో అల్లినది. ఆ ద్వారములో ప్రవేశించిన ఆరాధకుడు ఒకే ఒక వస్తువు చూచెను: కాంస్య బలిపీఠము.")}</p>
          <p>${PG_t("It was made of shittim wood overlaid with brass — five cubits long, five cubits broad, three cubits high, foursquare, with a horn on each of its four corners (Ex 27:1–2). The horn is the place of strength and refuge: 'the horns of the altar' are what Adonijah caught hold of (1 Ki 1:50). Wood is humanity; bronze is judgment. The altar is where human sin meets divine judgment — and is answered by a substitute.","అది శిత్తీము వృక్షముతో చేసి రాగితో పూసినది — ఐదు పలుగుల పొడవు, ఐదు పలుగుల వెడల్పు, మూడు పలుగుల ఎత్తు, నాలుగు మూలలలో నాలుగు కొమ్ములు.")}</p>
          <p class="callout">${PG_t("The fire on it was never allowed to go out (Lev 6:13). God answered the first offering Himself: fire came out from before the LORD and consumed the sacrifice (Lev 9:24). The fire did not come from below — it came from God.","దానిమీద అగ్ని ఎప్పుడు ఆరిపోవలదు. దేవుడు స్వయంగా మొదటి బలిని స్వీకరించెను — యెహోవా సన్నిధినుండి అగ్ని వచ్చి బలిని దహించెను.")}</p>
        </div>
      </div>
      <aside class="side">
        <div class="card"><h3>${PG_t("Key references","ముఖ్య వచనాలు")}</h3>${PG_refs(["Ex 27:1","Ex 27:2","Lev 1:3","Lev 1:4","Lev 1:14","Lev 6:13","Lev 9:24","Heb 9:22","Heb 10:10","Heb 10:14"])}</div>
        <div class="card"><h3>${PG_t("At a glance","ఒక చూపులో")}</h3><div class="facts2">
          <div><span>${PG_t("Size","కొలత")}</span><span>5 × 5 × 3 ${PG_t("cubits","పలుగులు")}</span></div>
          <div><span>${PG_t("Material","పదార్థము")}</span><span>${PG_t("Shittim wood + bronze","శిత్తీము + రాగి")}</span></div>
          <div><span>${PG_t("Horns","కొమ్ములు")}</span><span>${PG_t("Four, one per corner","నాలుగు, మూలకు ఒకటి")}</span></div>
          <div><span>${PG_t("Position","స్థానము")}</span><span>${PG_t("Just inside the east gate","తూర్పు ద్వారములోపలి")}</span></div>
          <div><span>${PG_t("Fire","అగ్ని")}</span><span>${PG_t("Never to go out","ఎప్పుడు ఆరిపోవలదు")}</span></div>
        </div></div>
        <div class="card"><h3>${PG_t("Five offerings","ఐదు బలులు")}</h3><div class="facts2">${offerings.map((o,i)=>`<div><span>${i+1}</span><span>${PG_esc(T?o[1]:o[0])}</span></div>`).join("")}</div></div>
      </aside>
    </div>
    <div class="sec-head" style="margin-top:34px"><div>
      <div class="eyebrow">${PG_t("Leviticus 1–7","లేవీయకాండము 1–7")}</div>
      <h2>${PG_t("The five offerings — each one a different need","ఐదు బలులు — ప్రతిది ఒక విభిన్న అవసరం")}</h2>
      <p>${PG_t("They were not interchangeable. Each answered a different condition, and God provided for the poor at every level so that no one was shut out.","అవి ఒకదానికొకటి ప్రతిన కావు. ప్రతిది ఒక విభిన్న పరిస్థితిని ప్రతిసమాధానం చేసెను.")}</p>
    </div></div>
    <div class="topics">${offerings.map((o,i)=>`
      <details class="acc" ${i<2?"open":""}><summary><span class="mono">${String(i+1).padStart(2,"0")}</span><b>${PG_esc(T?o[1]:o[0])}</b><em>${PG_esc(o[2])} · ${PG_esc(o[3])}</em></summary>
       <div class="body">
         <div class="pg-offermeta"><span>${PG_t("Brought","తెచ్చేది")}</span> ${PG_esc(o[4])}</div>
         <p>${PG_esc(o[5])}</p>
         ${PG_refs(o[3].split(";").map(x=>x.trim()))}
       </div></details>`).join("")}
    </div>
    <div class="sec-head" style="margin-top:34px"><div>
      <div class="eyebrow">${PG_t("The animals, and why they differ","జంతువులు — ఎందుకు భిన్నం")}</div>
      <h2>${PG_t("Why a bull, a goat, a lamb, or two doves","ఎద్దు, మేక, గొఱ్ఱె, రెండు పావురములు — ఎందుకు")}</h2>
    </div></div>
    <div class="pg-cards">
      <div class="pg-card"><h3>${PG_t("The bull","ఎద్దు")}</h3><p>${PG_t("Required for the high priest and for the whole congregation (Lev 4:3, 14). The greater the responsibility, the greater the offering. When a leader sins, the whole people suffer with him — so the offering is the largest and most costly.","ప్రధాన యాజకుకు మరియు సమస్త సమాజమునకు ఇది అవసరమైనది. బాధ్యత ఎంత పెద్దదైతే బలి అంత విలువైనది.")}</p>${PG_refs(["Lev 4:3","Lev 4:14"])}</div>
      <div class="pg-card"><h3>${PG_t("The male goat","మగ మేక")}</h3><p>${PG_t("For a ruler of the people (Lev 4:23). A ruler's sin is public — it misleads those under him — so his offering is specified separately, and confession is made over it.","ప్రజలలో ఒకాధిపతికి ఇది నియమించబడినది. పాలకుని పాపము బహిరంగము.")}</p>${PG_refs(["Lev 4:23"])}</div>
      <div class="pg-card"><h3>${PG_t("The female goat or lamb","ఆడ మేక లేక గొఱ్ఱె")}</h3><p>${PG_t("For one of the common people (Lev 4:27–28). God deals with the individual exactly where he is — 'if his offering be of the flock' (Lev 1:10).","దేశ ప్రజలలో ఒకావనినిని కోసం ఇది నియమించబడినది.")}</p>${PG_refs(["Lev 4:27","Lev 1:10"])}</div>
      <div class="pg-card"><h3>${PG_t("Two turtledoves or young pigeons","రెండు పావురములు")}</h3><p>${PG_t("The allowance for the poor — 'if he be not able to bring two turtledoves' then fine flour was accepted (Lev 5:11). God made a way for the poorest worshipper, and it is the offering Joseph and Mary brought for the child Jesus (Lk 2:24).","పేదవారికి ఇది అనుమతి. యోసేపు మరియు మరియ శిశువు యేసునుద్దకు ఈ బలినే తెచ్చిరి.")}</p>${PG_refs(["Lev 5:11","Lk 2:24"])}</div>
      <div class="pg-card"><h3>${PG_t("Fine flour","సన్నమైన పిండి")}</h3><p>${PG_t("When even two birds were beyond reach, a tenth part of an ephah of flour was accepted. Nothing but the heart is ever required; the value of the gift is measured by the ability of the giver.","రెండు పక్షులు కూడ తెచ్చలేనివాడికి పిండి స్వీకరింపబడెను.")}</p>${PG_refs(["Lev 5:11"])}</div>
      <div class="pg-card"><h3>${PG_t("The ram without blemish","దోషము లేని గొఱ్ఱె")}</h3><p>${PG_t("The trespass offering — always a ram, and always with restitution added (Lev 5:15–16). Where sin has caused measurable loss, forgiveness and repayment travel together.","విమర్సార్పణ ఎప్పుడు గొఱ్ఱెయే — మరియు పరిశ్రాంతితో కూడ.")}</p>${PG_refs(["Lev 5:15","Lev 5:16"])}</div>
    </div>
    <div class="sec-head" style="margin-top:34px"><div>
      <div class="eyebrow">${PG_t("Hebrews 9–10","హెబ్రీ యూదులకు 9–10")}</div>
      <h2>${PG_t("What the altar finally says about Jesus","బలిపీఠము యేసును గుర్చి చెప్పేది")}</h2>
    </div></div>
    <div class="pg-prose">
      <p>${PG_t("The altar could never finish the work. The same sacrifices had to be repeated year by year, because 'it is not possible that the blood of bulls and of goats should take away sins' (Heb 10:4). The repetition was the sermon: one more offering is still needed.","బలిపీఠము పనిని ఎప్పుడు పూర్తి చేయలేకపోయింది. అదే బలులు సంవత్సరము సంవత్సరము పునరావృత్తము కావలెను.")}</p>
      <p>${PG_t("Then Christ came as the offering and the priest together: 'we are sanctified through the offering of the body of Jesus Christ once for all' (Heb 10:10), and 'by one offering he hath perfected for ever them that are sanctified' (Heb 10:14). Once for all — the repeated offering is ended. Every animal on that altar, from the bull to the two doves of a poor mother, was pointing to the Lamb of God (Jn 1:29).","తరువాత క్రీస్తు బలియు యాజకుడునై వచ్చెను: యేసు క్రీస్తు దేహము ఒకసారి అర్పణమైనప్పుడు మనము పరిశుద్ధులమైనాము.")}</p>
    </div>
    <div class="pager">
      <button data-pg-go="lampstand"><small>${PG_t("Previous","ముందు")}</small>${PG_t("The Golden Lampstand","బంగారు దీపస్తంభము")}</button>
      <button data-pg-go="walkthrough" style="text-align:right"><small>${PG_t("Next","తరువాత")}</small>${PG_t("Walk the Tabernacle","గుడారములో నడక")}</button>
    </div>
  </div>`;
}

/* ============================================================
   5. EDEN → JESUS — the storyline  (#story)
   ============================================================ */
const PG_STORY = [
  ["Eden — God dwelling with man","ఏదెను — మనిషితో నివసించు దేవుడు",
   "Gen 2:8; Gen 3:8","eden",
   "God planted a garden eastward in Eden, and there He put the man He had formed. In the cool of the day the voice of the LORD God walked in the garden. Eden was not a place men climbed up to reach God — it was a place where God came down to walk with men. Everything that follows in the Bible is God bringing that walk back.",
   "God's first home with man was a garden, not a temple — and He was the one who walked in it."],
  ["East of Eden — the way guarded","ఏదెను తూర్పున — కాపలా",
   "Gen 3:24","expulsion-eden",
   "Sin shut the way. 'So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.' From this moment the way back is eastward, and it is guarded by cherubim and a flaming sword. Adam could not return by his own will. But note where the cherubim are: at the east. Everything in redemption will face that direction.",
   "The way in is guarded — and it is guarded from the east."],
  ["The gate of the court — one door, on the east","ఆవరణ ద్వారము — ఒక్క తలుపు, తూర్పున",
   "Ex 27:13–16; Ex 27:16","tabernacle-front",
   "Four hundred years later, God told Moses to build a sanctuary. The whole court had exactly one gate — twenty cubits wide, and it faced east, on the same side as the cherubim and the sword. Inside it, woven into the hanging, were four colours: blue, purple, scarlet and fine white linen. Man had been driven out eastward; now the one way back is opened eastward. God answered the flaming sword with a door.",
   "The way back into God's presence opens on the same side where man was shut out."],
  ["The colours of the gate — and the garments of Christ","ద్వారపు రంగులు — క్రీస్తు వస్త్రములు",
   "Ex 26:1; Ex 27:16","priest-robes",
   "The gate was embroidered with four colours, and each one is a statement about the one who is the Door. <b>Blue</b> is heaven's colour — the sky above, and the Lord from heaven (1 Cor 15:47). <b>Purple</b> is royalty — the colour of kings; the soldiers put a purple robe on Christ in mockery, and it was true (Jn 19:2). <b>Scarlet</b> is blood and suffering — the robe they threw over His shoulders (Mt 27:28). <b>White (fine twined linen)</b> is purity and righteousness — the clean linen in which His body was wrapped (Mt 27:59). The whole gospel was woven into the one hanging a worshipper had to pass through to reach God.",
   "Blue, purple, scarlet and white — heaven's king, in blood, making pure."],
  ["The Tabernacle — God dwelling in the camp","గుడారము — మనిషి మధ్య నివసించు దేవుడు",
   "Ex 25:8; Ex 40:34","tabernacle-overview",
   "'And let them make me a sanctuary; that I may dwell among them.' The Tabernacle stood in the middle of the camp, not at its edge: twelve tribes around it in four camps, with the Levites between. Eden was God walking in a garden; the Tabernacle is God dwelling in a tent, among a people He had brought out of Egypt. When it was finished, the glory of the LORD filled it (Ex 40:34).",
   "God did not move further away — He moved into the middle of the camp."],
  ["Eden and the Tabernacle — the same pattern","ఏదెను మరియు గుడారము — ఒకే మాదిరి",
   "Gen 2:9; Ex 25:31","heavenly-holy-place-interior",
   "Compare them and the pattern appears. Eden had a garden with a tree of life in its midst; the Holy Place had a lampstand of gold shaped like a tree — a shaft with branches, knops and flowers — standing in the middle of God's room. Eden had a river running out of it; the Tabernacle had the laver of water. Eden was entered from the east and guarded by cherubim; the Tabernacle was entered from the east, and cherubim were embroidered into the veil. Eden was where God walked with man; the Most Holy Place was where God spoke with man from above the mercy seat between two cherubim. The Tabernacle is Eden rebuilt, in a form sinners could approach through blood.",
   "Cherubim at the entrance, a tree in the midst, water, and the eastward way — both places."],
  ["The veil — the way still guarded","తెరము — ఇంకను కాపలా",
   "Ex 26:31; Mt 27:51","heavenly-veil",
   "Inside the court stood the tent, and inside the tent a veil 'wrought with cherubims' (Ex 26:31). Eden's guard was set up again, this time in Israel's own sanctuary. Every Israelite could enter the court; only the priests could enter the Holy Place; only the high priest could pass the veil, and only once a year, with blood. The way to God was open, and yet still shut. That veil was a sermon for fifteen hundred years.",
   "The cherubim of Eden reappeared — this time woven into a curtain."],
  ["The veil torn — the way opened","తెరము చీరబడట — మార్గము తెరచుకొనెను",
   "Mt 27:51; Heb 10:19–20","jesus-complete-view",
   "At the moment Christ died, 'the veil of the temple was rent in twain from the top to the bottom' (Mt 27:51). Torn from the top — no man's hand reached it. The cherubim and the sword of Eden were answered by the death of the one they always pointed to. Hebrews names the result: a 'new and living way' consecrated through the veil, that is, His flesh (Heb 10:20). The way back to the tree of life is open, but only through a death.",
   "The curtain was torn from above — by the death it had always predicted."],
  ["Jesus — the door, the vine, the light, the bread, the sacrifice","యేసు — తలుపు, వెలుగు, రొట్టె, బలి",
   "Jn 14:6; Jn 10:9","jesus-east-gate",
   "He is the gate: 'I am the door: by me if any man enter in, he shall be saved' (Jn 10:9). He is the shaft: 'I am the true vine' (Jn 15:1). He is the light: 'I am the light of the world' (Jn 8:12). He is the bread on the table: 'I am the bread of life' (Jn 6:35). He is the offering on the altar: 'Behold the Lamb of God' (Jn 1:29). And He is the way to the Father: 'no man cometh to the Father, but by me' (Jn 14:6). Every object in the court is a question; He is every answer.",
   "Every furnishing asked a question — Jesus is the answer to each one."],
  ["The end — the tabernacle of God with men","అంత్యం — మనుష్యులతో దేవుని గుడారము",
   "Rev 21:3; Rev 21:22","heavenly-throne-room",
   "The story does not end with a tent in a desert. 'Behold, the tabernacle of God is with men, and he will dwell with them' (Rev 21:3). In that city there is no temple at all, 'for the Lord God Almighty and the Lamb are the temple of it' (Rev 21:22) — and no created light either, 'for the Lord God giveth them light' (Rev 22:5). Eden was lost in a garden; it is restored in a city. The walk that was interrupted in the cool of the day is resumed, and never interrupted again.",
   "Eden began it; the Tabernacle preserved the pattern; the Lamb finished it."]
];

function pgStory(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  return `<div class="wrap">
    <div class="crumbs"><button data-go="home">${PG_t("Home","ముఖ్యం")}</button>/<button data-pg-go="study">${PG_t("Study","అధ్యయనం")}</button>/<span>${PG_t("Eden to Jesus","ఏదెను నుండి యేసు వరకు")}</span></div>
    <div class="view-head">
      <div class="eyebrow">${PG_t("One storyline · Genesis to Revelation","ఒకే కథ · ఆదికాండము నుండి ప్రకాశింప చేతివ్రాత వరకు")}</div>
      <h1>${PG_t("Eden, the Tabernacle and Jesus","ఏదెను, గుడారము, యేసు")}</h1>
      <div class="te">${PG_t("Read it as one story: the garden, the tent, the cross, the city","ఒకే కథగా చదువుము: తోట, గుడారము, శిలువ, పట్టణము")}</div>
    </div>
    <div class="threads"></div>
    <div class="pg-storyline">
      ${PG_STORY.map((s,i)=>`
      <article class="pg-chapter" id="pg-ch-${i+1}">
        <div class="pg-chnum">${String(i+1).padStart(2,"0")}</div>
        <div class="pg-chbody">
          <h2>${PG_esc(T?s[1]:s[0])}</h2>
          <div class="pg-chrefs">${PG_refs(s[2].split(";").map(x=>x.trim()))}</div>
          <p>${s[4]}</p>
          ${T && s[5] ? `<p class="te">${s[5]}</p>` : ""}
          <div class="pg-lesson">${PG_t("The thread: ","దారం: ")}<em>${PG_esc(T?(s[7]||s[6]):s[6])}</em></div>
        </div>
        <figure class="pg-chfig">
          ${PG_img(s[3], T?s[1]:s[0])}
        </figure>
      </article>`).join("")}
    </div>
    <p class="callout">${PG_t("Hover any reference in the chapters above — the verse itself appears, so the story can be read straight through without stopping to search.","పై అధ్యాయములలో ఏదైనా వచనము మీద కర్సర్ పెడితే వాక్యము కనిపిస్తుంది.")}</p>
    <div class="pager">
      <button data-pg-go="study"><small>${PG_t("Back","వెనుకకు")}</small>${PG_t("All studies","అన్ని అధ్యయనములు")}</button>
      <button data-pg-go="walkthrough" style="text-align:right"><small>${PG_t("Next","తరువాత")}</small>${PG_t("Walk the Tabernacle","గుడారములో నడక")}</button>
    </div>
  </div>`;
}

/* ============================================================
   6. WALKTHROUGH PAGE  (#walkthrough) — 3D in the middle
   ============================================================ */
function pgWalkthrough(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const intro = `
  <section class="block"><div class="wrap">
    <div class="crumbs"><button data-go="home">${PG_t("Home","ముఖ్యం")}</button>/<span>${PG_t("Walk the Tabernacle","గుడారములో నడక")}</span></div>
    <div class="view-head">
      <div class="eyebrow">${PG_t("Interactive walkthrough · east gate to the mercy seat","సంవాహక నడక · తూర్పు ద్వారము నుండి కరుణాపీఠము వరకు")}</div>
      <h1>${PG_t("Walk the Tabernacle","గుడారములో నడక")}</h1>
      <p>${PG_t("Everything a worshipper met on the way in — the gate, the altar, the laver, the tent, the furniture and the ark. Walk it in order, and open any object for its full explanation.","ఆరాధకుడు ప్రవేశించు సమయమందు కలిగిన ప్రతిది — ద్వారము, బలిపీఠము, గంగాళము, గుడారము, పరికరములు, మందసము.")}</p>
    </div>
    <div class="threads"></div>
  </div></section>`;

  /* ---- the existing 3D stage, placed in the middle of this page ---- */
  let stage = "";
  try { stage = (typeof stageHTML === "function") ? stageHTML() : ""; } catch(e){ stage = ""; }

  const steps = [
    [1,"The gate of the court","ఆవరణ ద్వారము","Ex 27:16",
     "One entrance only, twenty cubits wide, always on the east. There was no side door for the important and no back door for the rest. Everyone who came to God came through the same hanging — the one woven in blue, purple, scarlet and fine linen.",
     "Jesus is the door (Jn 10:9). The four colours of that hanging are the four colours of His passion: blue for the Lord from heaven, purple for the King mocked by soldiers, scarlet for the robe of blood, white for the clean linen of His burial."],
    [2,"The bronze altar","కాంస్య బలిపీఠము","Ex 27:1–8",
     "The first object inside the gate, and the reason nobody could walk straight to the tent. A substitute died here every day of Israel's life. Five offerings were given at this altar, and each one answered a different need.",
     "Without blood there is no remission (Heb 9:22). Every animal offered — bull, goat, lamb, or the two doves of the poor — pointed to the Lamb of God (Jn 1:29)."],
    [3,"The bronze laver","ఇత్తడి గంగాళము","Ex 30:17–21",
     "Between the altar and the tent stood a basin of water, made from the mirrors of the women who served. The priests washed their hands and feet there — not once, but every time they served.",
     "The order matters: blood first, then water. Cleansing by blood, then washing by the Word and the Spirit (Jn 13:8; Eph 5:26)."],
    [4,"The Holy Place — the lampstand","పరిశుద్ధ స్థలము — దీపస్తంభము","Ex 25:31–40",
     "A windowless room lit by one thing: a beaten golden tree with seven lamps, standing on the south side. It was the only light in God's house, and its oil never stopped.",
     "Christ is the light of the world (Jn 8:12), the true vine (Jn 15:1), and the one beaten work. His people only shine as branches in the shaft (Mt 5:14)."],
    [5,"The table of showbread","సన్నిధి రొట్టెల బల్ల","Ex 25:23–30",
     "Twelve loaves, one for each tribe, fresh every Sabbath, always in God's presence. It was a table set before the LORD in a room where no one sat to eat but the priests.",
     "'I am the bread of life' (Jn 6:35). God set a table in His own house, and put His people on it in the form of bread."],
    [6,"The altar of incense","ధూపవేదిక","Ex 30:1–10",
     "The smallest furnishing, and the closest one to the veil. Incense burned on it every morning and every evening — the only smoke that went up inside the Holy Place.",
     "Incense is intercession and prayer ascending (Ps 141:2; Rev 8:3–4). Christ 'ever liveth to make intercession' (Heb 7:25)."],
    [7,"The veil","తెరము","Ex 26:31–33",
     "A curtain woven with cherubim, hanging between the Holy Place and the Most Holy Place. It kept the way closed, and it kept the way visible: everyone in Israel knew exactly where God was, and exactly why they could not come in.",
     "At the death of Christ it was torn from top to bottom (Mt 27:51). His flesh is the new and living way through it (Heb 10:20)."],
    [8,"The Most Holy Place and the ark","అతి పరిశుద్ధ స్థలము — మందసము","Ex 25:10–22",
     "A perfect cube, holding one object: the ark of acacia wood overlaid with gold, its lid a solid mercy seat, and two cherubim of beaten gold above it. This was the throne. This was what Eden's garden had pointed to — and its guard, the cherubim, were now of gold and above the throne, not barring the way with a sword.",
     "The mercy seat is Christ Himself: 'propitiation' is the word (Rom 3:25). In Him the shekinah glory and the meeting place are one person."],
    [9,"The camp around it","దాని చుట్ట పరచున్న పాళెము","Num 2:1–34",
     "Twelve tribes in four camps, three to a side, every tent facing the Tabernacle in the middle. The whole nation arranged its life around one point: God's dwelling among them.",
     "The church is not built around an altar but around a person: 'God with men' (Rev 21:3). Every tribe had its position by its relation to the centre."]
  ];

  return `${intro}
  ${stage}
  <section class="block" id="pg-walk"><div class="wrap">
    <div class="sec-head"><div>
      <div class="eyebrow">${PG_t("In order · nine steps","క్రమములో · తొమ్మిది అడుగులు")}</div>
      <h2>${PG_t("A worshipper's path, step by step","ఆరాధకుడి మార్గము — అడుగు అడుగున")}</h2>
      <p>${PG_t("Each step builds on the last. Hover any reference for the verse.","ప్రతి అడుగు మునుటి మీద నిలిచియుంటుంది.")}</p>
    </div></div>
    <div class="pg-steps">${steps.map(s=>`
      <details class="acc pg-step"><summary><span class="mono">${String(s[0]).padStart(2,"0")}</span><b>${PG_esc(T?s[2]:s[1])}</b><em>${PG_esc(s[3])}</em></summary>
       <div class="body">
         <p>${PG_esc(s[4])}</p>
         <p>${PG_esc(s[5])}</p>
         ${PG_refs(s[3].split(";").map(x=>x.trim()))}
       </div></details>`).join("")}
    </div>
    <div class="pg-cross">
      <button class="chip gold" data-pg-go="altar">${PG_t("Deep study: the altar and its five offerings","లోతైన అధ్యయనం: బలిపీఠము")}</button>
      <button class="chip gold" data-pg-go="lampstand">${PG_t("Deep study: the lampstand","లోతైన అధ్యయనం: దీపస్తంభము")}</button>
      <button class="chip gold" data-pg-go="story">${PG_t("Eden to Jesus — the storyline","ఏదెను నుండి యేసు వరకు")}</button>
      <button class="chip gold" data-pg-go="history">${PG_t("The history behind it","దాని వెనుక చరిత్రం")}</button>
    </div>
    <div class="pager">
      <button data-pg-go="history"><small>${PG_t("Previous","ముందు")}</small>${PG_t("History","చరిత్రం")}</button>
      <button data-pg-go="study" style="text-align:right"><small>${PG_t("Next","తరువాత")}</small>${PG_t("Study","అధ్యయనం")}</button>
    </div>
  </div></section>`;
}

/* ============================================================
   7. STUDY HUB  (#study)
   ============================================================ */
function pgStudy(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const cards = [
    ["study-heavenly","heavenly-infographic","The Heavenly Pattern","పరలోక మాదిరి",
     "The Tabernacle was a copy. Hebrews says the priests served 'unto the example and shadow of heavenly things', and that Moses was warned to make everything after the pattern shown on the mount (Heb 8:5). Revelation shows what the original looks like: a temple in heaven, an ark seen inside it, seven lamps of fire burning before the throne, and the throne room itself."],
    ["study-eden","heavenly-eden-garden","Eden and the Tabernacle","ఏదెను మరియు గుడారము",
     "God's first dwelling with man was a garden, and its features reappear in the Tabernacle: a tree of life in the midst, water, cherubim at the eastward entrance, and God walking in the cool of the day. The Tabernacle is Eden rebuilt in a form a sinner could approach through blood."],
    ["study-jesus","heavenly-jesus-high-priest","The Tabernacle and Jesus","గుడారము మరియు యేసు",
     "Every furnishing is a statement about Christ. The gate, the altar, the laver, the lampstand, the table, the incense altar, the veil, the mercy seat — He fulfils each one, and Hebrews argues that He did so once for all, having entered heaven itself with His own blood (Heb 9:12, 24)."],
    ["altar","bronze-altar","The Bronze Altar and the Five Offerings","కాంస్య బలిపీఠము — ఐదు బలులు",
     "The altar of burnt offering, its horns, its fire that never went out, and the five offerings of Leviticus 1–7 — burnt, grain, peace, sin and trespass — with the animals appointed for each, and the allowance God made for the poor."],
    ["lampstand","lampstand","The Golden Lampstand","బంగారు దీపస్తంభము",
     "One beaten work of pure gold: a shaft, six branches, seven lamps, almond-blossom cups, knops and flowers. Why seven, why a tree, why beaten, and what the oil has to do with the Spirit (Zech 4:6)."],
    ["story","jesus-east-gate","Eden to Jesus — One Storyline","ఏదెను నుండి యేసు వరకు",
     "Ten chapters, read straight through: the garden, the cherubim at the east, the gate of the court, the four colours of the hanging, the veil, the torn veil, and the city where the tabernacle of God is with men (Rev 21:3)."],
    ["history","israel-egypt","The History Behind the Tabernacle","గుడారపు చరిత్రం",
     "Israel in Egypt, four hundred and thirty years of bondage, the cry God heard, Moses at the burning bush, the ten plagues, the exodus at the exact day, Sinai, and the pattern given on the mount — walked in seven animated stations."]
  ];
  return `<div class="wrap">
    <div class="crumbs"><button data-go="home">${PG_t("Home","ముఖ్యం")}</button>/<span>${PG_t("Study","అధ్యయనం")}</span></div>
    <div class="view-head">
      <div class="eyebrow">${PG_t("All deep studies in one place","అన్ని లోతైన అధ్యయనములు ఒకచోట")}</div>
      <h1>${PG_t("Study","అధ్యయనం")}</h1>
      <p>${PG_t("Seven studies. Open any of them — every reference shows the verse itself when you hover it.","ఏడు అధ్యయనములు. ఏదైనా తెరువుము — వచనము మీద కర్సర్ పెడితే అసలు వాక్యము కనిపిస్తుంది.")}</p>
    </div>
    <div class="threads"></div>
    <div class="pg-hub">
      ${cards.map((c,i)=>`
      <button class="pg-hubcard" data-pg-go="${c[0]}">
        <span class="pg-hubimg">${PG_img(c[1], T?c[3]:c[2])}</span>
        <span class="pg-hubnum">${String(i+1).padStart(2,"0")}</span>
        <b>${PG_esc(T?c[3]:c[2])}</b>
        <span class="te">${PG_esc(T?c[2]:c[3])}</span>
        <span class="pg-hubdesc">${PG_esc(c[4])}</span>
        <span class="pg-hubgo">${PG_t("Open study →","అధ్యయనము తెరువు →")}</span>
      </button>`).join("")}
    </div>
    <p class="callout">${PG_t("Also on this site: the interactive plan, the camp, the fifteen-part roadmap with eighty topics, and the full study method — all unchanged, from the home page.","ఈ సైటులో ఇంకను: సంవాహక ప్రణాళిక, పాళెము, పదిహేను భాగముల మార్గదర్శిని — మొత్తము మార్పు లేకుండా.")}</p>
  </div>`;
}

/* ============================================================
   8. HISTORY PAGE — reuses the existing historyView(), prepends
      the animated journey and the Egypt/430-years expansion
   ============================================================ */
function pgHistory(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  let base = "";
  try { base = (typeof historyView === "function") ? historyView() : ""; } catch(e){ base = ""; }
  const expanded = `
  <section class="block"><div class="wrap">
    <div class="sec-head"><div>
      <div class="eyebrow">${PG_t("Before the Tabernacle","గుడారమునకు ముందు")}</div>
      <h2>${PG_t("Israel in Egypt — the 430 years, and the God who remembered","ఐగుప్తులో యిస్రాయేలు — 430 సంవత్సరములు")}</h2>
    </div></div>
    <div class="pg-two">
      <div class="pg-prose">
        <p>${PG_t("Jacob's family entered Egypt as honoured guests — seventy souls in all — because Joseph, the brother they had sold, was ruling beside Pharaoh. They came to escape a famine and they stayed. Four hundred and thirty years passed. In that time everything changed except two things: God's promise to Abraham, and the number of years God had already announced.","యాకోబు కుటుంబము ఐగుప్తుకు గౌరవప్రాతులుగా ప్రవేశించెను — మొత్తము డెబ్బది మంది. కరువు నుండి తప్పించుకోవడానికి వచ్చి అక్కడనే ఉండిపోయిరి.")}</p>
        <p>${PG_t("Long before, God had told Abraham exactly what would happen: 'thy seed shall be a stranger in a land that is not theirs, and shall serve them; and they shall afflict them four hundred years' (Gen 15:13). Then 'there arose up a new king over Egypt, which knew not Joseph' (Ex 1:8). The name of the saviour was forgotten, and the people he saved became slaves. Taskmasters were set over them, and they built Pithom and Raamses with bitter bondage in brick and mortar (Ex 1:11, 14).","ముందుగానే దేవుడు అబ్రాహాముతో జరగబోవునది చెప్పియుండెను: నీ సంతానము పరదేశములో దాస్యము చేయించువారికి దాస్యము చేసి నాలుగు వందల సంవత్సరములు బాధపరచబడును.")}</p>
        <p>${PG_t("And yet the 430 years were not a delay. God had told Abraham the number, and at the end of it Exodus records: 'And it came to pass at the end of the four hundred and thirty years, even the selfsame day it came to pass, that all the hosts of the LORD went out from the land of Egypt' (Ex 12:41). To the very day. The bondage had a term, the term was known to God before it began, and He kept the appointment.","ఐనను 430 సంవత్సరములు ఆలస్యము కాదు. నాలుగువందల ముప్పై సంవత్సరములు తమమైన దినమందే యెహోవా సమస్త సైన్యము ఐగుప్తు దేశమునుండి బయలుదేరెను.")}</p>
        <p class="callout">${PG_t("The turning point was not a leader — it was a cry. 'The children of Israel sighed by reason of the bondage, and they cried, and their cry came up unto God' (Ex 2:23). Then: 'God heard their groaning, and God remembered his covenant' (Ex 2:24). God's plan involved Moses, but Moses was not the plan. The covenant was the plan. On the back side of the desert, a bush burned without being consumed, and God said: 'I have surely seen the affliction of my people' (Ex 3:7).","మలుపు ఒక నాయకుడు కాదు — ఒక కేక. యిశ్రాయేలీయులు దాస్యము చేత నిశ్వాసము విడిచి కేకపెట్టిరి. దేవుడు వారి గుసగుస విని తన నిబంధనను జ్ఞాపకము చేసికొనెను.")}</p>
      </div>
      <aside class="side">
        <div class="card"><h3>${PG_t("References","వచనాలు")}</h3>${PG_refs(["Gen 15:13","Ex 1:8","Ex 1:11","Ex 1:14","Ex 2:23","Ex 2:24","Ex 3:7","Ex 12:41"])}</div>
        <div class="card"><h3>${PG_t("Timeline","కాలక్రమము")}</h3><div class="facts2">
          <div><span>${PG_t("Promise to Abraham","అబ్రాహాముకు వాగ్దానము")}</span><span>${PG_t("Gen 15:13 — 400 years foretold","400 సంవత్సరములు ముందుగా చెప్పబడెను")}</span></div>
          <div><span>${PG_t("Bondage","దాస్యము")}</span><span>430 ${PG_t("years","సంవత్సరములు")}</span></div>
          <div><span>${PG_t("The cry","కేక")}</span><span>${PG_t("Ex 2:23","నిర్గమ 2:23")}</span></div>
          <div><span>${PG_t("Moses called","మోషే పిలువబడట")}</span><span>${PG_t("Ex 3:7–12","నిర్గమ 3:7–12")}</span></div>
          <div><span>${PG_t("The exodus","బహిర్గమనం")}</span><span>${PG_t("Ex 12:41 — the selfsame day","అదే దినము")}</span></div>
          <div><span>${PG_t("Sinai","సీనాయి")}</span><span>${PG_t("third month","మూడవ నెల")}</span></div>
        </div></div>
      </aside>
    </div>
  </div></section>`;
  return expanded + pgJourneyHTML() + base;
}

/* ============================================================
   9. STYLES — additive only, all classes prefixed pg-
   ============================================================ */
const PG_CSS = `
.pg-prose p{margin:0 0 14px;line-height:1.75}
.pg-prose b{color:var(--gold,#e3bd5a)}
.pg-cap{font-size:13px;color:var(--muted,#9aa7b8);font-style:italic;margin:8px 0 18px}
.pg-two{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(260px,1fr);gap:26px;align-items:start}
.pg-two .card{margin-bottom:16px}
@media(max-width:900px){.pg-two{grid-template-columns:1fr}}
.pg-offermeta{font-size:13.5px;color:var(--muted,#9aa7b8);margin-bottom:10px}
.pg-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.pg-card{background:rgba(255,255,255,.035);border:1px solid var(--line,rgba(227,189,90,.22));border-radius:12px;padding:16px}
.pg-card h3{margin:0 0 8px;color:var(--gold,#e3bd5a);font-size:16px}
.pg-card p{margin:0 0 12px;font-size:14.5px;line-height:1.65}
.pg-cross{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 8px}
/* ---- journey rail + animation ---- */
.pg-rail{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 26px}
.pg-station{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.035);border:1px solid var(--line,rgba(227,189,90,.22));border-radius:999px;padding:8px 14px;color:inherit;cursor:pointer;font-size:14px;transition:border-color .2s,background .2s}
.pg-station:hover,.pg-station[aria-pressed="true"]{border-color:var(--gold,#e3bd5a);background:rgba(227,189,90,.12)}
.pg-dot{width:9px;height:9px;border-radius:50%;background:var(--gold,#e3bd5a);box-shadow:0 0 0 3px rgba(227,189,90,.18);animation:pgPulse 2.4s infinite}
@keyframes pgPulse{0%,100%{box-shadow:0 0 0 3px rgba(227,189,90,.18)}50%{box-shadow:0 0 0 8px rgba(227,189,90,.05)}}
.pg-stnum{font-family:var(--mono,monospace);font-size:12px;color:var(--muted,#9aa7b8)}
.pg-jgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
.pg-jcard{margin:0;background:rgba(255,255,255,.035);border:1px solid var(--line,rgba(227,189,90,.22));border-radius:12px;overflow:hidden;opacity:0;transform:translateY(16px);transition:opacity .7s ease,transform .7s ease}
.pg-jcard[data-pg-on="1"]{opacity:1;transform:none}
.pg-jcard figcaption{padding:14px 16px 4px}
.pg-jcard figcaption p{margin:8px 0 12px;font-size:14.5px;line-height:1.7}
.pg-jcard figcaption .eyebrow{font-size:11.5px}
/* ---- storyline chapters ---- */
.pg-storyline{display:grid;gap:0}
.pg-chapter{display:grid;grid-template-columns:64px minmax(0,1.5fr) minmax(0,1fr);gap:22px;align-items:start;padding:26px 0;border-bottom:1px solid var(--line,rgba(227,189,90,.16))}
@media(max-width:900px){.pg-chapter{grid-template-columns:44px minmax(0,1fr)}.pg-chfig{grid-column:2}}
.pg-chnum{font-family:var(--mono,monospace);font-size:26px;color:var(--gold,#e3bd5a);opacity:.85}
.pg-chbody h2{margin:0 0 8px;font-size:20px;color:var(--gold,#e3bd5a)}
.pg-chbody p{margin:12px 0 0;line-height:1.78;font-size:15.5px}
.pg-chrefs{display:flex;flex-wrap:wrap;gap:6px}
.pg-lesson{margin-top:12px;font-size:14.5px;color:var(--muted,#9aa7b8);border-left:2px solid var(--gold,#e3bd5a);padding-left:12px}
.pg-lesson em{color:#f4f1e6;font-style:normal}
/* ---- study hub ---- */
.pg-hub{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin:6px 0 22px}
.pg-hubcard{position:relative;display:block;text-align:left;background:rgba(255,255,255,.035);border:1px solid var(--line,rgba(227,189,90,.22));border-radius:14px;padding:0 0 18px;color:inherit;cursor:pointer;overflow:hidden;transition:border-color .2s,transform .2s}
.pg-hubcard:hover{border-color:var(--gold,#e3bd5a);transform:translateY(-2px)}
.pg-hubimg{display:block;margin:0 0 14px}
.pg-hubimg img{border-radius:0!important;aspect-ratio:16/9!important}
.pg-hubnum{position:absolute;top:12px;left:12px;font-family:var(--mono,monospace);font-size:12px;background:rgba(10,20,40,.75);color:var(--gold,#e3bd5a);border:1px solid var(--gold,#e3bd5a);border-radius:999px;padding:3px 9px}
.pg-hubcard b{display:block;padding:0 18px;font-size:17px;color:var(--gold,#e3bd5a)}
.pg-hubcard .te{display:block;padding:0 18px;font-size:13px;color:var(--muted,#9aa7b8);margin-top:3px}
.pg-hubdesc{display:block;padding:10px 18px 0;font-size:14px;line-height:1.6}
.pg-hubgo{display:block;padding:12px 18px 0;font-size:13px;color:var(--gold,#e3bd5a)}
/* ---- walkthrough steps ---- */
.pg-steps{display:grid;gap:0}
.pg-step summary b{font-size:16px}
`;

/* ============================================================
   10. ROUTER + NAV — intercepts our own routes only
   ============================================================ */
const PG_ROUTES = {
  "walkthrough": pgWalkthrough,
  "study":      pgStudy,
  "lampstand":  pgLampstand,
  "altar":      pgAltar,
  "story":      pgStory
};
window.PG_ROUTES = PG_ROUTES;   /* exposed for the additive content module */
window.pgHistory = pgHistory;  /* exposed for the additive content module */

function pgBind(root){
  const host = root || document.getElementById("app");
  if (!host) return;
  /* internal page links */
  host.querySelectorAll("[data-pg-go]").forEach(b=>{
    if (b.dataset.pgBind) return; b.dataset.pgBind = "1";
    b.addEventListener("click", ()=>{ location.hash = b.dataset.pgGo; });
  });
  /* journey stations -> scroll + reveal, with a simple animated walk */
  const cards = Array.from(host.querySelectorAll("[data-pg-card]"));
  host.querySelectorAll("[data-pg-station]").forEach(s=>{
    if (s.dataset.pgBind) return; s.dataset.pgBind = "1";
    s.addEventListener("click", ()=>{
      host.querySelectorAll("[data-pg-station]").forEach(x=>x.setAttribute("aria-pressed","false"));
      s.setAttribute("aria-pressed","true");
      const n = s.dataset.pgStation;
      const card = host.querySelector(`[data-pg-card="${n}"]`);
      if (card){
        /* animate the sequence up to the chosen station */
        const idx = cards.indexOf(card);
        cards.forEach((c,i)=>{
          if (i <= idx) c.dataset.pgOn = "1";
        });
        try { card.scrollIntoView({behavior:"smooth", block:"center"}); } catch(e){ card.scrollIntoView(); }
      }
    });
  });
  /* reveal journey cards on scroll */
  if (cards.length && typeof IntersectionObserver !== "undefined"){
    const io = new IntersectionObserver((ents)=>{
      ents.forEach(e=>{ if (e.isIntersecting){ e.target.dataset.pgOn = "1"; io.unobserve(e.target); } });
    }, {rootMargin:"0px 0px -8% 0px"});
    cards.forEach(c=>io.observe(c));
  } else {
    cards.forEach(c=>c.dataset.pgOn = "1");
  }
  /* mount the 3D stage when the walkthrough page has one */
  const hasStage = !!host.querySelector("#stage-canvas");
  if (hasStage){
    try{
      if (typeof mount3D === "function") mount3D();
      if (typeof showSpot === "function") showSpot("court");
      if (typeof ensure3D === "function" && !G.thumbs){ G.thumbs = "pending"; setTimeout(captureThumbs, 1200); }
    }catch(e){}
  }
}

function pgRender(){
  const h = location.hash.replace(/^#/,"");
  const isHist = (h === "history");
  const view = PG_ROUTES[h];
  if (!view && !isHist) return;
  const app = document.getElementById("app");
  if (!app) return;
  try { if (typeof unmount3D === "function") unmount3D(); } catch(e){}
  app.dataset.pg = h;

  if (isHist){
    /* if the original enhancer already rendered its history view, rebuild it
       with the expanded sections in front of it */
    app.innerHTML = pgHistory();
  } else {
    app.innerHTML = view();
  }
  window.scrollTo(0,0);
  pgBind(app);
  /* re-attach the existing hover-verse + glossary engine to the new DOM */
  try { if (window.ENH && ENH.bindEnh) ENH.bindEnh(); else if (typeof bindEnh === "function") bindEnh(); } catch(e){}
  pgNavActive(h);
}

function pgNavActive(h){
  document.querySelectorAll("[data-pg-nav]").forEach(b=>{
    const on = b.dataset.pgNav === h;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.style.borderColor = on ? "var(--gold,#e3bd5a)" : "";
  });
}

/* Add the new page links into the existing header nav (additive) */
function pgNavButtons(){
  const nav = document.querySelector("header.bar nav.nav");
  if (!nav || document.getElementById("pg-nav-history")) return;
  const before = nav.querySelector(".ref-mini") || null;
  const defs = [
    ["pg-nav-history","history","History","చరిత్రం"],
    ["pg-nav-walk","walkthrough","Walkthrough","నడక"],
    ["pg-nav-study","study","Study","అధ్యయనం"]
  ];
  defs.forEach(d=>{
    const b = document.createElement("button");
    b.id = d[0]; b.dataset.pgNav = d[1];
    b.textContent = PG_t(d[2], d[3]);
    b.onclick = ()=>{ location.hash = d[1]; };
    nav.insertBefore(b, before);
  });
}
function pgNavLabels(){
  const map = {"pg-nav-history":["History","చరిత్రం"],
               "pg-nav-walk":["Walkthrough","నడక"],
               "pg-nav-study":["Study","అధ్యయనం"]};
  for (const id in map){
    const b = document.getElementById(id);
    if (b) b.textContent = PG_t(map[id][0], map[id][1]);
  }
}

/* ---- boot ---- */
(function(){
  /* inject styles once */
  const addCSS = ()=>{
    if (document.getElementById("pg-css")) return;
    const st = document.createElement("style");
    st.id = "pg-css"; st.textContent = PG_CSS;
    document.head.appendChild(st);
  };
  if (document.head) addCSS();
  else document.addEventListener("DOMContentLoaded", addCSS);

  const boot = ()=>{ addCSS(); pgNavButtons(); pgNavLabels(); };
  if (document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", ()=> setTimeout(boot, 40));
  } else setTimeout(boot, 40);
  setTimeout(boot, 400);

window.addEventListener("hashchange", ()=> setTimeout(()=>{ pgRender(); pgNavButtons(); pgNavLabels(); }, 12), false);
  setTimeout(pgRender, 200);
  /* defer to the single site router: if our page is already drawn (dataset.pg),
     don't redraw and don't stack views. */
  const _srPgRender = pgRender;
  pgRender = function(){
    const a = document.getElementById("app");
    const h = location.hash.replace(/^#/,"");
    if (a && (h === "history" || PG_ROUTES[h]) && a.dataset.pg === h) return;
    return _srPgRender.apply(this, arguments);
  };

  /* safety net: language switch or a re-render of the original app must not
     wipe our page — restore it, and re-bind the hover engine */
  let lastLang = (typeof LANG !== "undefined" ? LANG : "en");
  setInterval(()=>{
    const h = location.hash.replace(/^#/,"");
    const ours = (h === "history") || !!PG_ROUTES[h];
    const app = document.getElementById("app");
    if (!ours || !app) return;
    if (app.dataset.pg !== h) setTimeout(pgRender, 20);
    const lang = (typeof LANG !== "undefined" ? LANG : "en");
    if (lang !== lastLang){ lastLang = lang; setTimeout(pgRender, 20); }
  }, 1000);
})();

} /* end TABERNACLE_PAGES guard */
