/* ============================================================
   TABERNACLE STUDY — DEEP CONTENT MODULE  (additive)
   ------------------------------------------------------------
   Built from the user's research (CONTENT-SOURCES.md — the 7
   shared ChatGPT conversations) and the requests in chat:
     1. the five offerings at the bronze altar (incl. the poor)
     2. the lampstand's design, almond blossoms and the number 7
     3. Eden -> Tabernacle, read like one story
     4. Tabernacle -> Jesus, incl. the four colours of the gate
     5. the heavenly pattern (Rev 11:19 / Rev 4:5 / Heb 8:5)
     6. the history behind the Tabernacle as a continuous story
   Every scripture chip is a hover verse (enhance.js VERSES).
   Nothing existing is modified — the new sections are appended
   to the existing page functions at the bottom of this file.
   ============================================================ */
if (typeof window.TABERNACLE_DEEP === "undefined") {
window.TABERNACLE_DEEP = true;

const DC_t   = (en, te) => ((typeof LANG !== "undefined" && LANG === "te") ? te : en);
const DC_esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const DC_ref  = r => `<span class="ref">${DC_esc(r)}</span>`;
const DC_refs = l => `<div class="refs-list" style="display:flex;flex-wrap:wrap;gap:8px">${l.map(DC_ref).join("")}</div>`;

/* ---------- verse texts needed by this module (added only if missing) ---------- */
if (typeof VERSES === "object") {
  const DC_V = {
    "Lev 2:2": ["And he shall bring it to Aaron's sons the priests: and he shall take thereout of his handful of the flour thereof, and of the oil thereof, with all the frankincense thereof; and the priest shall burn the memorial of it upon the altar, to be an offering made by fire, of a sweet savour unto the LORD:",
                 "అతడు దానిని యాజకులలైన అహరోను కుమారులకు తెచ్చెను. యాజకుడు దాని పిండిలోను నూనెలోను ఊదాలోను తన చెంగాన ఒక పుటియెత్తు తెచ్చి బలిపీఠము మీద దహనం చేయువాడగును."],
    "Lev 3:9": ["And he shall offer of the sacrifice of the peace offering an offering made by fire unto the LORD; the fat thereof, and the whole rump, which he shall take off hard by the backbone; and the fat that covereth the inwards, and all the fat that is upon the inwards,",
                 "సమాధాన బలి నుండి యెహోవాకు అగ్ని బలిగా కొవ్వును అంతరంగ మీది కొవ్వును అర్పణము చేయును."],
    "Lev 4:7": ["And the priest shall put some of the blood upon the horns of the altar of sweet incense before the LORD, which is in the tabernacle of the congregation; and shall pour all the blood of the bullock at the bottom of the altar of the burnt offering, which is at the door of the tabernacle of the congregation.",
                 "యాజకుడు రక్తములో కొంత ధూపవేదిక కొమ్ములమీద యెహోవా సన్నిధిన పూసి మిగిలిన రక్తమును దహన బలిపీఠము అడిభాగమున పోయెను."],
    "Lev 4:30": ["And the priest shall take of the blood thereof with his finger, and put it upon the horns of the altar of burnt offering, and shall pour out all the blood thereof at the bottom of the altar.",
                  "యాజకుడు దాని రక్తములో తన వేలితో కొంత తెచ్చి దహన బలిపీఠము కొమ్ములమీద పెట్టి మిగిలిన రక్తమును బలిపీఠము అడిభాగమున పోయెను."],
    "Lev 5:5": ["And it shall be, when he shall be guilty in one of these things, that he shall confess that he hath sinned in that thing:",
                 "వీటిలో ఒకానొక విషయములో అతడు దోషియైనప్పుడు తాను పాపము చేసియున్నాడని ఒప్పుకొనును."],
    "Lev 6:6": ["And he shall bring his trespass offering unto the LORD for his sin which he hath sinned, a female from the flock, a lamb or a kid of the goats, for a sin offering; and the priest shall make an atonement for him concerning his sin.",
                 "తాను చేసిన పాపము నిమిత్తమైన పరిహారముగా గొర్రెల మందలో ఒక ఆడను అనగా ఒక గొఱ్ఱను లేక మేకపిల్లను యెహోవాకు పాపార్పణముగా తెచ్చెను."],
    "Lev 7:7": ["As the sin offering is, so is the trespass offering: there is one law for them: the priest that maketh atonement therewith shall have it.",
                 "పాపార్పణము ఎలాగుండునో అధికార బలి కూడా అట్లే యుండును. అవిరుకు ఒకే విధి కలదు."],
    "Lev 7:15": ["And the flesh of the sacrifice of his peace offerings for thanksgiving shall be eaten the same day that it is offered; he shall not leave any of it until the morning.",
                  "కృతజ్ఞతల సమాధాన బలి మాంసమును అర్పణము చేసిన ఆ దినమే తినవలెను. ఉదయము వరకు మిగిలిపెట్టవద్దు."],
    "Num 17:8": ["And it came to pass, that on the morrow Moses went into the tabernacle of witness; and, behold, the rod of Aaron for the house of Levi was budded, and brought forth buds, and bloomed blossoms, and yielded almonds.",
                  "మరియు ఆ మరునాటి మోషే సాక్ష్య పెండ్యాగు దేవి; లేవీ కుటుంబపు అహరోను అడ్డదాని మొగ్గు విడిచి పూబొడిచి పువ్వులు విడిచి బాదములు కాచియుండెను."],
    "Jn 1:14": ["And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
                 "వచనము మాంసముగా మారి మామధ్య నివసించెను. తండ్రి యొక్క ఏకజాత కుమారుని మహిమ మేము చూచెను."],
    "Jn 15:5": ["I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.",
                 "నేను వల్లమును, మీరు రెమ్మలు. నాయందు నిలిచియుండి నేను అతనియందు నిలిచియుండువాడు అధిక ఫలము కాయును."],
    "Mt 5:14": ["Ye are the light of the world. A city that is set on an hill cannot be hid.",
                 "మీరు లోకమునకు వెలుగు. కొండమీద కట్టిన పట్టణము కప్పబడును."],
    "Rev 4:5": ["And out of the throne proceeded lightnings and thunderings and voices: and there were seven lamps of fire burning before the throne, which are the Seven Spirits of God.",
                 "సింహాసనము నుండి మెఱ్ఱులు ఉరుములు శబ్దములు వచ్చుచుండెను. సింహాసనము యెదుట దేవుని ఏడు ఆత్మలగు పేర్కొనబడిన ఏడు అగ్ని దీపములు వెలుగుచుండెను."],
    "Rev 8:3": ["And another angel came and stood at the altar, having a golden censer; and there was given unto him much incense, that he should offer it with the prayers of all saints upon the golden altar which was before the throne.",
                 "మరి యెక దూత వచ్చి బంగారు ధూపపాత్రముతో బలిపీఠము యొద్ద నిలిచెను. అతనికి అధిక ధూపము ఇవ్వబడెను."],
    "Heb 9:5": ["And over it the cherubims of glory shadowing the mercyseat; of which we cannot now speak particularly.",
                 "దాని యెదుట కరుణాపీఠమును కప్పుచుండ మహిమగల కెరూబీములుండెను."],
    "Heb 9:14": ["How much more shall the blood of Christ, who through the eternal Spirit offered himself without spot to God, purge your conscience from dead works to serve the living God?",
                 "మరి శాశ్వత ఆత్మతో తన్ను దోషములేనివాడుగా దేవునికి అర్పణము చేసిన క్రీస్తు రక్తము, మన మనస్సును ఎంత అధికముగా శుద్ధపరచును."],
    "Heb 10:20": ["By a new and living way, which he hath consecrated for us, through the veil, that is to say, his flesh;",
                   "అనగా తన మాంసమునకు సంబంధించిన తెరము గుండ మనకు పరిశుద్ధము చేయబడిన జీవిత మార్గము గుండ."],
    "Heb 7:25": ["Wherefore he is able also to save them to the uttermost that come unto God by him, seeing he ever liveth to make intercession for them.",
                 "అందుకే తన యొద్దకు దేవునికి వచ్చువారిని అతడు పూర్తిగా రక్షింపగలడు. తాను యెప్పుడును జీవించి వారి కొరకు మధ్యస్తియై ఉండుచున్నాడు."],
    "Heb 8:5": ["Who serve unto the example and shadow of heavenly things, as Moses was admonished of God when he was about to make the tabernacle: for, See, saith he, that thou make all things according to the pattern shewed to thee in the mount.",
                 "వారు పరలోక విషయములకు మాదిరియైనవారును నీడయైనవారును సేవించుచుండుదురు. మోషే పరిశుద్ధ గుడారము చేయుటకు సిద్ధపరచుచుండగా దేవుడు అతనికి బోధ చేయుచు."],
    "Heb 4:14": ["Seeing then that we have a great high priest, that is passed into the heavens, Jesus the Son of God, let us hold fast our profession.",
                 "మేము పరలోకములకు దేవుని కుమారుడైన యేసు అను గొప్ప మహా యాజకుని కలిగియుంటెము."],
    "Rom 3:25": ["Whom God hath set forth to be a propitiation through faith in his blood, to declare his righteousness for the remission of sins that are past, through the forbearance of God;",
                 "గతములో జరిగిన పాపముల పరిహారము కొరకు తన రక్తము మీద విశ్వాసమునందు దేవుడు అతనిని ప్రాయశ్చిత్త యజమానిగా ఉంచెను."],
    "1 Pet 2:24": ["Who his own self bare our sins in his own body on the tree, that we, being dead to sins, should live unto righteousness: by whose stripes ye were healed.",
                    "తానే తన శరీరములో మన పాపములను క్రూర శిలువ మీద మోసినవాడు. అతని గాయములవల్ల మీరు స్వస్థత పొంది యుండుచున్నారు."],
    "Eph 2:14": ["For he is our peace, who hath made both one, and hath broken down the middle wall of partition between us;",
                 "క్రీస్తు మన సమాధానము. ఆయన ఇరువురిని ఒక్కటి చేసి మధ్య గల పారద్వేషము గోడను పడగొట్టెను."],
    "2 Cor 5:21": ["For he hath made him to be sin for us, who knew no sin; that we might be made the righteousness of God in him.",
                   "పాపము తెలియని ఆయనను మన నిమిత్తము పాపముగా చేసెను."],
    "Jn 12:24": ["Verily, verily, I say unto you, Except a corn of wheat fall into the ground and die, it abideth alone: but if it die, it bringeth forth much fruit.",
                 "గోధుమ గింజ నేలలో పడి మరణించనియెడల అది ఒంటరిగా యుండును. మరణించినయెడల అధిక ఫలము కాయును."],
    "Jn 10:9": ["I am the door: by me if any man enter in, he shall be saved, and shall go in and out, and find pasture.",
                 "నేను ద్వారమును. నా ద్వారా వచ్చువాడు రక్షింపబడును."],
    "Jn 14:6": ["Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
                 "యేసు అతనితో: నేను మార్గమును సత్యమును జీవితమును నగును. నా యొద్దగు తప్ప తండ్రి దగ్గరకు ఎవడును రాడు."],
    "Mt 27:51": ["And, behold, the veil of the temple was rent in twain from the top to the bottom; and the earth did quake, and the rocks rent;",
                 "మరి దేవాలయపు తెరము పైనుండి క్రిందివరకు రెండుగా చీలికపోయెను."],
    "Ex 26:31": ["And thou shalt make a vail of blue, and purple, and scarlet, and fine twined linen of cunning work: with cherubims shall it be made:",
                 "నీవు నీలము క్షౌమము మరియు ఎర్రని రంగులతో నేసిన సన్నని నారతో చేసిన తెరమును చేయవలెను. కెరూబీములతో కూడినది కలిగి యుండవలెను."],
    "Ex 26:1": ["Moreover thou shalt make the tabernacle with ten curtains of fine twined linen, and blue, and purple, and scarlet: with cherubims of cunning work shalt thou make them.",
                 "మరియు నీవు సన్నని నారతో నేసిన వస్త్రములతో నీలము క్షౌమము మరియు ఎర్రని రంగులతో పది పరదాలు చేయవలెను."],
    "Ex 27:16": ["And for the gate of the court shall be a hanging of twenty cubits, of blue, and purple, and scarlet, and fine twined linen, wrought with needlework: and their pillars shall be four, and their sockets four.",
                 "ఆవరణ ద్వారము కొరకు నీలము క్షౌమము మరియు ఎర్రని రంగులతో నేసిన ఇరవై పలుగుల పరద వలెను."],
    "Jn 19:2": ["And the soldiers platted a crown of thorns, and put it on his head, and they put on him a purple robe,",
                 "క్రీస్తును మెట్టలపు కిరీటము ధరింపజేసి అతనికి క్షౌమ వస్త్రము ధరింపజేసిరి."],
    "Jn 19:23": ["Then the soldiers, when they had crucified Jesus, took his garments, and made four parts, to every soldier a part; and also his coat: now the coat was without seam, woven from the top throughout.",
                 "యేసును శిలువ వేసిన తరువాత సైనికులు అతని వస్త్రములను నాలుగు భాగములు చేసి ప్రతివానికి ఒక భాగము చొప్పున పంచిరి."],
    "Mt 27:28": ["And when they had platted a crown of thorns, they put it upon his head, and a reed in his right hand: and they bowed the knee before him, and mocked him, saying, Hail, King of the Jews!",
                 "మెట్టల పుష్పకిరీటము మొదలుతో అతని తలమీద ధరించిరి."],
    "Jn 15:1": ["I am the true vine, and my Father is the husbandman.",
                 "నేను యథార్థమైన ద్రాక్షవల్లమును. మా తండ్రి పెంపుడు గాడియగును."],
    "Ex 25:37": ["And thou shalt make the seven lamps thereof: and they shall light the lamps thereof, that they may give light over against it.",
                 "నీవు దానికి ఏడు దీపములు చేయవలెను. అవి దీపస్తంభము ఎదురుగా వెలుగు నిచ్చునట్లు వారు దీపములను వెలిగింపవలెను."],
    "Ex 27:20": ["And thou shalt command the children of Israel, that they bring thee pure olive oil beaten for the light, to cause the lamps to burn continually.",
                 "నీవు ఇశ్రాయేలీయులతో స్వచ్ఛమైన ఒలీవు నూనె తెచ్చి దీపములు నిరంతరము వెలుగునట్లు చేయమని ఆజ్ఞాపింపవలెను."],
    "Ex 30:18": ["Thou shalt also make a laver of brass, and his foot also of brass, to wash withal: and thou shalt put it between the tabernacle of the congregation and the altar, and thou shalt put water therein.",
                 "నీవు ఇత్తడితో ఒక గంగాళమును దాని అడుగు కూడా ఇత్తడితో చేయవలెను. దానిని గుడారముకు బలిపీఠమునకు మధ్య ఉంచవలెను."],
    "Ex 28:9": ["And thou shalt take two onyx stones, and grave on them the names of the children of Israel:",
                 "నీవు రెండు సుగంధ రాయిలను తీసికొని వాటిమీద ఇశ్రాయేలీయుల పేర్లు చెక్కవలెను."],
    "Num 3:7": ["And they shall keep his charge, and the charge of the whole congregation before the tabernacle of the congregation, to do the service of the tabernacle.",
                 "వారు అతని కాపాడును మరియు సమాజమంతటి కాపాడును గుడారద్వారము యెదుట గుడారపు సేవ చేయుటకు."],
    "Gen 2:10": ["And a river went out of Eden to water the garden; and from thence it was parted, and became into four heads.",
                 "ఏదెనులో నుండి ఒక నది తోటకు నీళ్లు ఇవ్వడానికి వెళ్ళెను. అక్కడ నుండి అది నాలుగు పుట్టలై పిల్పికొనెను."],
    "Gen 2:12": ["And the gold of that land is good: there is bdellium and the onyx stone.",
                 "ఆ దేశపు బంగారు మంచిది. అక్కడ బెదోల్యము మరియు సుగంధ రాయి కలవు."],
    "Gen 2:18": ["And the LORD God said, It is not good that the man should be alone; I will make him an help meet for him.",
                 "యెహోవా దేవుడు మనిషి ఒంటరిగా ఉండుట నలంకాదు అని మండించెను. అతనికి అనుకూలమైన సహాయుని చేయుచున్నాను."],
    "Ex 1:8": ["Now there arose up a new king over Egypt, which knew not Joseph.",
                 "అప్పుడు యోసేపును ఎరుగని కొత్త రాజు ఐగుప్తుమీద ఉదయించెను."],
    "Ex 1:1": ["Now these are the names of the children of Israel, which came into Egypt; every man and his household came with Jacob.",
                "ఇశ్రాయేలీయుల పేర్లు ఇవే. యాకోబుతో కూడా ఐగుప్తులోనికి వచ్చినవారు వారే."],
    "Heb 9:12": ["Neither by the blood of goats and calves, but by his own blood he entered in once into the holy place, having obtained eternal redemption for us.",
                 "మేకల మరియు దూడల రక్తముతో కాకుండా తన సొంత రక్తముతో ఒకసారి పరిశుద్ధ స్థలములోకి ప్రవేశించి మనకు శాశ్వత విమోచనము కలుగజేసెను."],
    "Heb 9:24": ["For Christ is not entered into the holy places made with hands, which are the figures of the true; but into heaven itself, now to appear in the presence of God for us:",
                 "క్రీస్తు హస్తకృతమైన పరిశుద్ధ స్థలములలో ప్రవేశించలేదు. మన నిమిత్తము ఇప్పుడు దేవుని సన్నిధిన కనిపించుటకు పరలోకమందే ప్రవేశించెను."],
    "Heb 10:1": ["For the law having a shadow of good things to come, and not the very image of the things, can never with those sacrifices which they offered year by year continually make the comers thereunto perfect.",
                 "విధి వచ్చుచున్న మంచి విషయముల నీడ కలది. వారు సంవత్సరము సంవత్సరమున అర్పణము చేసిన బలులతో వచ్చువారిని ఎప్పుడును పూర్తిగా చేయలేదు."],
    "Heb 9:5 ": ["And over it the cherubims of glory shadowing the mercyseat; of which we cannot now speak particularly.",
                 "దాని యెదుట కరుణాపీఠమును కప్పుచుండ మహిమగల కెరూబీములుండెను."],
    "Heb 9:11": ["But Christ being come an high priest of good things to come, by a greater and more perfect tabernacle, not made with hands, that is to say, not of this building;",
                 "క్రీస్తు వచ్చినప్పుడు మనకు జరిగే మంచి విషయముల మహాయాజకుడై గొప్ప పరిశుద్ధ గుడారము ద్వారా వచ్చెను."],
    "1 Ki 1:50": ["And Adonijah feared because of Solomon, and arose, and went, and caught hold on the horns of the altar.",
                  "అదోనీయా సొలోమోను వల్ల భయపడి లేచి బలిపీఠము కొమ్ములను పట్టుకొనెను."],
    "Lev 6:1": ["And the LORD spake unto Moses, saying,",
                "యెహోవా మోషేతో మాటలాడెను."],
    "1 Cor 15:47": ["The first man is of the earth, earthy: the second man is the Lord from heaven.",
                    "మొదటి మనిషి భూమినుండినవాడు. రెండో మనిషి పరలోకమునుండిన ప్రభువు."]
  };
  for (const k in DC_V) { if (!(k in VERSES)) VERSES[k] = DC_V[k]; }
}

/* ============================================================
   SHARED MARKUP HELPERS
   ============================================================ */
const DC_head = (eyebrow_en, eyebrow_te, h_en, h_te, p_en, p_te) => `
  <div class="sec-head"><div>
    <div class="eyebrow">${DC_t(eyebrow_en, eyebrow_te)}</div>
    <h2>${DC_t(h_en, h_te)}</h2>
    <p>${DC_t(p_en, p_te)}</p>
  </div></div>`;

/* ============================================================
   1.  FIVE OFFERINGS AT THE BRONZE ALTAR  (#altar)
   ============================================================ */
function dcAltarOfferings() {
  const O = [
    ["Burnt offering","దహన బలి","Lev 1:3; Lev 1:4; Lev  broken 1:14",
     "A male without blemish from the herd or the flock — or two turtledoves or young pigeons for the poor. It was brought of one's own free will at the菜 door of the tabernacle, and the offerer laid his hand on the victim's head; the whole animal was burned, and nothing was eaten.",
     "మందలోనుండి లేక గొర్రెలలోనుండి దోషములేని మగజంతు — పేదవారికి రెండు పావురములు లేక చిన్న పావురాలు. గుడారద్వారము దగ్గర స్వచ్ఛందముగా తెచ్చి, తన చేతిని బలి తలపై వేసి, దానిని పూర్తిగా దహనం చేయుదురు.",
     "It was the offering of consecration — the whole life given to God. Christ gave Himself wholly, a burnt offering in which nothing was held back (Heb 9:14; Heb 10:10).",
     "ఇది సమర్పణ బలి — మొత్తము జీవితము దేవునికి ఇవ్వడం. క్రీస్తు తన్ను పూర్తిగా ఇచ్చినవాడు."],
    ["Grain offering","భోజనార్పణ","Lev 2:1; Lev 2:2",
     "Fine flour with oil and frankincense — no leaven, no honey. A memorial handful was burned on the altar and the rest belonged to the priests. It never came alone: it accompanied the burnt offering and the peace offering.",
     "నూనె మరియు ఊదాతో కూడిన సన్నమైన పిండి — పులియనివ్వని ద్రవ్యము లేదు. ఒక పుటియెత్తు బలిపీఠముమీద దహనం చేయబడుతుంది.",
     "The fruit of the ground and of human labour, offered back. It speaks of the corn of wheat that fell into the ground and died (Jn 12:24) — Christ, whose life of perfect service pleases God.",
     "మనిషి పని ఫలము దేవునికి తిరిగి అర్పణము. నేలలో పడి మరణించిన గోధుమ గింజ క్రీస్తును సూచిస్తుంది."],
    ["Peace offering","సమాధాన బలి","Lev 3:1; Lev 3:9; Lev 7:15",
     "Male or female from the herd or the flock, without blemish. For a thanksgiving the flesh had to be eaten the same day. The fat was the LORD's and was burned entirely — Israel was never to eat fat or blood.",
     "మందలోనుండి గొర్రెలలోనుండి దోషమ�uలేనిది. కృతజ్ఞతల బలి అయితే దాని మాంసమును అదే దినమున తినవలెను.",
     "A shared meal in God's presence — the only offering in which the worshipper ate part of it. Fellowship restored. Christ is our peace (Eph 2:14); His table is communion, not a bargain.",
     "దేవుని సన్నిధిన ఒక భోజనము — ఆరాధకుడు తినిన ఏక బలి. క్రీస్తు మన సమాధానము."],
    ["Sin offering","పాపార్పణ","Lev 4:2; Lev 4:7; Lev 4:30; Lev 5:11",
     "Brought for sins committed in ignorance. A young bullock for the priest or the whole congregation, a male kid for a ruler, a female kid or lamb for one of the common people — and for the poor, the tenth part of an ephah of fine flour (Lev 5:11). The blood went on the horns of the altar of incense and was poured at the base of the burnt offering altar.",
     "అజ్ఞానమువల్ల చేసిన పాపముల నిమిత్తము తెచ్చు బలి. యాజకునికి లేక సమస్త జనమునకు ఒక యెడ్డలు, అధిపతికి మగ మేకపిల్ల, సామాన్య ప్రజలకు ఆడ మేకపిల్ల లేక గొఱ్ఱ. పేదవారికి పిండి.",
     "It dealt with the root problem — guilt — and gave the conscience blood to look at. Christ, who knew no sin, was made sin for us (2 Cor 5:21), and His blood purges the conscience (Heb 9:14).",
     "ఇది పాపము ప్రధాన సమస్యను తీర్చును — అపరాధ. పాపము తెలియని క్రీస్తు మన నిమిత్తము పాపముగా చేయబడెను."],
    ["Trespass (guilt) offering","అధికార బలి","Lev 5:5; Lev 6:6; Lev 7:7",
     "Brought when a person had done damage in holy things or had dealt deceitfully with his neighbour. A ram without blemish, and restitution in full plus one fifth (Lev 6:1–7). The sinner had to confess that he had sinned in that thing.",
     "పరిశుద్ధ విషయములలో నష్టము చేసినప్పుడు లేక తన అన్నోన్యుతో మోసము చేసినప్పుడు తెచ్చు బలి. దోషములేని మేకపు పొట్టు.",
     "Sin is not only a stain but a debt. Christ paid what we owed, and more: by His stripes we are healed (Isa 53:5; 1 Pet 2:24).",
     "పాపము కేవలము మాలిన్యము కాదు, అప్పుడు అద్భతము కూడా. క్రీస్తు మన రుణం చెల్లించినవాడు."]
  ];
  return `
  <section class="block"><div class="wrap">
    ${DC_head("Leviticus 1–7 · at the door of the tabernacle","లేవీకాండము 1–7 · గుడార ద్వారము దగ్గర",
      "The five offerings at the bronze altar","కాంస్య బలిపీఠముమీద ఐదు బలులు",
      "Five offerings, five needs. God appointed a different animal for each — and for the poor, two doves or even fine flour — so that no one was shut out from approaching Him.",
      "ఐదు బలులు, ఐదు అవసరాలు. దేవుడు ప్రతిదానికి ఒక జంతువును నియమించెను — పేదవారికి రెండు పావురములు లేక పిండి కూడా — ఎవరును దేవుని దగ్గరకు రాకుండా ఉండకూడదు.")}
    <div class="pg-cards">${O.map(o => `
      <div class="card"><h3>${DC_t(o[0],o[1])}</h3>
        <div class="pg-offermeta">${DC_esc(o[2])}</div>
        <p>${DC_t(o[3],o[4])}</p>
        <p class="te">${DC_t(o[5],o[6])}</p>
      </div>`).join("")}</div>
    <div class="pg-two">
      <div class="card"><h3>${DC_t("The horns and the fire that never went out","కొమ్ములు — ఎప్పుడును ఆరని అగ్ని")}</h3>
        <p>${DC_t("The altar had a horn at each corner. Blood of the sin offering was put on those horns (Lev 4:30), and a man in danger could cling to them (1 Ki 1:50). And the fire on the altar was never allowed to go out (Lev 6:13) — it was lit by fire that came out from before the LORD (Lev 9:24), not by man.",
                       "బలిపీఠముకు నాలుగు మూలలలో కొమ్ములుండెను. పాపార్పణ రక్తము కొమ్ములమీద పెట్టి, ప్రాణము పోగొడువాడు వాటిని పట్టుకొనును. బలిపీఠముమీద అగ్ని ఎప్పుడును ఆరిపోవలదు — యెహోవా సన్నిధినుండి వచ్చిన అగ్ని.")}</p>
        ${DC_refs(["Lev 4:30","Lev 6:13","Lev 9:24"])}
      </div>
      <div class="card"><h3>${DC_t("Why five? Because we have five kinds of need","ఎందుకు ఐదు? మనకు ఐదు విధముల అవసరము")}</h3>
        <p>${DC_t("The burnt offering answers the need to give oneself wholly; the grain offering, the need to offer one's work; the peace offering, the need for fellowship; the sin offering, the need for cleansing; the trespass offering, the need to make wrongs right. At the one altar, every kind of need had a way in — and every one of them was met, once for all, at the cross.",
                       "దహన బలి తన్ను పూర్తిగా ఇవ్వవలసిన అవసరమును; భోజనార్పణ తన పని అర్పణము చేయవలసిన అవసరమును; సమాధాన బలి సహవాస అవసరమును; పాపార్పణ శుద్ధి అవసరమును; అధికార బలి తప్పులను సరిదిద్దే అవసరమును తీరుస్తుంది. ఒకే బలిపీఠము దగ్గర ప్రతి అవసరానికి దారి ఉండెను — అన్నిటిని శిలువ యొద్ద ఒకసారిగా తీర్చెను.")}</p>
        ${DC_refs(["Heb 9:14","Heb 10:10","Eph 2:14","2 Cor 5:21"])}
      </div>
    </div>
    <p class="callout">${DC_t("Hover any reference above — the verse itself appears, so the offerings can be studied without leaving this page.",
                               "పై వచనము మీద కర్సర్ పెడితే అసలు వాక్యము కనిపిస్తుంది.")}</p>
  </div></section>`;
}

/* ============================================================
   2. LAMPSTAND — DESIGN, ALMOND BLOSSOMS, AND THE NUMBER SEVEN
   ============================================================ */
function dcLampstandDesign() {
  const lamps = [
    ["1 — the centre shaft","ఒకటి — మధ్య తొడిమ","Christ Himself, the true vine (Jn 15:1), the light of the world (Jn 8:12).",
     "క్రీస్తు తానే — యథార్థ వల్లమును, లోకమునకు వెలుగు."],
    ["2–4 — the three branches on one side","రెండు–నాలుగు — ఒక పక్క మూడు రెమ్మలు","Believers united to Christ, bearing light only as branches in Him (Jn 15:5; Mt 5:14).",
     "క్రీస్తులో కలిసిన విశ్వాసులు — రెమ్మలుగా మాత్రమే వెలుగుతారు."],
    ["5–7 — the three branches on the other side","ఐదు–ఏడు — మరొక పక్క మూడు రెమ్మలు","The same life on the other side: the Church drawn from both Jew and Gentile, one light.",
     "మరొక పక్క అదే జీవితము: యూదులలోను అన్యజనులలోనుండి ఏర్పడిన మండలి — ఒకే వెలుగు."]
  ];
  return `
  <section class="block"><div class="wrap">
    ${DC_head("Exodus 25:31–40 · one beaten work of pure gold","నిర్గమకాండము 25:31–40 · ఒక కొట్టి బంగారు పని",
      "Why the lampstand is a tree, and why seven","దీపస్తంభము ఎందుకు ఒక వృక్షము, ఏడు ఎందుకు",
      "The lampstand was not a lamp stand in our sense: it was a golden tree standing in God's windowless room, with almond blossoms on its branches and seven lamps of fire on its top.",
      "దీపస్తంభము మన అర్థములో ఒక దీపపు నిలువు కాదు: అది దేవుని కిటికీలు లేని గదిలో నిలిచిన ఒక బంగారు వృక్షము.")}
    <div class="pg-two">
      <div class="card"><h3>${DC_t("A tree of life in God's house","దేవుని మందిరములో జీవవృక్షము")}</h3>
        <p>${DC_t("Eden had a tree of life in the midst of the garden (Gen 2:9). The Holy Place had a golden tree in its midst — a shaft with six branches, knops and flowers (Ex 25:32–35). God was teaching Israel that the way back to the tree of life runs through His sanctuary: through blood, and into a room lit by His own life.",
                       "ఏదెను తోట మధ్యంలో జీవవృక్షము ఉండెను (Gen 2:9). పరిశుద్ధ స్థలము మధ్యంలో ఒక బంగారు వృక్షము ఉండెను. జీవవృక్షమునకు తిరిగి వెళ్ళే మార్గము ఆయన మందిరము గుండా పోతుంది.")}</p>
        ${DC_refs(["Gen 2:9","Ex 25:31","Ex 25:32","Ex 25:33"])}
      </div>
      <div class="card"><h3>${DC_t("Almond blossoms — the first tree to wake","బాదమ పువ్వులు — మొదట మేల్కొనే వృక్షము")}</h3>
        <p>${DC_t("The almond blossoms and ripens first in Israel — it is the tree that watches for spring. The cups were made 'like unto almonds' (Ex 25:33), and Aaron's rod, which budded and bore almonds, was kept before the testimony (Num 17:8). So the lampstand is a tree of resurrection life: what was a dead stick in God's house bore fruit.",
                       "బాదమ వృక్షము ఇశ్రాయేలులో మొదట పూచి మొదట ఫలము కాయును — వసంతము కొరకు కాచే వృక్షము. గిన్నెలు బాదమపు పువ్వుల మాదిరిగా చేయబడెను. అహరోను అడ్డదాని మొగ్గు విడిచి బాదములు కాచింది.")}</p>
        ${DC_refs(["Ex 25:33","Num 17:8"])}
      </div>
      <div class="card"><h3>${DC_t("Beaten work — one piece, shaped by blows","కొట్టి పని — ఒక ముక్క, దెబ్బలతో రూపు")}</h3>
        <p>${DC_t("'One beaten work of pure gold' (Ex 25:36): not assembled from parts but hammered out of one talent. Nothing was added to it that was not already in the gold. So Christ was one person — not assembled from parts — and He was formed through suffering (Isa 53:5), yet all was gold.",
                       "అది భాగములతో కలిపినది కాదు, ఒక తలంతు బంగారును కొట్టి రూపొందించినది. క్రీస్తు ఒకే వ్యక్తి; ఆయన దుఃఖము ద్వారా రూపొందించబడెను.")}</p>
        ${DC_refs(["Ex 25:36","Isa 53:5"])}
      </div>
      <div class="card"><h3>${DC_t("The oil — not might, nor power","నూనె — శక్తి కాదు, బలము కాదు")}</h3>
        <p>${DC_t("The lamps burned pure olive oil beaten for the light (Ex 27:20), and the priests trimmed them every morning and evening so the light never failed. Zechariah saw the same seven lamps and heard the interpretation: 'Not by might, nor by power, but by my spirit, saith the LORD of hosts' (Zech 4:2–6).",
                       "దీపములు స్వచ్ఛ జైతునూనెతో వెలుగుచుండెను. యాజకులు ప్రతి ఉదయమును సాయంకాలమును వాటిని సరిచేసేవారు. దీపములు కాకుండా దేవుని ఆత్మవల్ల మాత్రమే వెలుగు.")}</p>
        ${DC_refs(["Ex 27:20","Zech 4:2","Zech 4:6"])}
      </div>
    </div>
    <div class="sec-head"><div>
      <div class="eyebrow">${DC_t("The seven lamps","ఏడు దీపములు")}</div>
      <h2>${DC_t("Seven — the number of what is complete","ఏడు — పూర్తి అయినది సంఖ్య")}</h2>
      <p>${DC_t("Six branches and one shaft; seven lamps. In Scripture seven is completion — God finished creation in six days and rested on the seventh. The lampstand's seven lamps are the fullness of light: nothing is missing.",
                    "ఆరు రెమ్మలు, ఒక తొడిమ; ఏడు దీపములు. వచనములో ఏడు అంటే పూర్తి — దేవుడు ఆరు దినములలో సృష్టిని పూర్తి చేసి ఏడో దినము విశ్రాంతి తీసెను.")}</p>
    </div></div>
    <div class="pg-cards">${lamps.map(l => `
      <div class="card"><h3>${DC_t(l[0],l[1])}</h3><p>${DC_t(l[2],l[3])}</p></div>`).join("")}
      <div class="card"><h3>${DC_t("Seven before the throne","సింహాసనము యెదుట ఏడు")}</h3>
        <p>${DC_t("Revelation shows the original: seven lamps of fire burning before the throne, 'which are the Seven Spirits of God' (Rev 4:5). The golden tree in the Holy Place was the shadow of that — the complete Spirit of God giving light in God's presence.",
                       "ప్రకాశింప చేతివ్రాత అసలు దానిని చూపుతుంది: సింహాసనము యెదుట ఏడు అగ్ని దీపములు — అవి దేవుని ఏడు ఆత్మలు. పరిశుద్ధ స్థలములోని బంగారు వృక్షము దానికి నీడ.")}</p>
        ${DC_refs(["Rev 4:5","Zech 4:6"])}
      </div>
    </div>
    <p class="callout">${DC_t("Eden's tree of life, Israel's golden tree, and the seven Spirits before the throne are one lesson: God's life is the only light in God's house.",
                               "ఏదెను జీవవృక్షము, ఇశ్రాయేలు బంగారు వృక్షము, సింహాసనము యెదుట ఏడు ఆత్మలు — ఒకే పాఠము: దేవుని జీవితమే దేవుని మందిరములో ఒకే వెలుగు.")}</p>
  </div></section>`;
}

/* ============================================================
   3. EDEN -> TABERNACLE, READ LIKE ONE STORY  (appended to #study-eden)
   ============================================================ */
function dcEdenStory() {
  const rows = [
    ["A garden planted eastward in Eden","ఏదెనులో తూర్పున ఒక తోట","Gen 2:8",
     "One gate, on the east side of the court","ఆవరణకు తూర్పున ఒకే ద్వారము","Ex 27:16",
     "The way into God's presence opens on the same side where man was shut out.",
     "మనిషి మూసివేయబడిన అదే పక్కన, దేవుని సన్నిధికి దారి తెరువబడుతుంది."],
    ["God walking in the garden in the cool of the day","చలిగాలి వీచు సమయమందు తోటలో నడిచే దేవుడు","Gen 3:8",
     "The Tabernacle pitched in the middle of the camp","పాళెము మధ్యంలో నిలిపిన గుడారము","Ex 25:8",
     "God moved into the middle of His people's life, not to its edge.",
     "దేవుడు తన జనుల జీవితము మధ్యంలోనకు వచ్చెను, అంచునకు కాదు."],
    ["The tree of life in the midst of the garden","తోట మధ్యంలో జీవవృక్షము","Gen 2:9",
     "The golden lampstand-tree and the table of showbread","బంగారు దీపస్తంభము వృక్షము, సన్నిధి రొట్టెల బల్ల","Ex 25:31",
     "The life and the food Adam lost are set again in God's room.",
     "ఆదాము కోల్పోయిన జీవితము మరియు ఆహారము దేవుని గదిలో మళ్లీ ఉంచబడెను."],
    ["A river going out of Eden to water the garden","ఏదెనులో నుండి తోటకు నీళ్లు ఇచ్చు నది","Gen 2:10",
     "The laver of water between the altar and the tent","బలిపీఠము మరియు గుడారము మధ్య నీటి గంగాళము","Ex 30:18",
     "Water is at the doorway of God's presence in both places.",
     "రెండు చోట్ల దేవుని సన్నిధి గుండా నీళ్లు ఉన్నాయి."],
    ["Cherubim and a flaming sword at the east, keeping the way of the tree of life","తూర్పున కెరూబీములు, జీవవృక్షము దారి కాపాడు మంట కత్తి","Gen 3:24",
     "Cherubim woven into the veil — and the way into the Most Holy guarded","తెరములో నేసిన కెరూబీములు — అతి పరిశుద్ధ స్థలము దారి కాపాడబడెను","Ex 26:31",
     "The same guardians, now at the door of God's house instead of the gate of the garden.",
     "అదే కాపలాదారులు — ఇప్పుడు తోట గుండా కాకుండా దేవుని మందిరపు ద్వారము దగ్గర."],
    ["Gold, bdellium and onyx stone in the land","ఆ దేశములో బంగారుము, బెదోల్యము, సుగంధ రాయి","Gen 2:12",
     "Gold overlay and onyx stones on the ephod","బంగారు పూసన, ధోపటి మీద సుగంధ రాళ్లు","Ex 28:9",
     "The materials of the garden reappear in the garments of the priest who goes in.",
     "తోట పదార్థములు లోపలికి వెళ్ళే యాజకుని వస్త్రములలో మళ్లీ కనిపిస్తాయి."],
    ["Adam put into the garden to dress it and to keep it","ఆదామును తోట చూచుకొనుమని కాపాడుమని ఉంచెను","Gen 2:15",
     "The priests to serve and to keep the sanctuary","పరిశుద్ధ స్థలమును సేవించుటకు కాపాడుటకు యాజకులు","Num 3:7",
     "The work man was given in Eden is given again to the priests in the Tabernacle.",
     "ఏదెనులో మనిషికి ఇవ్వబడిన పని గుడారములో యాజకులకు మళ్లీ ఇవ్వబడెను."],
    ["'It is not good that the man should be alone'","మనిషి ఒంటరిగా ఉండుట నలంకాదు\" అని","Gen 2:18",
     "'Let them make me a sanctuary; that I may dwell among them'","వారు నాకు పరిశుద్ధ స్థలము చేయవలెను; నాకు వారి మధ్య నివసించడము కలుగును","Ex 25:8",
     "The God who made a companion for man now makes a home among men.",
     "మనిషికి ఒక సహచరుని కల్పించిన దేవుడు, ఇప్పుడు మనుషుల మధ్య ఇల్లు కట్టుచున్నాడు."]
  ];
  return `
  <section class="block"><div class="wrap">
    ${DC_head("Genesis 2–3 and Exodus 25–30 read together","ఆదికాండము 2–3 మరియు నిర్గమకాండము 25–30 కలిపి చదవడం",
      "Eden and the Tabernacle — the same pattern, told as a story","ఏదెను మరియు గుడారము — అదే మాదిరి, ఒక కథగా",
      "Read down the page and the garden becomes a tent. Every feature Adam lost reappears, arranged by God around a way back in.",
      "పై నుండి క్రిందికి చదివితే తోట గుడారముగా మారుతుంది. ఆదాము కోల్పోయిన ప్రతిది మళ్లీ కనిపిస్తుంది.")}
    <div class="pg-cards">${rows.map((r,i) => `
      <div class="card"><span class="mono" style="color:var(--gold)">${String(i+1).padStart(2,"0")}</span>
        <h3>${DC_t(r[0],r[1])}</h3>
        <p><b>${DC_t("In Eden:", "ఏదెనులో:")}</b> ${DC_ref(r[2])}</p>
        <p><b>${DC_t("In the Tabernacle:", "గుడారములో:")}</b> ${DC_t(r[3],r[4])} ${DC_ref(r[5])}</p>
        <p class="te">${DC_t(r[6],r[7])}</p>
      </div>`).join("")}</div>
    <p class="callout">${DC_t("The Tabernacle is Eden rebuilt in a form a sinner could approach — through blood, and under guard, until the guard was removed.",
                               "గుడారము పాపి చేరగల రూపములో మళ్లీ నిర్మించిన ఏదెను — రక్తము ద్వారా, కాపలా మధ్య.")}</p>
  </div></section>`;
}

/* ============================================================
   4. TABERNACLE -> JESUS, incl. THE FOUR COLOURS OF THE GATE  (#study-jesus)
   ============================================================ */
function dcJesusMapping() {
  const colours = [
    ["Blue","నీలము","Heaven's colour: the sky above and the Lord from heaven.","పరలోక రంగు: పైన ఆకాశము, పరలోకమునుండి వచ్చిన ప్రభువు.",
     "Christ is the Lord from heaven (1 Cor 15:47) — the Word made flesh (Jn 1:14)."],
    ["Purple","క్షౌమము","Royalty: the colour of kings.","రాజుల రంగు: రాజరికము.",
     "The soldiers put a purple robe on Christ in mockery (Jn 19:2) — but He is the King whose robe it really was."],
    ["Scarlet","ఎర్రని రంగు","Blood and life: the dye made from a crushed insect.","రక్తము మరియు జీవితము: నలిపిన చీమిని నుండి వచ్చే రంగు.",
     "They stripped Him and put a scarlet robe on Him (Mt 27:28); He was crushed for our iniquities (Isa 53:5)."],
    ["Fine linen (white)","సన్నని నార","Purity: the clean, bright cloth of the righteous.","పరిశుద్ధి: సన్నని నార — నీతిమంతుల వస్త్రము.",
     "His coat was without seam, woven from the top throughout (Jn 19:23) — the seamless righteousness of Christ."]
  ];
  const map = [
    ["The gate of the court","ఆవరణ ద్వారము","Ex 27:16","'I am the door' (Jn 10:9); 'I am the way' (Jn 14:6).","నేను ద్వారమును; నేను మార్గమును."],
    ["The bronze altar","కాంస్య బలిపీఠము","Ex 27:1","Christ offered Himself once for all (Heb 9:14; Heb 10:10).","క్రీస్తు తన్ను ఒకసారిగా అర్పణము చేసెను."],
    ["The laver","గంగాళము","Ex 30:18","Washing of water by the Word (Eph 5:26); 'except I wash thee, thou hast no part with me' (Jn 13:8).","జల్లు ధరింపజేయువాడు మన సహవాసమునకు అవసరము."],
    ["The lampstand","దీపస్తంభము","Ex 25:31","'I am the light of the world' (Jn 8:12); 'I am the true vine' (Jn 15:1).","నేను లోకమునకు వెలుగును; నేను యథార్థ వల్లమును."],
    ["The table of showbread","సన్నిధి రొట్టెల బల్ల","Ex 25:23","'I am the bread of life' (Jn 6:35).","నేను జీవవర్తమును."],
    ["The altar of incense","ధూపవేదిక","Ex 30:1","He ever liveth to make intercession (Heb 7:25); the prayers of the saints as incense (Rev 8:3).","ఆయన మధ్యస్తియై యెప్పుడును జీవించుచున్నాడు."],
    ["The veil","తెరము","Ex 26:31","The veil of the temple was rent from top to bottom at His death (Mt 27:51); His flesh is the new and living way (Heb 10:20).","ఆయన మరణమందు తెరము పైనుండి క్రిందికి చీలికపోయెను."],
    ["The mercy seat and the ark","కరుణాపీఠము మరియు మందసము","Ex 25:17","Christ is the propitiation (Rom 3:25), the mercyseat overshadowed by cherubim of glory (Heb 9:5).","క్రీస్తు మన ప్రాయశ్చిత్తము."],
    ["The high priest","మహా యాజకు","Ex 28:1","A great high priest, Jesus the Son of God, passed into the heavens (Heb 4:14).","యేసు మహా యాజకుడు పరలోకములకు పోయెను."]
  ];
  return `
  <section class="block"><div class="wrap">
    ${DC_head("Exodus and the Gospels read side by side","నిర్గమకాండము మరియు సువార్తలు పక్కపక్క",
      "Every furnishing is a statement about Christ","ప్రతి పరికరము క్రీస్తు గురించి ఒక ప్రకటన",
      "Walk the Tabernacle in order and every object answers a question about Jesus: how we enter, how we are cleansed, how we are fed, how we are prayed for, and how the way was opened.",
      "గుడారములో క్రమముగా నడిస్తే ప్రతి వస్తువు యేసు గురించి ఒక ప్రశ్నకు సమాధానమిస్తుంది.")}
    <div class="pg-cards">${map.map(m => `
      <div class="card"><h3>${DC_t(m[0],m[1])}</h3>
        <div class="pg-offermeta">${DC_ref(m[2])}</div>
        <p>${DC_t(m[3],m[4])}</p>
      </div>`).join("")}</div>

    <div class="sec-head"><div>
      <div class="eyebrow">${DC_t("The gate · Exodus 26:1 and 27:16","ద్వారము · నిర్గమకాండము 26:1 మరియు 27:16")}</div>
      <h2>${DC_t("The four colours of the hanging — and the garments of Christ","పరదలోని నాలుగు రంగులు — క్రీస్తు వస్త్రములు")}</h2>
      <p>${DC_t("There was one way in: a hanging twenty cubits wide, woven in blue, purple, scarlet and fine linen. Those four colours are not decoration. On the day Christ was crucified, the same four colours were on His body.",
                    "లోపలికి ఒకే దారి: నీలము, క్షౌమము, ఎర్రని రంగు మరియు సన్నని నారతో నేసిన ఇరవై పలుగుల పరద. ఆ నాలుగు రంగులు అలంకారము కావు.")}</p>
    </div></div>
    <div class="pg-cards">${colours.map(c => `
      <div class="card"><h3>${DC_t(c[0],c[1])}</h3>
        <p>${DC_t(c[2],c[3])}</p>
        <p class="te">${DC_t(c[4],c[5])}</p>
      </div>`).join("")}</div>
    ${DC_refs(["Ex 26:1","Ex 27:16","Jn 19:2","Mt 27:28","Jn 19:23","Isa 53:5"])}
    <p class="callout">${DC_t("At the gate, a worshipper saw heaven's blue, royalty's purple, blood's scarlet and linen's white — and on the cross, a watcher saw the same four on the body of the one who is the Door.",
                               "ద్వారము దగ్గర ఆరాధకుడు పరలోక నీలము, రాజరిక క్షౌమము, రక్త ఎరుపు, నార యొక్క స్వచ్ఛము చూచెను — శిలువ దగ్గర అదే నాలుగు ద్వారమైన వాని శరీరము మీద కనిపించెను.")}</p>
  </div></section>`;
}

/* ============================================================
   5. THE HEAVENLY PATTERN  (appended to #study-heavenly)
   ============================================================ */
function dcHeavenlyPattern() {
  return `
  <section class="block"><div class="wrap">
    ${DC_head("Hebrews 8:5 · Revelation 4 and 11","హెబ్రీ 8:5 · ప్రకాశింప 4 మరియు 11",
      "The pattern shown on the mount — and the original it copies","పర్వతము మీద చూపిన మాదిరి — మరియు దాని అసలు",
      "Moses was warned: 'See, saith he, that thou make all things according to the pattern shewed to thee in the mount.' The Tabernacle was not a design; it was a copy. Revelation opens the original.",
      "మోషేకు హెచ్చరించబడెను: పర్వతము మీద నీకు చూపిన మాదిరిగా యెల్లటిని చేయిమని. గుడారము ఒక రూపకల్పన కాదు; అది ఒక ప్రతిరూపము.")}
    <div class="pg-two">
      <div class="card"><h3>${DC_t("The temple of God was opened in heaven","పరలోకమందు దేవుని మందిరము తెరువబడెను")}</h3>
        <p>${DC_t("'And the temple of God was opened in heaven, and there was seen in his temple the ark of his testament' (Rev 11:19). The ark Moses made had an original — the one in heaven did not come from earth.",
                       "'పరలోకమందు దేవుని మందిరము తెరువబడెను. అతని మందిరమందు అతని నియమము గల మందసము కనబడెను' (Rev 11:19).")}</p>
        ${DC_refs(["Rev 11:19","Heb 8:5","Ex 25:9"])}
      </div>
      <div class="card"><h3>${DC_t("Seven lamps of fire before the throne","సింహాసనము యెదుట ఏడు అగ్ని దీపములు")}</h3>
        <p>${DC_t("The golden lampstand had seven lamps (Ex 25:37). Before the throne there are seven lamps of fire, 'which are the Seven Spirits of God' (Rev 4:5). The light in God's earthly house was a shadow of the light in God's heavenly house.",
                       "బంగారు దీపస్తంభమునకు ఏడు దీపములు (Ex 25:37). సింహాసనము యెదుట ఏడు అగ్ని దీపములు ఉన్నాయి — అవి దేవుని ఏడు ఆత్మలు.")}</p>
        ${DC_refs(["Rev 4:5","Ex 25:37"])}
      </div>
      <div class="card"><h3>${DC_t("The altar of incense, before the throne","ధూపవేదిక — సింహాసనము ముందు")}</h3>
        <p>${DC_t("In the Holy Place the altar of incense stood just before the veil. In heaven an angel stands at the altar with a golden censer, and the incense is offered with the prayers of all saints (Rev 8:3).",
                       "పరిశుద్ధ స్థలములో ధూపవేదిక తెరము ముందు నిలిచియుండెను. పరలోకమందు ఒక దూత బంగారు ధూపపాత్రముతో బలిపీఠము దగ్గర నిలిచెను.")}</p>
        ${DC_refs(["Rev 8:3","Ex 30:1","Heb 7:25"])}
      </div>
      <div class="card"><h3>${DC_t("What the pattern means for us","ఆ మాదిరి మనకు ఏమి అర్థమిస్తుంది")}</h3>
        <p>${DC_t("If the Tabernacle was a copy, then the realities it pointed to are not pictures but persons and places: a real High Priest, a real blood, a real throne, a real heaven opened. The shadows have passed; the substance stands.",
                       "గుడారము ఒక ప్రతిరూపమైతే, అది చూపించిన సత్యములు చిత్రములు కావు — అవి వ్యక్తులు మరియు స్థలములు.")}</p>
        ${DC_refs(["Heb 9:12","Heb 9:24","Heb 10:1","Heb 8:5"])}
      </div>
    </div>
  </div></section>`;
}

/* ============================================================
   6. THE HISTORY BEFORE SINAI — TOLD AS A STORY  (appended to #history)
   ============================================================ */
function dcHistoryStory() {
  const P = [
    ["A family goes down to Egypt","ఒక కుటుంబము ఐగుప్తుకు వెళ్ళుట","Ex 1:1",
     "Jacob's family came into Egypt as honoured guests — seventy souls, received because of Joseph. They were shepherds in a land that despised shepherds, and yet they were provided for in the best of the land, Goshen.",
     "యాకోబు కుటుంబము ఐగుప్తులో గౌరవపు అతిథులుగా వచ్చెను — డెబ్బది ప్రాణములు, యోసేపు నిమిత్తము చేర్చబడిరి."],
    ["A new king who did not know Joseph","యోసేపును ఎరుగని కొత్త రాజు","Ex 1:8",
     "In time a king arose who did not know Joseph. The guests became slaves. Taskmasters were set over them to afflict them with burdens, and they built treasure cities for Pharaoh — Pithom and Raamses (Ex 1:11).",
     "కాలము గడిచిన తరువాత యోసేపును ఎరుగని రాజు వచ్చెను. అతిథులు దాసులైరి. వారిని బాధపెట్టు అధిపతులు నియమించి పితోము రామెసెసు పట్టణములు కట్టించిరి."],
    ["Four hundred and thirty years of bitter bondage","నాలుగువందల ముప్పై సంవత్సరముల చేదు దాస్యము","Ex 12:41",
     "Their lives were made bitter with hard bondage — in mortar, in brick, and in all manner of field service (Ex 1:14). Israel stayed in Egypt four hundred and thirty years, 'even the selfsame day' (Ex 12:41).",
     "వారి జీవితము కఠిన దాస్యముతో చేదయింది — గారు, ఇటుకల, పొలము పని. ఇశ్రాయేలు ఐగుప్తులో నాలుగువందల ముప్పది సంవత్సరములు ఉండెను."],
    ["God heard their cry","దేవుడు వారి కేక వినెను","Ex 2:23",
     "The king of Egypt died, and Israel sighed by reason of the bondage and cried — 'and their cry came up unto God' (Ex 2:23). God heard their groaning and remembered His covenant with Abraham, with Isaac and with Jacob (Ex 2:24).",
     "ఐగుప్తు రాజు మరణించెను. దాస్యము చేత ఇశ్రాయేలు నిశ్వాసించి కేకపెట్టెను — వారి కేక దేవునికి ఎదురెత్తెను. దేవుడు తన నిబంధనను జ్ఞాపకము చేసికొనెను."],
    ["Moses at the burning bush","మంట బుట్ట దగ్గర మోషే","Ex 3:7",
     "God said: 'I have surely seen the affliction of my people which are in Egypt' (Ex 3:7). Moses, a shepherd in the wilderness, was sent back to Pharaoh — with a promise: 'Certainly I will be with thee' (Ex 3:12).",
     "దేవుడు: 'నా జనులు ఐగుప్తిలో బాధపడుట నేను నిశ్చయముగా చూచెను' అని మండించెను. అడవిలో గొఱ్ఱల కాచే మోషే ఫరో దగ్గరకు పంపబడెను."],
    ["Borne on eagles' wings to Sinai","గ్రద్దల రెక్కలమీద సీనాయికి","Ex 19:4",
     "After the plagues and the Passover, Israel came out. 'Ye have seen what I did unto the Egyptians, and how I bare you on eagles' wings, and brought you unto myself' (Ex 19:4). At Sinai God offered them a covenant: a kingdom of priests and a holy nation (Ex 19:6).",
     "ఆపతులు మరియు పస్కా తరువాత ఇశ్రాయేలు బయటకు వచ్చెను. 'గ్రద్దల రెక్కలమీద మిమును మోసి నా యొద్దకు తెచ్చితిని.' సీనాయిలో దేవుడు నియమము ప్రతిపాదించెను."],
    ["The pattern given on the mount","పర్వతము మీద ఇవ్వబడిన మాదిరి","Ex 25:8",
     "On the mountain, covered by the cloud six days, Moses was called into the midst of the cloud on the seventh day (Ex 24:16). There God spoke the words that begin the Tabernacle: 'Let them make me a sanctuary; that I may dwell among them' (Ex 25:8) — 'according to all that I shew thee' (Ex 25:9).",
     "పర్వతము మీద మేఘము ఆరు దినములు కప్పుకొని యుండెను. ఏడో దినము మోషే మేఘమండలమునుండి పిలిచెను. అక్కడ దేవుడు పరిశుద్ధ గుడారము గురించి మాటలాడెను: 'వారు నాకు పరిశుద్ధ స్థలము చేయవలెను. నాకు వారి మధ్య నివసించడము కలుగును.'"]
  ];
  return `
  <section class="block"><div class="wrap">
    ${DC_head("Exodus 1–25 · one continuous story","నిర్గమకాండము 1–25 · ఒకే కథ",
      "Before the Tabernacle: Egypt, the 430 years, and the God who remembered","గుడారమునకు ముందు: ఐగుప్తు, 430 సంవత్సరములు, జ్ఞాపకము చేసికొనిన దేవుడు",
      "The Tabernacle does not begin at Sinai. It begins with a family in Egypt, a king who forgot, four hundred years of slavery, a cry God heard, and a shepherd with a stick in his hand. Read it straight through.",
      "గుడారము సీనాయిలో మొదలవలదు. అది ఐగుప్తులో ఒక కుటుంబముతో, మరచిపోయిన రాజుతో, నాలుగు వందల సంవత్సరముల దాస్యముతో, దేవుడు విన్న కేకతో మొదలవుతుంది.")}
    <div class="pg-storyline">${P.map((p,i) => `
      <article class="pg-chapter"><div class="pg-chnum">${String(i+1).padStart(2,"0")}</div>
        <div class="pg-chbody"><h2>${DC_t(p[0],p[1])}</h2>
          <div class="pg-chrefs">${DC_ref(p[2])}</div>
          <p>${DC_t(p[3],p[4])}</p>
        </div>
      </article>`).join("")}</div>
    <p class="callout">${DC_t("And then, on the mountain, God gave Moses the pattern. The rest of this site is that pattern, walked through piece by piece.",
                               "అనంతరము పర్వతము మీద దేవుడు మోషేకు మాదిరి ఇచ్చెను. ఈ సైటులో మిగిలినదంతా ఆ మాదిరే.")}</p>
  </div></section>`;
}

/* ============================================================
   APPEND — wrap the existing page functions so the new sections
   are added after the original content (nothing is removed).
   ============================================================ */
function dcAppend(name, extraFn) {
  const T = window.PG_ROUTES;
  const orig = (T && typeof T === "object") ? T[name] : null;
  if (typeof orig !== "function") return false;
  if (orig.__dcWrapped) return true;
  const wrapped = function(){ return orig.apply(this, arguments) + extraFn(); };
  wrapped.__dcWrapped = true;
  T[name] = wrapped;
  return true;
}
dcAppend("altar",     dcAltarOfferings);
dcAppend("lampstand", dcLampstandDesign);

/* the three study pages live in studies.js (exposed as window.STUDY_ROUTES) */
(function(){
  const T = window.STUDY_ROUTES;
  if (!T) return;
  const wrap = (name, extra) => {
    const o = T[name]; if (typeof o !== "function" || o.__dcWrapped) return;
    const w = function(){ return o.apply(this, arguments) + extra(); }; w.__dcWrapped = true; T[name] = w;
  };
  wrap("study-eden",     dcEdenStory);
  wrap("study-jesus",    dcJesusMapping);
  wrap("study-heavenly", dcHeavenlyPattern);
  /* history is a function (pgHistory) used by site-router */
  if (typeof window.pgHistory === "function" && !window.pgHistory.__dcWrapped){
    const o = window.pgHistory;
    const w = function(){ return o.apply(this, arguments) + dcHistoryStory(); }; w.__dcWrapped = true;
    window.pgHistory = w;
  }
})();


/* ---------- second pass: pre-existing references on these pages that had no text ---------- */
if (typeof VERSES === "object") {
  const DC_V2 = {
    "Lev 1:10": ["And if his offering be of the flocks, namely, of the sheep, or of the goats, for a burnt sacrifice; he shall bring it a male without blemish.",
                  "వాటిలో గొర్రెల మంద నుండి అనగా గొఱ్ఱలలోను మేకలలోను దహన బలిగా తెచ్చుటకు దోషములేని మగజంతువు తెచ్చవలెను."],
    "Lev 4:3": ["If the priest that is anointed do sin according to the sin of the people; then let him bring for his sin, which he hath sinned, a young bullock without blemish unto the LORD for a sin offering.",
                 "అభిషిక్త యాజకుడు జనము చేసే పాపము చేసినయెడల తాను చేసిన పాపము నిమిత్తము దోషములేని ఒక యెడ్డలు పాపార్పణముగా యెహోవాకు తెచ్చవలెను."],
    "Lev 4:14": ["When the sin which they have sinned against it come to their knowledge, then the congregation shall offer a young bullock for the sin, and bring him before the tabernacle of the congregation.",
                  "తాము చేసిన పాపము వారికి తెలిసినప్పుడు సమాజము ఆ పాపము నిమిత్తము ఒక యెడ్డలు పాపార్పణముగా తెచ్చి గుడారద్వారము ముందు ఉంచవలెను."],
    "Lev 4:23": ["Or if his sin, wherein he hath sinned, come to his knowledge; then he shall bring as his offering a kid of the goats, a male without blemish.",
                  "తాను చేసిన పాపము అతనికి తెలిసినప్పుడు దోషములేని మగ మేకపిల్లను తన బలిగా తెచ్చవలెను."],
    "Lev 5:15": ["If a soul commit a trespass, and sin through ignorance, in the holy things of the LORD; then he shall bring for his trespass unto the LORD a ram without blemish out of the flocks, with thy estimation by shekels of silver, after the shekel of the sanctuary, for a trespass offering.",
                  "ఒకావనినిని యెహోవా పరిశుద్ధ విషయములలో అజ్ఞానమువల్ల అపరాధం చేసినయెడల గొర్రెలలో దోషములేని ఒక మేకపు పొట్టును పరిహారముగా యెహోవాకు తెచ్చవలెను."],
    "Lev 5:16": ["And he shall make amends for the harm that he hath done in the holy thing, and shall add the fifth part thereto, and give it unto the priest: and the priest shall make an atonement for him with the ram of the trespass offering, and it shall be forgiven him.",
                  "పరిశుద్ధ విషయములో అతడు చేసిన నష్టమును సరిదిద్ది దానికి ఐదో భాగము కలిపి యాజకునికి ఇవ్వవలెను."],
    "Lk 2:24": ["And to offer a sacrifice according to that which is said in the law of the Lord, A pair of turtledoves, or two young pigeons.",
                "ప్రభువు విధిలో చెప్పినట్లు రెండు పావురములు లేక రెండు చిన్న పావురాలు బలిగా అర్పణము చేయవలెను."],
    "Ex 25:39": ["Of a talent of pure gold shall he make it, with all these vessels.",
                 "ఇవి యెల్లిటితో కూడ ఒక తలంతు స్వచ్ఛ బంగారుతో అతడు దాని చేయవలెను."],
    "Jn 1:4": ["In him was life; and the life was the light of men.",
                "ఆయనలో జీవితముండెను. ఆ జీవితము మనుష్యులకు వెలుగుగా నుండెను."],
    "Mt 5:16": ["Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
                "మీ తండ్రి పరలోకములో ఉన్నవాడు మహిమ పొందునట్లు మీ సన్నిధిలో మీ వెలుగు ప్రకాశింపుడిని."],
    "Ex 28:1": ["And take thou unto thee Aaron thy brother, and his sons with him, from among the children of Israel, that he may minister unto me in the priest's office, even Aaron, Nadab and Abihu, Eleazar and Ithamar, Aaron's sons.",
                "నీ సహోదరుడైన అహరోనును అతని కుమారులను ఇశ్రాయేలీయులలో నుండి నీ యొద్దకు తీసికొని యాజకులుగా నాకు సేవ చేయించుము."]
  };
  for (const k in DC_V2) { if (!(k in VERSES)) VERSES[k] = DC_V2[k]; }
}


/* ---------- third pass: first verses of ranged references ---------- */
if (typeof VERSES === "object") {
  const DC_V3 = {
    "Lev 7:11": ["And this is the law of the sacrifice of peace offerings, which he shall offer unto the LORD.",
                  "ఇది యెహోవాకు అర్పణము చేయవలసిన సమాధాన బలుల విధి."],
    "Lev 4:1": ["And the LORD spake unto Moses, saying,",
                "యెహోవా మోషేతో మాటలాడెను."],
    "Lev 6:24": ["And the LORD spake unto Moses, saying,",
                "యెహోవా మోషేతో మాటలాడెను."],
    "Lev 5:14": ["And the LORD spake unto Moses, saying,",
                "యెహోవా మోషేతో మాటలాడెను."]
  };
  for (const k in DC_V3) { if (!(k in VERSES)) VERSES[k] = DC_V3[k]; }
}

} /* end TABERNACLE_DEEP guard */
