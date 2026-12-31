/* ============================================================
   TABERNACLE STUDY — DEEP STUDIES MODULE
   (additive; loads after enhance.js; changes no existing behaviour)
   Adds three deep-study pages from the user's research:
     #study-heavenly — The Heavenly Pattern of the Tabernacle
     #study-eden     — The Garden of Eden and the Tabernacle
     #study-jesus    — The Tabernacle and Jesus Christ
   • 3 nav buttons, internal routes only (no external links)
   • every scripture chip pops up the verse on hover/tap
     (reuses enhance.js VERSES + showVerse; extra texts merged in below)
   • images from the research are bundled in ./images/studies/
   ============================================================ */
(function(){
"use strict";
if (typeof window.TABERNACLE_STUDIES !== "undefined") return;
window.TABERNACLE_STUDIES = true;

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const te = () => (typeof LANG !== "undefined" && LANG === "te");

/* ------------------------------------------------------------
   1. EXTRA VERSE TEXTS (merged into the site's VERSES map)
   ------------------------------------------------------------ */
const STUDY_VERSES = {
  "1 Cor 10:16":["The cup of blessing which we bless, is it not the communion of the blood of Christ?","ఆశీర్వాద పాత్ర — క్రీస్తు రక్తం సహవాసం కాదా?"],
  "1 Cor 3:16":["Know ye not that ye are the temple of God, and that the Spirit of God dwelleth in you?","మీరు దేవుని మందిరమని, దేవుని ఆత్మ మీలో నివసించుచున్నాడని మీరు తెలియక యున్నారా?"],
  "1 Cor 6:19":["What? know ye not that your body is the temple of the Holy Ghost which is in you?","మీ శరీరం మీలో ఉన్న పరిశుద్ధాత్మ మందిరమని తెలియక యున్నారా?"],
  "1 Jn 1:7":["But if we walk in the light … the blood of Jesus Christ his Son cleanseth us from all sin.","వెలుగులో నడిస్తే … ఆయన కుమారుడు యేసు రక్తం మనల్ని ప్రతి పాపం నుండి శుద్ధి చేయును."],
  "1 Jn 1:9":["If we confess our sins, he is faithful and just to forgive us our sins.","మన పాపాలను ఒప్పుకుంటే ఆయన నమ్మకమైనవాడు, నీతిమంతుడు — మన పాపాలను మన్నించును."],
  "1 Ki 6:23":["And within the oracle he made two cherubims of olive tree, each ten cubits high.","లోపలి మందిరంలో అతడు ఒలివ్ చెట్టు కర్రతో పది మూర్ల ఎత్తు రెండు కెరూబులను చేసెను."],
  "1 Ki 8:11":["So that the priests could not stand to minister by reason of the cloud: for the glory of the LORD had filled the house of the LORD.","యెహోవా మహిమ యెహోవా గృహాన్ని నింపినందున యాజకులు సేవ చేయుటకు నిలబడ లేకపోయిరి."],
  "1 Pet 1:18":["Forasmuch as ye know that ye were not redeemed with corruptible things …","మీరు నశించే వస్తువులతో విమోచించబడలేదని మీకు తెలియును."],
  "1 Pet 1:19":["But with the precious blood of Christ, as of a lamb without blemish and without spot.","క్రీస్తు విలువైన రక్తంతో — నిర్దోషి, నిష్కళంక గొర్రెపిల్ల వలె."],
  "1 Pet 2:5":["Ye also, as lively stones, are built up a spiritual house, an holy priesthood.","మీరు కూడ జీవమైన రాళ్లవలె ఆత్మీయ గృహంగా, పవిత్ర యాజకత్వంగా నిర్మించబడుదురు."],
  "1 Pet 2:9":["But ye are a chosen generation, a royal priesthood, an holy nation.","మీరు ఎన్నుకోబడిన తరం, రాజ యాజకత్వం, పవిత్ర జాతి."],
  "1 Tim 2:5":["For there is one God, and one mediator between God and men, the man Christ Jesus.","ఒకే దేవుడు, దేవునికి మనుష్యులకు మధ్య ఒకే మధ్యవర్తి — మనుష్యుడు క్రీస్తు యేసు."],
  "2 Chr 5:14":["So that the priests could not stand to minister by reason of the cloud: for the glory of the LORD had filled the house of God.","యెహోవా మహిమ దేవుని గృహాన్ని నింపినందున యాజకులు నిలబడ లేకపోయిరి."],
  "Acts 15:16":["After this I will return, and will build again the tabernacle of David.","తరువాత నేను తిరిగి వచ్చి దావీదు గుడారాన్ని మళ్ళీ నిర్మించెదను."],
  "Col 2:9":["For in him dwelleth all the fulness of the Godhead bodily.","ఆయనలో దేవత్వమంతా శరీరంలో నివసించుచున్నది."],
  "Deut 31:9":["And Moses wrote this law, and delivered it unto the priests the sons of Levi.","మోషే ఈ ధర్మశాసనం వ్రాసి లేవీ కుమారులైన యాజకులకు అప్పగించెను."],
  "Eph 2:18":["For through him we both have access by one Spirit unto the Father.","ఆయన ద్వారా మనమిద్దరము ఒక ఆత్మ ద్వారా తండ్రి దగ్గరకు వచ్చునది ఉంది."],
  "Eph 2:22":["In whom ye also are builded together for an habitation of God through the Spirit.","ఆయనలో మీరు ఆత్మ ద్వారా దేవుని నివాసముగా కట్టబడి యున్నారు."],
  "Eph 5:26":["That he might sanctify and cleanse it with the washing of water by the word.","వాక్యం ద్వారా నీటి స్నానంతో పవిత్రపరచి శుద్ధి చేయునట్లు."],
  "Ex 25:10":["And they shall make an ark of shittim wood: two cubits and a half shall be the length thereof.","వారు కుంకుమ చెట్టు కర్రతో ఒక మందసం చేయవలెను."],
  "Ex 25:17":["And thou shalt make a mercy seat of pure gold.","నీవు స్వచ్ఛమైన బంగారంతో ఒక కరుణాపీఠం చేయవలెను."],
  "Ex 25:18":["And thou shalt make two cherubims of gold, of beaten work shalt thou make them, in the two ends of the mercy seat.","కరుణాపీఠం రెండు చివరలలో రెండు బంగారు కెరూబులను చేయవలెను."],
  "Ex 25:21":["And thou shalt put the mercy seat above upon the ark; and in the ark thou shalt put the testimony that I shall give thee.","కరుణాపీఠాన్ని మందసం పైన ఉంచవలెను."],
  "Ex 25:22":["And there I will meet with thee, and I will commune with thee from above the mercy seat.","అక్కడ నేను నీతో కలుదును; కరుణాపీఠం మీద నుండి నీతో మాటలాడుదును."],
  "Ex 25:23":["Thou shalt also make a table of shittim wood.","నీవు కుంకుమ చెట్టు కర్రతో ఒక బల్లు కూడ చేయవలెను."],
  "Ex 25:30":["And thou shalt set upon the table shewbread before me alway.","బల్లపై ఎప్పుడూ నా ముందు సన్నిధి రొట్టెలు ఉంచవలెను."],
  "Ex 25:31":["And thou shalt make a candlestick of pure gold.","నీవు స్వచ్ఛమైన బంగారంతో ఒక దీపస్తంభం చేయవలెను."],
  "Ex 25:37":["And thou shalt make the seven lamps thereof: and they shall light the lamps thereof, that they may give light over against it.","దాని ఏడు దీపాలు చేయవలెను; అవి వెలుగు ఇచ్చునట్లు వెలిగింపవలెను."],
  "Ex 25:40":["And look that thou make them after their pattern, which was shewed thee in the mount.","పర్వతం మీద నీకు చూపబడిన మాదిరిగానే వాటిని నిర్మించు."],
  "Ex 25:8":["And let them make me a sanctuary; that I may dwell among them.","నా నివాసమందిరమును వారు నిర్మింపుడి విధిగా నేను వారి నడుమ నివసించుదును."],
  "Ex 25:9":["According to all that I shew thee, after the pattern of the tabernacle … so shall ye make it.","నేను నీకు చూపు సమస్తము ప్రకారంగా — గుడారపు మాదిరిగానే నిర్మించుడి."],
  "Ex 26:1":["Moreover thou shalt make the tabernacle with ten curtains of fine twined linen, and blue, and purple, and scarlet: with cherubims of cunning work shalt thou make them.","నీవు గుడారాన్ని సన్నని నార వస్త్రం, నీలము, ధూమ్రము, రక్తవర్ణముతో పది తెరలు చేయవలెను."],
  "Ex 26:31":["And thou shalt make a vail of blue, and purple, and scarlet, and fine twined linen of cunning work: with cherubims shall it be made.","నీవు నీలము, ధూమ్రము, రక్తవర్ణముతో చక్కగా నేసిన తెర చేయవలెను; అందు కెరూబులు చేయబడవలెను."],
  "Ex 26:33":["And thou shalt hang up the vail under the taches, that thou mayest bring in thither within the vail the ark of the testimony.","తెరను కడ్డీల కింద వేలాడద్రోవలెను; తెర లోపల సాక్ష్య మందసాన్ని తేవలెను."],
  "Ex 26:36":["And thou shalt make an hanging for the tent door of blue, and purple, and scarlet, and fine twined linen, wrought with needlework.","గుడారపు తలుపు కొరకు నీలము, ధూమ్రము, రక్తవర్ణముతో సూదిపని చేసిన తెర చేయవలెను."],
  "Ex 27:1":["And thou shalt make an altar of shittim wood, five cubits long, and five cubits broad.","నీవు కుంకుమ చెట్టు కర్రతో ఐదు మూర్ల వెడల్పు, ఐదు మూర్ల పొడవు బలిపీఠం చేయవలెను."],
  "Ex 27:13":["And the breadth of the court on the east side shall be fifty cubits.","ఆవరణ తూర్పు వైపు వెడల్పు యేబది మూర్లు ఉండవలెను."],
  "Ex 27:16":["And for the gate of the court shall be an hanging of twenty cubits, of blue, and purple, and scarlet, and fine twined linen, wrought with needlework.","ఆవరణ గుమ్మం కొరకు ఇరవై మూర్ల తెర ఉండవలెను — నీలము, ధూమ్రము, రక్తవర్ణము, సూదిపని సన్నని నార."],
  "Ex 27:9":["And thou shalt make the court of the tabernacle: for the south side southward there shall be hangings for the court of an hundred cubits long.","గుడారపు ఆవరణ దక్షిణ వైపున వంద మూర్ల తెరలు ఉండవలెను."],
  "Ex 29:45":["And I will dwell among the children of Israel, and will be their God.","నేను ఇశ్రాయేలు కుమారుల మధ్య నివసించి వారి దేవుడనగుదును."],
  "Ex 29:46":["And they shall know that I am the LORD their God, that brought them forth out of the land of Egypt.","నేను యెహోవా — వారిని ఐగుప్తు దేశం నుండి తీసుకువచ్చిన వారి దేవుడనని వారు తెలిసికొనుదురు."],
  "Ex 30:1":["And thou shalt make an altar to burn incense upon: of shittim wood shalt thou make it.","నీవు ధూపము వేయు బలిపీఠం కుంకుమ చెట్టు కర్రతో చేయవలెను."],
  "Ex 30:10":["And Aaron shall make an atonement upon the horns of it once in a year with the blood of the sin offering of atonements.","అహరోను సంవత్సరానికి ఒకసారి ప్రాయశ్చిత్త రక్తముతో దాని కొమ్ములపై ప్రాయశ్చిత్తం చేయవలెను."],
  "Ex 30:17":["And the LORD spake unto Moses, saying,","యెహోవా మోషేతో ఇలా అనెను:"],
  "Ex 30:18":["Thou shalt also make a laver of brass, and his foot also of brass, to wash withal.","నీవు ఇత్తడి గంగాళాన్ని కూడ చేయవలెను."],
  "Ex 30:21":["So they shall wash their hands and feet, that they die not.","వారు చేతులు కాళ్లు కడుగుకోవలెను — తప్ప చావకుండా ఉండుటకు."],
  "Ex 30:6":["And thou shalt put it before the vail that is by the ark of the testimony, before the mercy seat that is over the testimony, where I will meet with thee.","ధూపవేదికను సాక్ష్య మందసం ముందు తెర యొక్క ముందు ఉంచవలెను — నేను నీతో కలుగు చోటు."],
  "Ex 30:7":["And Aaron shall burn thereon sweet incense every morning: when he dresseth the lamps, he shall burn incense upon it.","అహరోను ప్రతి ఉదయం దీపాలు సరిచేసినప్పుడు దానిపై సుగంధ ధూపము వేయవలెను."],
  "Ex 36:35":["And he made a vail of blue, and purple, and scarlet, and fine twined linen: with cherubims made he it.","అతడు నీలము, ధూమ్రము, రక్తవర్ణముతో కెరూబులుగా తెర చేసెను."],
  "Ex 37:25":["And he made the incense altar of shittim wood.","అతడు ధూపవేదికను కుంకుమ చెట్టు కర్రతో చేసెను."],
  "Ex 40:34":["Then a cloud covered the tent of the congregation, and the glory of the LORD filled the tabernacle.","మేఘము సమావేశపు గుడారమును కప్పినది, యెహోవా మహిమ గుడారము నిండెను."],
  "Ezek 10:1":["Then I looked, and, behold, in the firmament that was above the head of the cherubims there appeared over them as it were a sapphire stone.","కెరూబుల తలల మీద సింహాసనం రూపం కనిపించెను."],
  "Ezek 1:26":["And above the firmament that was over their heads was the likeness of a throne, as the appearance of a sapphire stone.","వారి తలల మీద ఆకాశంపై సింహాసనం రూపం కనిపించెను."],
  "Ezek 28:13":["Thou hast been in Eden the garden of God; every precious stone was thy covering.","నీవు దేవుని ఉద్యానవనమైన ఏదేను ఉండితివి; ప్రతి విలువైన రత్నం నీ కప్పు."],
  "Ezek 28:14":["Thou art the anointed cherub that covereth; and I have set thee so.","నీవు అభిషిక్త కెరూబువు; నేను నిన్ను అలా ఉంచితిని."],
  "Gen 2:10":["And a river went out of Eden to water the garden.","ఏదేను నుండి ఒక నది తోటను సేద్యం చేయుటకు ప్రవహించెను."],
  "Gen 2:15":["And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.","యెహోవా దేవుడు మనుష్యుని తీసుకుని ఏదేను తోటలో సేద్యం చేయుటకు, కాపాడుటకు ఉంచెను."],
  "Gen 2:8":["And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.","యెహోవా దేవుడు ఏదేనులో తూర్పు వైపున ఒక తోటను పెంచి, తాను సృష్టించిన మనుష్యుని అందు ఉంచెను."],
  "Gen 2:9":["And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden.","యెహోవా దేవుడు చూడటానికి అందమైన, తినటానికి మంచి ప్రతి చెట్టును పెంపొందించెను; తోట మధ్యలో జీవ వృక్షం కూడా."],
  "Gen 3:23":["Therefore the LORD God sent him forth from the garden of Eden, to till the ground from whence he was taken.","అందువలన యెహోవా దేవుడు అతనిని ఏదేను తోట నుండి పంపివేసెను."],
  "Gen 3:24":["So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.","మనుష్యుని తరిమివేసెను; తోటకు తూర్పున కెరూబులను, ప్రతి దిశ తిరిగే అగ్ని ఖడ్గాన్ని ఉంచెను — జీవ వృక్ష మార్గాన్ని కాపాడుటకు."],
  "Gen 3:8":["And they heard the voice of the LORD God walking in the garden in the cool of the day.","దినం చల్లని వేళలో తోటలో నడుస్తున్న యెహోవా దేవుని స్వరం విన్నారు."],
  "Heb 10:1":["For the law having a shadow of good things to come.","ధర్మశాసనం వచ్చే మంచి విషయాల నీడ మాత్రమే కలిగి యుండెను."],
  "Heb 10:10":["By the which will we are sanctified through the offering of the body of Jesus Christ once for all.","ఆ చిత్తం మూలంగా యేసు క్రీస్తు శరీర అర్పణ ద్వారా మనము ఒకసారి మాత్రమే పవిత్రులగుదుము."],
  "Heb 10:14":["For by one offering he hath perfected for ever them that are sanctified.","ఒక్క అర్పణ ద్వారా పవిత్రులగు వారిని నిత్యము సంపూర్ణులను చేసెను."],
  "Heb 10:19":["Having therefore, brethren, boldness to enter into the holiest by the blood of Jesus.","కాబట్టి సహోదరులారా, యేసు రక్తం ద్వారా అతి పరిశుద్ధ స్థలంలోకి ప్రవేశించు ధైర్యం మనకున్నది."],
  "Heb 10:20":["By a new and living way, which he hath consecrated for us, through the veil, that is to say, his flesh.","తెర — అనగా తన మాంసం — ద్వారా మన కొరకు ప్రతిష్టించిన కొత్త, జీవమైన మార్గం ద్వారా."],
  "Heb 4:14":["Seeing then that we have a great high priest … Jesus the Son of God.","మనకు గొప్ప ప్రధాన యాజకుడు — దేవుని కుమారుడు యేసు — ఉన్నాడు."],
  "Heb 4:16":["Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.","కావున కృపా సింహాసనం దగ్గరకు ధైర్యంగా వచ్చెదవులెదము."],
  "Heb 6:19":["Which hope we have as an anchor of the soul, both sure and stedfast, and which entereth into that within the veil.","ఈ ఆశ మన ప్రాణానికి నిశ్చయమైన లంగరు — తెర లోపలికి ప్రవేశించును."],
  "Heb 6:20":["Whither the forerunner is for us entered, even Jesus, made an high priest for ever after the order of Melchisedec.","ముందుగా ప్రవేశించినవాడు యేసు — మెల్చీసెడెక్ క్రమంలో నిత్య ప్రధాన యాజకుడు."],
  "Heb 7:24":["But this man, because he continueth ever, hath an unchangeable priesthood.","ఈయన నిరంతరం ఉండుట వలన మారని యాజకత్వం కలిగి యుండును."],
  "Heb 7:25":["Wherefore he is able to save them to the uttermost that come unto God by him, seeing he ever liveth to make intercession for them.","ఆయన వారి కొరకు ఎప్పుడూ ప్రార్థించుట వలన దేవుని దగ్గరకు వచ్చు వారిని పూర్తిగా రక్షింపగలడు."],
  "Heb 7:26":["For such an high priest became us, who is holy, harmless, undefiled, separate from sinners.","అటువంటి ప్రధాన యాజకుడు మనకు తగియుండును — పరిశుద్ధుడు, నిర్దోషి, పాపులతో వేరుపరచబడినవాడు."],
  "Heb 7:27":["Who needeth not daily … to offer up sacrifices … for this he did once, when he offered up himself.","దినం దినం బలులు అర్పించవలసిన పని లేదు — తనను తాను ఒకసారి అర్పించెను."],
  "Heb 7:28":["For the law maketh men high priests which have infirmity; but the word of the oath … maketh the Son who is consecrated for evermore.","ధర్మశాసనం బలహీనత గల మనుష్యులను యాజకులుగా చేయును; ప్రతిజ్ఞ మాట నిత్యం పరిపూర్ణుడైన కుమారుని చేయును."],
  "Heb 8:1":["Now of the things which we have spoken this is the sum: We have such an high priest, who is set on the right hand of the throne of the Majesty in the heavens.","ఇప్పుడు మనము చెప్పుకున్న విషయాలకు ముఖ్యాంశం ఇదే — పరలోకాలలో మహిమాన్వితుని సింహాసనం కుడిపక్క కూర్చున్న మహా యాజకుడు మనకున్నాడు."],
  "Heb 8:2":["A minister of the sanctuary, and of the true tabernacle, which the Lord pitched, and not man.","పరిశుద్ధ స్థలానికి, యెహోవా పట్టిన నిజమైన గుడారానికి సేవకుడు."],
  "Heb 8:5":["Who serve unto the example and shadow of heavenly things.","పరలోక విషయాల మాదిరికి, నీడకు సేవ చేయుచున్నారు."],
  "Heb 9:1":["Then verily the first covenant had also ordinances of divine service, and a worldly sanctuary.","మొదటి నిబంధనలో ఆరాధనా విధులు, భూమ్మీది పరిశుద్ధ స్థలం ఉండెను."],
  "Heb 9:11":["But Christ being come an high priest of good things to come, by a greater and more perfect tabernacle, not made with hands.","క్రీస్తు వచ్చినప్పుడు చేతులతో చేయని గొప్ప, సంపూర్ణ గుడారం ద్వారా మేలైన వాటి ప్రధాన యాజకుడయ్యెను."],
  "Heb 9:12":["Neither by the blood of goats and calves, but by his own blood he entered in once into the holy place, having obtained eternal redemption for us.","మేకలు ఎద్దుల రక్తంతో కాదు, తన స్వంత రక్తంతో అతి పరిశుద్ధ స్థలంలోకి ఒకసారి ప్రవేశించి మనకు నిత్య విమోచన పొందెను."],
  "Heb 9:14":["How much more shall the blood of Christ … purge your conscience from dead works to serve the living God?","క్రీస్తు రక్తం మరింత ఎంత మేలు — మీ మనసాక్షిని చనిపోయిన క్రియల నుండి శుద్ధి చేయును."],
  "Heb 9:2":["For there was a tabernacle made; the first, wherein was the candlestick, and the table, and the shewbread.","మొదటి గుడారం నిర్మించబడింది — దీపస్తంభం, బల్లు, సన్నిధి రొట్టెలు ఉన్నాయి."],
  "Heb 9:22":["And without shedding of blood is no remission.","రక్తపు చిందట మాఫీ లేదు."],
  "Heb 9:23":["It was therefore necessary that the patterns of things in the heavens should be purified with these.","పరలోక విషయాల మాదిరిలు ఇవి పరిశుద్ధపరచబడవలసి ఉండెను."],
  "Heb 9:24":["For Christ is not entered into the holy places made with hands … but into heaven itself, now to appear in the presence of God for us.","క్రీస్తు చేతులతో చేసిన పవిత్ర స్థలాలలోకి కాదు — పరలోకంలోకి ప్రవేశించి దేవుని సన్నిధిలో మన కొరకు ప్రత్యక్షమగుచున్నాడు."],
  "Heb 9:25":["Nor yet that he should offer himself often, as the high priest entereth into the holy place every year with blood of others.","అతడు ప్రతి సంవత్సరం ఇతరుల రక్తంతో పవిత్ర స్థలంలోకి ప్రవేశించినట్టు తనను తాను పదే పదే అర్పించుకోవలసిన పని లేదు."],
  "Heb 9:26":["For then must he often have suffered since the foundation of the world: but now once in the end of the world hath he appeared to put away sin by the sacrifice of himself.","లేకపోతే లోకం పునాది నుండి అతడు పదే పదే బాధపడి ఉండవలసి వచ్చును — ఇప్పుడు యుగాంతంలో ఒకసారి ప్రత్యక్షమై తన బలితో పాపం తొలగించెను."],
  "Heb 9:28":["So Christ was once offered to bear the sins of many.","అట్లే క్రీస్తు అనేకుల పాపాలు మోయుటకు ఒకసారి అర్పించబడెను."],
  "Heb 9:3":["And after the second veil, the tabernacle which is called the Holiest of all.","రెండవ తెర తర్వాత — అతి పరిశుద్ధ గుడారం."],
  "Heb 9:4":["Which had the golden censer, and the ark of the covenant overlaid round about with gold, wherein was the golden pot that had manna, and Aaron's rod that budded.","బంగారు ధూపపు పాత్ర, బంగారు పూత నిబంధన మందసం — మన్నా ఉన్న బంగారు కుండ, పుష్పించిన అహరోను కర్ర."],
  "Heb 9:5":["And over it the cherubims of glory shadowing the mercyseat.","దాని మీద మహిమ కెరూబులు కరుణాపీఠాన్ని రెక్కలతో కప్పుచుండిరి."],
  "Heb 9:7":["But into the second went the high priest alone once every year, not without blood.","రెండవ గదిలోకి ప్రధాన యాజకుడు సంవత్సరానికి ఒకసారి రక్తంతో ఒంటరిగా ప్రవేశించెను."],
  "Heb 9:8":["The Holy Ghost this signifying, that the way into the holiest of all was not yet made manifest.","పరిశుద్ధాత్మ ఇది సూచించుచున్నాడు — అతి పరిశుద్ధ స్థలానికి మార్గం ఇంకా ప్రకటించబడలేదు."],
  "Isa 53:5":["But he was wounded for our transgressions, he was bruised for our iniquities.","అయితే ఆయన మన అత్యాచారాల కొరకు గాయపరచబడెను, మన అధర్మాల కొరకు నలిగిపోయెను."],
  "Isa 6:2":["Above it stood the seraphims: each one had six wings.","దాని మీద సేరాఫులు నిలబడి యుండిరి — ఒక్కొక్కడు ఆరు రెక్కలు కలిగి యుండిరి."],
  "Isa 6:3":["And one cried unto another, and said, Holy, holy, holy, is the LORD of hosts: the whole earth is full of his glory.","ఒకడు ఇంకొకడితో — పరిశుద్ధుడు, పరిశుద్ధుడు, పరిశుద్ధుడు సైన్యాల యెహోవా — అని పిలువుకొనిరి."],
  "Jn 10:9":["I am the door: by me if any man enter in, he shall be saved.","నేను తలుపును; నా ద్వారా లోపలికి ప్రవేశించు వాడు రక్షింపబడును."],
  "Jn 13:10":["Jesus saith … he that is washed needeth not save to wash his feet.","యేసు — స్నానము చేయబడినవాడు కాళ్లు కడుగుకొనుట తప్ప మరియేమీ అవసరం లేదు."],
  "Jn 13:8":["Peter saith … If I wash thee not, thou hast no part with me.","పేతురు — నేను నిన్ను కడిగితే నాతో నీకు భాగం లేదు — అని పేతురు అనగా."],
  "Jn 14:6":["Jesus saith … I am the way, the truth, and the life: no man cometh unto the Father, but by me.","యేసు — నేను మార్గము, సత్యము, జీవము; ఎవడును నా ద్వారా తప్ప తండ్రి దగ్గరకు రాడు — అనెను."],
  "Jn 19:30":["When Jesus therefore had received the vinegar, he said, It is finished: and he bowed his head.","యేసు — సంపూర్ణమైనది — అని తల వంచెను."],
  "Jn 1:1":["In the beginning was the Word, and the Word was with God, and the Word was God.","ఆదియందు వాక్యము ఉండెను, వాక్యము దేవుని దగ్గర ఉండెను, వాక్యము దేవుడే."],
  "Jn 1:14":["And the Word was made flesh, and dwelt among us, (and we beheld his glory…)","వాక్యము మాంసమాయెను, మన మధ్య నివసించెను."],
  "Jn 1:29":["The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world.","మరునాడు యోహాను యేసును చూచి — ఇదిగో లోక పాపాలను తొలగించు దేవుని గొర్రెపిల్ల — అనెను."],
  "Jn 1:3":["All things were made by him; and without him was not any thing made that was made.","సమస్తము ఆయనతో కలిగినది."],
  "Jn 1:51":["And he saith unto him, Verily, verily, I say unto you, Hereafter ye shall see heaven open, and the angels of God ascending and descending upon the Son of man.","నిజముగా నిజముగా మీరు ఆకాశం తెరుచుకొని దేవుని దూతలు మనుష్య కుమారునిపై అవరోహణ ప్రయాణము చేయుట చూచెదరు."],
  "Jn 20:25":["Except I shall see in his hands the print of the nails … I will not believe.","ఆయన చేతులలో వేలు ముద్ర చూడక నేను నమ్మను."],
  "Jn 2:19":["Jesus answered … Destroy this temple, and in three days I will raise it up.","యేసు — ఈ మందిరాన్ని కూల్చుడి, మూడు దినాలలో నేను లేపుదును — అనెను."],
  "Jn 2:21":["But he spake of the temple of his body.","అయితే తన శరీర మందిరం గురించి చెప్పెను."],
  "Jn 6:35":["And Jesus said unto them, I am the bread of life: he that cometh to me shall never hunger.","యేసు — నేను జీవమైన రొట్టెను; నా దగ్గరకు వచ్చువాడు ఆకలి గొనడు — అనెను."],
  "Jn 8:12":["Then spake Jesus … I am the light of the world: he that followeth me shall not walk in darkness.","యేసు — నేను లోక వెలుగును; నన్ను అనుసరించువాడు చీకటిలో నడకలేడు — అనెను."],
  "Lev 16:1":["The LORD spake unto Moses after the death of the two sons of Aaron.","అహరోను కుమారులిద్దరు మరణించిన తర్వాత యెహోవా మోషేతో అనెను."],
  "Lev 16:14":["And he shall take of the blood of the bullock, and sprinkle it with his finger upon the mercy seat eastward.","అతడు ఎద్దు రక్తము తీసుకుని వేలితో కరుణాపీఠంపై తూర్పు వైపు చల్లవలెను."],
  "Lev 16:2":["Speak unto Aaron thy brother, that he come not at all times into the holy place within the vail before the mercy seat, which is upon the ark; that he die not.","అహరోను ని అన్ని సమయాలలో తెర లోపలికి రాకుండా చెప్పు — తప్ప చావకుండా ఉండుటకు."],
  "Lev 16:29":["And this shall be a statute for ever unto you: that in the seventh month, on the tenth day of the month, ye shall afflict your souls.","ఏడవ నెల పదినేల్లలో మీరు మీ ప్రాణాలను బాధపెట్టుకోవలెను — ఇది మీకు శాశ్వత శాసనం."],
  "Lev 24:2":["Command the children of Israel, that they bring unto thee pure oil olive beaten for the light.","ఇశ్రాయేలు కుమారులను దీపం కొరకు స్వచ్ఛమైన ఆలివ్ నూనె తెమ్మని ఆజ్ఞాపించు."],
  "Lev 24:5":["And thou shalt take fine flour, and bake twelve cakes thereof.","నీవు మెత్తని పిండితో పన్నెండు రొట్టెలు కాల్చవలెను."],
  "Lev 24:6":["And thou shalt set them in two rows, six on a row, upon the pure table before the LORD.","వాటిని రెండు వరుసలలో ఒక వరుసకు ఆరు చొప్పను యెహోవా ముందు స్వచ్ఛమైన బల్లపై పెట్టవలెను."],
  "Lev 24:8":["Every sabbath he shall set it in order before the LORD continually.","ప్రతి వారాంతం దానిని యెహోవా ముందు ఎప్పుడూ సరిచేయవలెను."],
  "Lev 26:11":["And I will set my tabernacle among you: and my soul shall not abhor you.","నేను నా గుడారాన్ని మీ మధ్య ఉంచుదును."],
  "Lev 26:12":["And I will walk among you, and will be your God, and ye shall be my people.","నేను మీ మధ్య నడుస్తాను, నేను మీ దేవుడనగుదును, మీరు నా జనమనిగురు."],
  "Lk 23:45":["And the sun was darkened, and the veil of the temple was rent in the midst.","సూర్యుడు చీకటిపడెను, మందిరపు తెర మధ్యలో చిరిగినది."],
  "Mk 15:38":["And the veil of the temple was rent in twain from the top to the bottom.","మందిరపు తెర పైనుండి క్రిందివరకు రెండుగా చిరిగినది."],
  "Mt 12:6":["But I say unto you, That in this place is one greater than the temple.","నేను మీతో చెప్పుచున్నాను — ఇక్కడ మందిరం కంటే గొప్పవాడు ఉన్నాడు."],
  "Mt 27:50":["Jesus, when he had cried again with a loud voice, yielded up the ghost.","యేసు మరల పెద్ద స్వరంతో పిలిచి తన ఆత్మను అప్పగించెను."],
  "Mt 27:51":["And, behold, the veil of the temple was rent in twain from the top to the bottom.","ఇదిగో, మందిరపు తెర పైనుండి క్రిందివరకు రెండుగా చిరిగినది."],
  "Mt 27:52":["And the graves were opened; and many bodies of the saints which slept arose.","సమాధులు తెరుచుకొనిరి; నిద్రించిన పరిశుద్ధుల శరీరాలు లేచిరి."],
  "Mt 4:4":["Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God.","మనుష్యుడు రొట్టెతోనే కాదు, దేవుని నోటి నుండి వచ్చే ప్రతి మాటతో జీవించును."],
  "Num 17:8":["And it came to pass, that on the morrow Moses went into the tabernacle of witness; and, behold, the rod of Aaron … was budded.","మరునాటికి మోషే సాక్షాత్కార గుడారంలోకి వెళ్ళితే ఇదిగో అహరోను కర్ర పుష్పించెను."],
  "Num 9:15":["And on the day that the tabernacle was reared up the cloud covered the tabernacle.","గుడారం నిలబెట్టిన దినం మేఘము గుడారాన్ని కప్పినది."],
  "Ps 103:12":["As far as the east is from the west, so far hath he removed our transgressions from us.","తూర్పు పడమరి నుండి ఎంత దూరంగా ఉందో అంత దూరం ఆయన మన అత్యాచారాలను మననుండి తొలగించెను."],
  "Ps 141:2":["Let my prayer be set forth before thee as incense; and the lifting up of my hands as the evening sacrifice.","నా ప్రార్థన నీ ముందు ధూపమువలెను; నా చేతులు పైకి ఎత్తుట సాయంత్రం బలివలెను."],
  "Rev 11:19":["And the temple of God was opened in heaven, and there was seen in his temple the ark of his testament.","దేవుని మందిరం ఆకాశంలో తెరుచుకొనగా ఆయన మందిరంలో ఆయన నిబంధన మందసం కనబడెను."],
  "Rev 1:12":["And I turned to see the voice … and being turned, I saw seven golden candlesticks.","నేను తిరిగి చూచినప్పుడు ఏడు బంగారు దీపస్తంభాలను చూచితిని."],
  "Rev 1:13":["And in the midst of the seven candlesticks one like unto the Son of man.","ఏడు దీపస్తంభాల మధ్య మనుష్య కుమారుని మాదిరి ఒకడు."],
  "Rev 1:20":["The mystery of the seven stars … The seven candlesticks which thou sawest are the seven churches.","ఏడు దీపస్తంభాలు ఏడు సంఘాలు."],
  "Rev 21:1":["And I saw a new heaven and a new earth: for the first heaven and the first earth were passed away.","నేను కొత్త ఆకాశం, కొత్త భూమి చూచితిని."],
  "Rev 21:2":["And I John saw the holy city, new Jerusalem, coming down from God out of heaven.","నేను యోహాను పరిశుద్ధ పట్టణం, కొత్త యెరూషలేం ఆకాశం నుండి దిగి వచ్చుట చూచితిని."],
  "Rev 21:22":["And I saw no temple therein: for the Lord God Almighty and the Lamb are the temple of it.","అందు మందిరం చూడలేదు — యెహోవా దేవుడు, గొర్రెపిల్లే దాని మందిరం."],
  "Rev 21:3":["And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them.","ఇదిగో దేవుని గుడారం మనుష్యులతో ఉండును; ఆయన వారి మధ్య నివసించును."],
  "Rev 22:1":["And he shewed me a pure river of water of life, clear as crystal, proceeding out of the throne of God and of the Lamb.","జీవజల నది స్ఫటికం మాదిరి స్వచ్ఛమైనది — దేవుని సింహాసనం నుండి వచ్చుచున్నది."],
  "Rev 22:2":["In the midst of the street of it, and on either side of the river, was there the tree of life, which bare twelve manner of fruits.","నదికి ఇరుపక్కల జీవ వృక్షం — పన్నెండు రకాల ఫలాలు కాసెను."],
  "Rev 22:3":["And there shall be no more curse: but the throne of God and of the Lamb shall be in it; and his servants shall serve him.","ఇక శాపం ఉండదు; దేవుని, గొర్రెపిల్ల సింహాసనం అందు ఉండును."],
  "Rev 4:1":["After this I looked, and, behold, a door was opened in heaven.","తరువాత నేను చూచినప్పుడు ఇదిగో ఆకాశంలో ఒక తలుపు తెరుచుకొని యుండెను."],
  "Rev 4:2":["And immediately I was in the spirit: and, behold, a throne was set in heaven, and one sat on the throne.","తక్షణమే నేను ఆత్మలో ఉంటే ఇదిగో ఆకాశంలో ఒక సింహాసనం పెట్టబడింది."],
  "Rev 4:5":["And out of the throne proceeded lightnings and thunderings and voices: and there were seven lamps of fire burning before the throne.","సింహాసనం ముందు ఏడు అగ్ని దీపాలు వెలుగుచున్నవి."],
  "Rev 4:6":["And before the throne there was a sea of glass like unto crystal: and in the midst of the throne, and round about the throne, were four beasts full of eyes before and behind.","సింహాసనం ముందు స్ఫటికం మాదిరి గాజు సముద్రం; మధ్యలో చుట్టూ నాలుగు జీవిలు ముందు వెనుక కళ్లతో నిండి యున్నవి."],
  "Rev 4:7":["And the first beast was like a lion, and the second beast like a calf, and the third beast had a face as a man, and the fourth beast was like a flying eagle.","మొదటిది సింహం మాదిరి, రెండవది ఆవు మాదిరి, మూడవది మనుష్యుని ముఖం మాదిరి, నాలుగోది ఎగిరే గ్రద్ద మాదిరి."],
  "Rev 4:8":["And the four beasts had each of them six wings about him; and they were full of eyes within.","నాలుగు జీవులకు ప్రతి దానికి ఆరు రెక్కలు కలిగి యుండిరి."],
  "Rev 5:6":["And I beheld, and, lo, in the midst of the throne and of the four beasts … stood a Lamb as it had been slain.","సింహాసనం మధ్యలో వధించబడినట్టు ఉన్న ఒక గొర్రెపిల్ల నిలబడి యుండెను."],
  "Rev 5:8":["And when he had taken the book, the four beasts and four and twenty elders fell down before the Lamb … and golden vials full of odours, which are the prayers of saints.","గొర్రెపిల్ల ముందు పడిపోయిరి — సంతులు పరిశుద్ధుల ప్రార్థనలతో నిండిన బంగారు పాత్రలు."],
  "Rev 8:3":["And another angel came and stood at the altar, having a golden censer; and there was given unto him much incense, that he should offer it with the prayers of all saints upon the golden altar which was before the throne.","మరొక దూత బంగారు ధూపపు పాత్రతో వేదిక దగ్గర నిలబడెను — సంఘాల ప్రార్థనలతో బంగారు వేదికపై అర్పించుటకు."],
  "Rev 8:4":["And the smoke of the incense, which came with the prayers of the saints, ascended up before God out of the angel's hand.","ప్రార్థనలతో వచ్చిన ధూపపు పొగ దేవుని ముందు పైకి ఎగిరెను."],
  "Rom 12:1":["I beseech you … that ye present your bodies a living sacrifice.","మీ శరీరాలను జీవమైన బలిగా అర్పించుడి విధిగా కోరుచున్నాను."],
  "Rom 3:25":["Whom God hath set forth to be a propitiation through faith in his blood.","దేవుడు ఆయనను ఆయన రక్తముపై విశ్వాసం ద్వారా ప్రాయశ్చిత్త పీఠంగా ఉంచెను."],
  "Rom 8:34":["Who is he that condemneth? It is Christ that died … who also maketh intercession for us.","ఎవడు ఖండించును? మరణించిన క్రీస్తే — మనకొరకు ప్రార్థించువాడు."],
  "Tit 3:5":["Not by works of righteousness which we have done, but according to his mercy he saved us, by the washing of regeneration, and renewing of the Holy Ghost.","మనం చేసిన నీతి క్రియలతో కాదు — తన కరుణతో పునరుత్పత్తి స్నానం, పరిశుద్ధాత్మ నూతనీకరణ ద్వారా మనల్ని రక్షించెను."]
};
(function(){
  try {
    if (window.ENH && ENH.VERSES) Object.assign(ENH.VERSES, STUDY_VERSES);
    else if (typeof VERSES !== "undefined") Object.assign(VERSES, STUDY_VERSES);
  } catch(e){}
})();

/* ------------------------------------------------------------
   2. SMALL HTML HELPERS (match the site's look)
   ------------------------------------------------------------ */
const IMG = (name, cap, ar) =>
  `<figure class="st-fig" style="margin:18px 0 6px">
     <img loading="lazy" src="images/studies/${name}.jpg" alt="${esc(cap)}" style="width:100%;border-radius:10px;display:block;aspect-ratio:${ar||"16/9"};object-fit:cover">
     <figcaption style="font-size:13px;color:var(--muted,#b9cbf0);margin-top:6px;font-style:italic">${esc(cap)}</figcaption>
   </figure>`;

const REFS = (...rs) =>
  `<div class="refs-list" style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">${rs.map(r=>`<span class="ref">${esc(r)}</span>`).join("")}</div>`;

const GALLERY = (names) => {
  if (!names || !names.length) return "";
  const cells = names.map(n=>`<figure style="margin:0;min-width:0">
      <img loading="lazy" src="images/studies/${n}.jpg" alt="Tabernacle study image" style="width:100%;height:100%;aspect-ratio:5/4;object-fit:cover;border-radius:10px;display:block">
    </figure>`).join("");
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:16px 0 4px">${cells}</div>`;
};

const TABLE = (heads, rows) =>
  `<div style="overflow-x:auto;margin:14px 0"><table style="width:100%;border-collapse:collapse;font-size:15px;min-width:460px">
     <thead><tr>${heads.map(h=>`<th style="text-align:left;padding:10px 12px;border-bottom:2px solid var(--gold,#e3bd5a);color:var(--gold,#e3bd5a);font-family:var(--display);font-size:13px;letter-spacing:.06em;text-transform:uppercase">${esc(h)}</th>`).join("")}</tr></thead>
     <tbody>${rows.map(r=>`<tr>${r.map(c=>`<td style="padding:10px 12px;border-bottom:1px solid var(--line,rgba(143,180,255,.18))">${c}</td>`).join("")}</tr>`).join("")}</tbody>
   </table></div>`;

const SEC = (num, title, sub, body) =>
  `<details class="acc" open><summary><span class="mono">${num}</span><b>${title}</b><em>${sub||""}</em></summary>
     <div class="body">${body}</div></details>`;

const P  = t => `<p style="margin:10px 0">${t}</p>`;
const UL = items => `<ul style="margin:10px 0;padding-left:22px">${items.map(i=>`<li style="margin:5px 0">${i}</li>`).join("")}</ul>`;
const OL = items => `<ol style="margin:10px 0;padding-left:22px">${items.map(i=>`<li style="margin:5px 0">${i}</li>`).join("")}</ol>`;
const NOTE = (t) =>
  `<div style="border:1px solid rgba(227,189,90,.4);border-left:3px solid var(--gold,#e3bd5a);background:rgba(227,189,90,.07);border-radius:10px;padding:12px 16px;margin:14px 0;font-size:15px">${t}</div>`;

const TOPICLINK = (n, label) =>
  `<button class="chip gold" data-go="topic-${n}" style="margin:4px 6px 4px 0">${esc(label)} ${n} →</button>`;

/* ------------------------------------------------------------
   3. STUDY VIEWS
   ------------------------------------------------------------ */
function headerBlock(eyebrow, title, sub){
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:22px 0 26px">
    <div><div class="eyebrow">${eyebrow}</div>
    <h1 style="font-family:var(--display);font-size:34px;margin:4px 0;color:var(--gold,#e3bd5a)">${title}</h1>
    <div class="te" style="margin-top:4px;color:var(--muted,#b9cbf0)">${sub}</div></div>
    <button class="chip" data-enh-back="1">← ${te()?"వెనుకకు":"Back"}</button></div>
  <div class="threads" style="margin-bottom:18px"></div>`;
}

function studyHeavenly(){
  const T = te();
  return `<div class="wrap">
  ${headerBlock(T?"పరలోక మాదిరి":"Heavenly Pattern",
    T?"గుడారపు పరలోక మాదిరి":"The Heavenly Pattern of the Tabernacle",
    T?"భూమిపై గుడారం — పరలోక విషయాల నీడ":"A Detailed Biblical and Theological Study · Exodus 25 → Hebrews 8–9 → Revelation 21")}
  ${GALLERY(["heavenly-gallery-1","heavenly-gallery-2","heavenly-gallery-3","heavenly-gallery-4","heavenly-gallery-5","heavenly-gallery-6"])}
  ${SEC("01", T?"పరిచయం — పరలోక విషయాల మాదిరి":"Introduction: A Pattern of Heavenly Things","Ex 25:8–9, 40",
    P(T?"గుడారం పాత నిబంధనలో అత్యంత అద్భుతమైన వెల్లడనాలలో ఒకటి. అది కేవలం ఇశ్రాయేలు అరణ్య ప్రయాణంలో నిర్మించిన గుడారం మాత్రమే కాదు — దేవుడు తన పవిత్రతను, తన సన్నిధిని, విమోచన ప్రణాళికను, తన జనం మధ్య నివసించాలనే కోరికను వెల్లడించిన దివ్య పవిత్ర స్థలం."
          :"The Tabernacle is one of the most remarkable revelations in the Old Testament. It was not merely a tent built by the Israelites in the wilderness — it was a divinely designed sanctuary through which God revealed His holiness, His presence, His plan of redemption, and His desire to dwell among His people.")
    + P(T?"మోషేకు గుడారాన్ని నిర్మించమని ఆజ్ఞాపించినప్పుడు, తన స్వంత ఊహకు అనుగుణంగా రూపొందించుకోవడానికి అనుమతించలేదు. దేవుడు నిర్దిష్ట మాదిరి, కొలతలు, పదార్థాలు, నిర్మాణం, ఆజ్ఞలు ఇచ్చాడు."
          :"When God instructed Moses to build the Tabernacle, He did not allow Moses to design it according to his own imagination. God gave Moses a specific pattern, measurements, materials, structure, and instructions.")
    + NOTE(T?"<b>కేంద్ర విధానం:</b> భూమిపై గుడారం దేవుడు చూపిన మాదిరి ప్రకారం నిర్మించబడింది; అది పరలోక విషయాల <i>నకలు</i> మరియు <i>నీడ</i>."
           :"<b>The central biblical principle:</b> The earthly Tabernacle was constructed according to the pattern shown by God, and it served as a <i>copy</i> and <i>shadow</i> of heavenly things.")
    + REFS("Ex 25:8","Ex 25:9","Ex 25:40","Heb 8:5","Heb 9:11","Heb 9:24")
    + P(T?"ఈ వచనాలు మూడు సత్యాలను వెల్లడిస్తాయి:"
          :"These verses reveal three important truths:")
    + OL([
        T?"దేవుడు తన జనం మధ్య నివసించాలని కోరుకున్నాడు.":"God desired to dwell among His people.",
        T?"పవిత్ర స్థల రూపకల్పనను దేవే వెల్లడించాడు.":"God Himself revealed the design of the sanctuary.",
        T?"గుడార నిర్మాణం దివ్య మాదిరిని అనుసరించింది.":"The construction of the Tabernacle followed a divine pattern."])
    + TOPICLINK(4, T?"అంశం":"Study topic") + TOPICLINK(72, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-side-by-side", T?"అరణ్య గుడారం, పరలోక పరిశుద్ధ స్థలం — పోలిక":"Wilderness tabernacle and the heavenly sanctuary — side by side")}
  ${SEC("02", T?"దేవుడు పరలోక మాదిరి ఎందుకు చూపించాడు?":"Why Did God Show Moses a Heavenly Pattern?","4 purposes",
    OL([
      T?"<b>మానవుల మధ్య దేవుని నివాసాన్ని వెల్లడించడం</b> — దేవుడు మత భవనం ఏర్పాటు చేయడం కోసం కాదు, తన జనం మధ్య నివసించడం కోసం."
      :"<b>To reveal God's dwelling among humanity</b> — God's purpose was not simply a religious building; He wanted to dwell among His people.",
      T?"<b>దేవుని పవిత్రతను వెల్లడించడం</b> — బయటి ఆవరణ, పరిశుద్ధ స్థలం, అతి పరిశుద్ధ స్థలం — ఆయన పవిత్రుడని, ఆయన అందించిన మార్గం ద్వారానే చేరుకోవాలని చూపిస్తుంది."
      :"<b>To reveal God's holiness</b> — the three divisions demonstrate that God is holy and approaching Him requires the way He has provided.",
      T?"<b>విమోచన ప్రణాళికను వెల్లడించడం</b> — బలి వ్యవస్థ, యాజకత్వం, బలిపీఠం, రక్తం, కరుణాపీఠం — యేసు క్రీస్తు బలిని అర్థం చేసుకోవడానికి సిద్ధపరిచాయి."
      :"<b>To reveal God's plan of redemption</b> — the sacrificial system, priesthood, altar, blood and mercy seat prepared the way for understanding the sacrifice and priestly ministry of Jesus Christ.",
      T?"<b>భూమిపై గుంతుల ద్వారా పరలోక సత్యాలను వెల్లడించడం</b> — బలిపీఠం బలి ప్రాముఖ్యతను, గంగాళం శుద్ధిని, దీపస్తంభం వెలుగును, బల్లు సన్నిధి రొట్టెలను, ధూపవేదిక ఆరాధనను, కరుణాపీఠం దేవుని సన్నిధిని చూపించాయి."
      :"<b>To reveal heavenly realities through earthly symbols</b> — the altar showed sacrifice; the laver, ceremonial washing; the lampstand, light; the table, the bread of the Presence; the incense altar, worship; the mercy seat, God's presence and atonement."])
    + REFS("Ex 29:45","Ex 29:46","Lev 26:11","Lev 26:12","Rev 21:3")
  )}
  ${SEC("03", T?"భూమిపై గుడారం, పరలోక పరిశుద్ధ స్థలం":"The Earthly Tabernacle and the Heavenly Sanctuary","Heb 8–9",
    P(T?"హెబ్రీయుల పుస్తకం భూమిపై గుడారానికి, పరలోక పరిశుద్ధ స్థలానికి మధ్య సంబంధాన్ని స్పష్టంగా వివరిస్తుంది."
          :"The Book of Hebrews gives us the clearest explanation of the relationship between the earthly Tabernacle and the heavenly sanctuary.")
    + TABLE(T?["భూమిపై గుడారం","పరలోక వాస్తవికత"]:["Earthly Tabernacle","Heavenly reality"],[
        [T?"మానవుల చేతులతో నిర్మించబడింది":"Built by human hands", T?"దేవుని పరలోక నివాసం":"God's heavenly dwelling"],
        [T?"మోషే మాదిరిని పొందాడు":"Moses received the pattern", T?"మాదిరికి మూలం దేవుడే":"God is the source of the pattern"],
        [T?"భూమిపై ప్రధాన యాజకుడు":"Earthly high priest", T?"మన మహా ప్రధాన యాజకుడు యేసు క్రీస్తు":"Jesus Christ, our great High Priest"],
        [T?"జంతు బలులు":"Animal sacrifices", T?"క్రీస్తు ఒకేసారి అయిన బలి":"The once-for-all sacrifice of Christ"],
        [T?"భూమిపై పరిశుద్ధ స్థలం":"Earthly sanctuary", T?"పరలోకంలో నిజమైన పరిశుద్ధ స్థలం":"The true sanctuary in heaven"],
        [T?"పదే పదే బలులు":"Repeated sacrifices", T?"క్రీస్తు సంపూర్ణ బలి":"Christ's complete sacrifice"],
        [T?"భూమిపై కరుణాపీఠం":"Earthly mercy seat", T?"దేవుని ముందు క్రీస్తు సేవ":"Christ's ministry before God"],
        [T?"తాత్కాలిక యాజక సేవ":"Temporary priestly ministry", T?"క్రీస్తు నిరంతర యాజక సేవ":"Christ's continuing priestly ministry"]])
    + REFS("Heb 8:1","Heb 8:2","Heb 8:5","Heb 9:11","Heb 9:12","Heb 9:24","Heb 10:1")
    + NOTE(T?"భూమిపై గుడారం దేవుని ప్రణాళిక యొక్క తుది గమ్యం కాదు — అది తనకు మించినదానిని సూచించే తాత్కాలిక పవిత్ర స్థలం. కాబట్టి గుడారాన్ని ఎప్పుడూ యేసు క్రీస్తు సేవతో పాటు అధ్యయనం చేయాలి."
           :"The earthly Tabernacle was not the ultimate destination of God's plan — it was a temporary sanctuary that pointed beyond itself. This is why the Tabernacle should always be studied in connection with the ministry of Jesus Christ.")
  )}
  ${IMG("heavenly-floor-plan", T?"గుడార మూడు విభజనలు":"The three divisions of the Tabernacle — floor plan")}
  ${SEC("04", T?"మూడు విభజనలు, వాటి పరలోక అర్థం":"The Three Divisions and Their Heavenly Significance","Ex 26–27",
    P(T?"గుడారానికి మూడు ప్రధాన విభజనలు ఉన్నాయి — ప్రతి ఒక్కటి ఇశ్రాయేలు ఆరాధనలో నిర్దిష్ట పాత్ర కలిగి ఉంది."
          :"The Tabernacle had three principal divisions, and each had a specific function in Israel's worship.")
    + TABLE(T?["విభాగం","లోపలివి","ఎవరు ప్రవేశించగలరు"]:["Division","Contents","Who entered"],[
        [T?"బయటి ఆవరణ (Ex 27:9)":"Outer Court (Ex 27:9)", T?"బలిపీఠం, గంగాళం, తెల్ల తెరలు":"Altar, laver, linen curtains", T?"ఇశ్రాయేలు జనం అందరూ":"All Israelites"],
        [T?"పరిశుద్ధ స్థలం (Ex 26:33)":"Holy Place (Ex 26:33)", T?"దీపస్తంభం, రొట్టెల బల్లు, ధూపవేదిక":"Lampstand, showbread table, incense altar", T?"యాజకులు మాత్రమే":"Priests only"],
        [T?"అతి పరిశుద్ధ స్థలం (Ex 26:33)":"Most Holy Place (Ex 26:33)", T?"నిబంధన మందసం, కరుణాపీఠం, కెరూబులు":"Ark, mercy seat, cherubim", T?"ప్రధాన యాజకుడు — సంవత్సరానికి ఒకసారి":"High priest, once a year"]])
    + REFS("Ex 27:9","Ex 26:33","Heb 9:1","Heb 9:2","Heb 9:3","Heb 9:7","Lev 16:2")
    + P(T?"<b>క్రీస్తుతో సంబంధం:</b> యేసు తలుపు (Jn 10:9); దేవుని గొర్రెపిల్ల (Jn 1:29); బలిపీఠం క్రీస్తు బలితో అధ్యయనం చేయవచ్చు (Heb 9:22; 10:10); గంగాళం శుద్ధి, పవిత్రతతో (Eph 5:26; Titus 3:5)."
          :"<b>Connection to Christ:</b> John 10:9 presents Jesus as the door; John 1:29 identifies Him as the Lamb of God; the altar connects to the sacrifice of Christ (Heb 9:22; 10:10); the laver connects to cleansing and sanctification (Eph 5:26; Titus 3:5).")
    + REFS("Jn 10:9","Jn 1:29","Heb 9:22","Heb 10:10","Eph 5:26","Titus 3:5")
    + TOPICLINK(6, T?"అంశం":"Study topic") + TOPICLINK(11, T?"అంశం":"Study topic") + TOPICLINK(12, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-holy-place-interior", T?"పరిశుద్ధ స్థలం — దీపస్తంభం, రొట్టెల బల్లు, ధూపవేదిక":"The Holy Place — lampstand, showbread table, incense altar")}
  ${SEC("05", T?"పరిశుద్ధ స్థలం — మూడు పరికరాలు":"The Holy Place — Three Furnishings","Ex 25:23–40; 30:1–10",
    UL([
      T?"<b>బంగారు దీపస్తంభం</b> (Ex 25:31–40; Lev 24:1–4) — స్వచ్ఛమైన బంగారం, ఏడు దీపాలు, బాదంపప్పు అలంకరణలు. <i>అధ్యయనం:</i> వెలుగు, దివ్య వెల్లడి, దేవుని సన్నిధి. <b>NT:</b> యేసు లోక వెలుగు (Jn 8:12); ఏడు దీపస్తంభాలు ఏడు సంఘాలు (Rev 1:20)."
      :"<b>Golden Lampstand</b> (Ex 25:31–40; Lev 24:1–4) — pure gold, seven lamps, almond-shaped decorations. <i>Study:</i> light, divine revelation, God's presence. <b>NT:</b> Jesus is the Light of the world (Jn 8:12); the seven lampstands are the seven churches (Rev 1:20).",
      T?"<b>సన్నిధి రొట్టెల బల్లు</b> (Ex 25:23–30; Lev 24:5–9) — కుంకుమ కర్రపై బంగారు పూత, పన్నెండు రొట్టెలు — పన్నెండు గోత్రాలు దేవుని సన్నిధిలో. <i>అధ్యయనం:</i> దేవుని అందింపు, నిబంధన సహవాసం. <b>NT:</b> యేసు జీవమైన రొట్టె (Jn 6:35); మనుష్యుడు దేవుని మాటతో జీవిస్తాడు (Mt 4:4)."
      :"<b>Table of Showbread</b> (Ex 25:23–30; Lev 24:5–9) — acacia wood overlaid with gold, twelve loaves for the twelve tribes. <i>Study:</i> God's provision, covenant fellowship. <b>NT:</b> Jesus is the Bread of Life (Jn 6:35); man lives by every word of God (Mt 4:4).",
      T?"<b>బంగారు ధూపవేదిక</b> (Ex 30:1–10; Ex 37:25) — కుంకుమ కర్రపై బంగారు పూత, తెర ముందు ఉంచబడింది. <i>అధ్యయనం:</i> ఆరాధన, ప్రార్థన. <b>NT:</b> ప్రార్థన ధూపంతో పోల్చబడింది (Ps 141:2; Rev 5:8; Rev 8:3)."
      :"<b>Golden Altar of Incense</b> (Ex 30:1–10; Ex 37:25) — acacia wood overlaid with gold, positioned before the veil. <i>Study:</i> worship and prayer. <b>NT:</b> prayer compared with incense (Ps 141:2; Rev 5:8; Rev 8:3)."])
    + REFS("Ex 25:31","Ex 25:23","Ex 25:30","Ex 30:1","Jn 8:12","Jn 6:35","Ps 141:2","Rev 8:3","Rev 8:4")
    + TOPICLINK(13, T?"అంశం":"Study topic") + TOPICLINK(14, T?"అంశం":"Study topic") + TOPICLINK(15, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-holy-of-holies", T?"అతి పరిశుద్ధ స్థలం — నిబంధన మందసం, కరుణాపీఠం":"The Most Holy Place — the Ark and the Mercy Seat")}
  ${SEC("06", T?"అతి పరిశుద్ధ స్థలం — మందసం, కరుణాపీఠం":"The Most Holy Place — the Ark and the Mercy Seat","Ex 25:10–22",
    P(T?"అతి పరిశుద్ధ స్థలం గుడారంలోని అత్యంత లోపలి భాగం. అందు నిబంధన మందసం, కరుణాపీఠం ఉన్నాయి. మందసంలో సాక్ష్య పలకలు ఉండేవి; Heb 9:4 మన్నా కుండ, పుష్పించిన అహరోను కర్ర గురించి కూడా ప్రస్తావిస్తుంది."
          :"The Most Holy Place was the innermost section of the Tabernacle, containing the Ark of the Covenant and the Mercy Seat. The Ark held the testimony; Hebrews 9:4 also mentions the golden pot of manna and Aaron's rod that budded.")
    + P(T?"కరుణాపీఠం మందసం బంగారు మూత. దేవుడు మోషేతో అన్నాడు: \"అక్కడ నేను నీతో కలుదును; కరుణాపీఠం మీద నుండి నీతో మాటలాడుదును\" (Ex 25:22)."
          :"The Mercy Seat was the golden covering of the Ark. God told Moses: \"There I will meet with thee, and I will commune with thee from above the mercy seat\" (Ex 25:22).")
    + REFS("Ex 25:10","Ex 25:17","Ex 25:18","Ex 25:22","Heb 9:4","Heb 9:5","Rom 3:25","Heb 9:11","Heb 10:19","Heb 10:20")
    + NOTE(T?"<b>ముఖ్య వేదాంత సూత్రం:</b> కరుణాపీఠం ప్రాయశ్చిత్తానికి శక్తివంతమైన చిత్రం — కానీ NT వివరణే మన అర్థాన్ని నడిపించాలి; ప్రతి భౌతిక వివరాన్ని పరలోక వస్తువుతో ఒకటికి ఒకటి పోల్చకూడదు."
           :"<b>Important theological point:</b> The Mercy Seat is a powerful picture of atonement — but the New Testament's explanation of Christ's work should guide our interpretation, rather than treating every physical detail as a direct one-to-one representation of a heavenly object.")
  )}
  ${IMG("heavenly-veil", T?"తెర — పరిశుద్ధ స్థలాన్ని అతి పరిశుద్ధ స్థలం నుండి వేరుచేసేది":"The veil — separating the Holy Place from the Most Holy Place")}
  ${SEC("07", T?"తెర — దేవుడు, మానవుడు మధ్య వేరుపరచడం":"The Veil — the Separation Between God and Humanity","Ex 26:31–33; Mt 27:51",
    P(T?"తెర ప్రత్యేకంగా నేసిన తెల్ల నార వస్త్రం, నీలము, ధూమ్రము, రక్తవర్ణము — అందు కెరూబులు ఎమురైయున్నాయి. ఇది పరిశుద్ధ స్థలాన్ని అతి పరిశుద్ధ స్థలం నుండి వేరుచేసింది. ప్రధాన యాజకుడు మాత్రమే — ప్రాయశ్చిత్త దినం నాడు మాత్రమే — లోపలికి ప్రవేశించగలడు (Lev 16; Heb 9:7)."
          :"The veil was a specially made curtain of fine twined linen, blue, purple and scarlet, with cherubim embroidered into it. It separated the Holy Place from the Most Holy Place. Only the high priest could enter — only once a year, on the Day of Atonement (Lev 16; Heb 9:7).")
    + P(T?"<b>NT నెరవేర్పు:</b> యేసు మరణించినప్పుడు మందిర తెర పైనుండి క్రిందివరకు చిరిగిపోయింది (Mt 27:50–51). Heb 10:19–20 — యేసు ద్వారా దేవుని సన్నిధికి కొత్త, జీవమైన మార్గం ఉంది."
          :"<b>NT fulfilment:</b> When Jesus died, the veil of the Temple was torn from top to bottom (Mt 27:50–51). Hebrews 10:19–20 explains that believers have a new and living way into God's presence through Jesus.")
    + REFS("Ex 26:31","Ex 26:33","Ex 36:35","Mt 27:50","Mt 27:51","Mk 15:38","Heb 9:7","Heb 10:19","Heb 10:20","Heb 6:19","Heb 6:20")
    + TOPICLINK(45, T?"అంశం":"Study topic") + TOPICLINK(44, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-jesus-high-priest", T?"యేసు క్రీస్తు — మన మహా ప్రధాన యాజకుడు":"Jesus Christ — our great High Priest")}
  ${SEC("08", T?"పరలోక యాజకత్వం — యేసు మన మహా ప్రధాన యాజకుడు":"The Heavenly Priesthood — Jesus Christ Our Great High Priest","Heb 4–8",
    P(T?"భూమిపై గుడారానికి, పరలోక పరిశుద్ధ స్థలానికి మధ్య అతి ముఖ్యమైన సంబంధాలలో ఒకటి యాజకత్వం. OTలో అహరోను ప్రధాన యాజకుడు; అతని కుమారులు యాజకులు. NTలో యేసు క్రీస్తు సంపూర్ణ, నిత్య ప్రధాన యాజకుడు."
          :"One of the most important connections between the earthly Tabernacle and the heavenly sanctuary is the priesthood. In the Old Testament, Aaron was the high priest and his sons served as priests. In the New Testament, Jesus Christ is revealed as the perfect and eternal High Priest.")
    + TABLE(T?["అహరోను","యేసు క్రీస్తు"]:["Aaron","Jesus Christ"],[
        [T?"భూమిపై ప్రధాన యాజకుడు":"Earthly high priest", T?"పరలోక ప్రధాన యాజకుడు":"Heavenly High Priest"],
        [T?"మరణ పొందే యాజకుడు":"Mortal priest", T?"శాశ్వత యాజకత్వం":"Permanent priesthood"],
        [T?"జంతు బలులు అర్పించాడు":"Offered animal sacrifices", T?"తనను తాను అర్పించుకున్నాడు":"Offered Himself"],
        [T?"సంవత్సరానికి ఒకసారి లోపలికి":"Entered the Most Holy Place once a year", T?"పరలోకంలోకి ప్రవేశించాడు":"Entered heaven itself"],
        [T?"తన పాపాలకు ప్రాయశ్చిత్తం అవసరం":"Needed atonement for his own sins", T?"నిర్దోషి ప్రధాన యాజకుడు":"Sinless High Priest"],
        [T?"భూమిపై గుడారంలో సేవ":"Ministry through the earthly sanctuary", T?"నిజమైన పరలోక గుడారంలో సేవ":"Ministry in the true heavenly sanctuary"]])
    + REFS("Heb 4:14","Heb 4:16","Heb 7:24","Heb 7:25","Heb 7:26","Heb 7:27","Heb 7:28","Heb 8:1","Heb 8:2","Heb 9:24","Rom 8:34","1 Tim 2:5")
    + P(T?"కేంద్ర సందేశం: పూర్వ వ్యవస్థ ముందుగా ఊహించినదాన్ని యేసు బలి, యాజక సేవ సాధిస్తాయి — అందువలన ఆయన పూర్వ యాజకత్వం కంటే గొప్పవాడు."
          :"The central message: Jesus is superior to the Old Testament priesthood because His sacrifice and priestly ministry accomplish what the former system could only anticipate.")
    + TOPICLINK(43, T?"అంశం":"Study topic")
  )}
  ${GALLERY(["heavenly-day-of-atonement","heavenly-day-of-atonement-2","heavenly-day-of-atonement-3","heavenly-day-of-atonement-4","heavenly-day-of-atonement-5","heavenly-day-of-atonement-6","heavenly-day-of-atonement-7","heavenly-day-of-atonement-8"])}
  ${SEC("09", T?"ప్రాయశ్చిత్త దినం, పరలోక పరిశుద్ధ స్థలం":"The Day of Atonement and the Heavenly Sanctuary","Lev 16; Heb 9:6–14",
    P(T?"ప్రాయశ్చిత్త దినం ఇశ్రాయేలు మత కేలండర్‌లో అత్యంత గంభీరమైన దినం. ఆ దినం ప్రధాన యాజకుడు సిద్ధమయ్యెను; బలులు అర్పించబడెను; రక్తం అతి పరిశుద్ధ స్థలంలోకి తీసుకువెళ్ళబడెను; పరిశుద్ధ స్థలానికి, జనులకు ప్రాయశ్చిత్తం చేయబడెను."
          :"The Day of Atonement was one of the most significant days in Israel's religious calendar. On this day: the high priest prepared himself; sacrifices were offered; blood was taken into the Most Holy Place; and atonement was made for the sanctuary and the people.")
    + P(T?"<b>క్రీస్తుతో సంబంధం:</b> Heb 9:12 — క్రీస్తు ఒకసారి పరిశుద్ధ స్థలంలోకి ప్రవేశించి నిత్య విమోచన పొందెను. Heb 9:25–28 — భూమిపై యాజకుని పదే పదే ప్రవేశం, బలులు — క్రీస్తు ఒకేసారి అయిన బలితో వేరుపడుతుంది. యేసు తన బలిని పునరావృతం చేయాల్సిన అవసరం లేదు."
          :"<b>Its connection to Christ:</b> Hebrews 9:12 says Christ entered the holy place once, obtaining eternal redemption. Hebrews 9:25–28 contrasts the repeated entrance and sacrifices of the earthly high priest with Christ's once-for-all sacrifice. Jesus does not need to repeat His sacrifice.")
    + REFS("Lev 16:1","Lev 16:2","Lev 16:14","Lev 16:29","Heb 9:7","Heb 9:8","Heb 9:11","Heb 9:12","Heb 9:14","Heb 9:23","Heb 9:25","Heb 9:26","Heb 9:28")
    + NOTE(T?"<b>మీ వెబ్‌సైట్ కోసం ముఖ్య వేరుపరచడం:</b> బైబిలు క్రీస్తు పరలోక యాజక సేవను స్పష్టంగా బోధిస్తుంది. పరలోక పరిశుద్ధ స్థలం, ప్రాయశ్చిత్త దినం కొన్ని వివరాలను వివిధ క్రైస్తవ సంప్రదాయాలు విభిన్నంగా అర్థం చేసుకుంటాయి. నేరుగా బైబిలు చెప్పినదాన్ని, తర్వాతి వేదాంత అభిప్రాయాల నుండి వేరుచేయడం మంచిది."
           :"<b>A key distinction:</b> The Bible clearly teaches Christ's heavenly priestly ministry. Different Christian traditions interpret some details of the heavenly sanctuary and the Day of Atonement differently. It is useful to distinguish direct biblical statements from later theological interpretations.")
    + TOPICLINK(40, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-throne-room", T?"ప్రకటన 21 — కొత్త యెరూషలేం":"Revelation 21 — the New Jerusalem, God dwelling with His people")}
  ${SEC("10", T?"పరలోక సింహాసన గది — ప్రకటన 4–8":"The Heavenly Throne Room — Revelation 4–8","Rev 4:1–11; 5; 8; 11:19",
    P(T?"పరలోక మాదిరిని మరింత లోతుగా అర్థం చేసుకోవడానికి ప్రకటన పుస్తకం అధ్యయనం అవసరం. ప్రకటన దేవుని సింహాసనం, పరలోక ఆరాధన, గొర్రెపిల్ల, దూతలు, ధూపం, పరలోక మందిరం దర్శనాలను ఇస్తుంది."
          :"To understand the heavenly pattern more deeply, we must study the Book of Revelation. Revelation gives us visions of God's throne, heavenly worship, the Lamb, angels, incense, and the heavenly temple.")
    + TABLE(T?["గుడారం","ప్రకటన 4"]:["Tabernacle","Revelation 4"],[
        [T?"బంగారు దీపస్తంభం":"Golden lampstand", T?"అగ్ని ఏడు దీపాలు":"Seven lamps of fire"],
        [T?"కరుణాపీఠంపై కెరూబులు":"Cherubim on the Mercy Seat", T?"నాలుగు జీవిలు":"Four living creatures"],
        [T?"కరుణాపీఠంపై దేవుని సన్నిధి":"God's presence above the Mercy Seat", T?"పరలోక సింహాసనంపై దేవుడు":"God seated on the heavenly throne"],
        [T?"దేవుని ముందు ఆరాధన":"Worship before God", T?"పరలోక ఆరాధన":"Heavenly worship"]])
    + P(T?"ఇవి అనుభూతిపూర్వక, చిహ్న సంబంధాలు — ప్రకటనలోని ప్రతి లక్షణానికి గుడారంలో ఒకటికి ఒకటి సరిపోయే భౌతిక వస్తువు ఉందని నిరూపణ కాదు."
          :"These are thematic and symbolic connections — not proof that every feature in Revelation has an identical physical counterpart in the earthly Tabernacle.")
    + P(T?"<b>B. ప్రకటన 5 — పరలోకంలో గొర్రెపిల్ల:</b> యోహాను వధించబడినట్టు ఉన్న గొర్రెపిల్లను సింహాసనం మధ్య నిలబడి యుండుట చూచెను. భూమిపై బలి వ్యవస్థ దేవుని గొర్రెపిల్ల ప్రాముఖ్యతను అర్థం చేసుకోవడానికి జనాన్ని సిద్ధపరిచింది (Jn 1:29; Heb 9:12–14)."
          :"<b>B. Revelation 5 — The Lamb in Heaven:</b> John sees the Lamb standing as though slain, in the midst of the throne. The earthly sacrificial system prepared God's people to understand the significance of the Lamb of God (Jn 1:29; Heb 9:12–14).")
    + P(T?"<b>C. ప్రకటన 8 — బంగారు వేదిక:</b> యోహాను బంగారు ధూపపు పాత్రతో వేదిక దగ్గర నిలబడిన దూతను చూచెను — పరిశుద్ధుల ప్రార్థనలతో కలిపి అర్పించబడు ధూపం. Ex 30:1–10 (భూమిపై వేదిక), Ps 141:2, Rev 5:8, Rev 8:3–4 పోల్చి చూడండి."
          :"<b>C. Revelation 8 — The Golden Altar:</b> John sees an angel standing at the golden altar with incense, offered with the prayers of the saints. Compare Exodus 30:1–10 (the earthly golden altar), Psalm 141:2, Revelation 5:8 and 8:3–4.")
    + P(T?"<b>D. ప్రకటన 11:19 — పరలోక మందిరం:</b> యోహాను పరలోకంలో దేవుని మందిరం తెరుచుకొనగా ఆయన నిబంధన మందసం కనబడుట చూచెను. మందసం భూమిపై గుడారం అతి పరిశుద్ధ స్థలంలో కేంద్ర పవిత్ర వస్తువు — దాని కనిపించుట నిబంధన, పవిత్రత, పరలోక సన్నిధి చిత్రాలను కలుపుతుంది."
          :"<b>D. Revelation 11:19 — The Heavenly Temple:</b> John sees the temple of God opened in heaven and the Ark of His Covenant appearing in His temple. The Ark was the central sacred object in the Most Holy Place — its appearance in John's vision connects the imagery of God's covenant, holiness and heavenly presence.")
    + REFS("Rev 4:1","Rev 4:2","Rev 4:5","Rev 4:6","Rev 4:7","Rev 4:8","Rev 5:6","Rev 5:8","Rev 8:3","Rev 8:4","Rev 11:19","Rev 1:12","Rev 1:20")
    + TOPICLINK(74, T?"అంశం":"Study topic") + TOPICLINK(75, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-ark", T?"కెరూబుల రెక్కలు కప్పుతున్న కరుణాపీఠం":"Cherubim covering the mercy seat with their wings")}
  ${SEC("11", T?"కెరూబులు — పరలోకం, దేవుని సన్నిధి, గుడారం":"The Cherubim — Heaven, God's Presence and the Tabernacle","Gen 3 → Rev 4",
    P(T?"కెరూబులు బైబిల్ మొత్తంలో ముఖ్యం — వారు దేవుని పవిత్రతకు, పరలోక సన్నిధికి సంబంధించి ఉంటారు."
          :"Cherubim are important throughout the Bible, associated with God's holiness and heavenly presence.")
    + UL([
        T?"<b>Gen 3:24</b> — జీవ వృక్ష మార్గాన్ని కాపాడే కెరూబులు.":"<b>Gen 3:24</b> — Cherubim guard the way to the tree of life.",
        T?"<b>Ex 25:18–22</b> — కరుణాపీఠంపై కెరూబులు.":"<b>Ex 25:18–22</b> — Cherubim on the Mercy Seat.",
        T?"<b>Ex 26:1, 31</b> — తెరలలో, తెరపై ఎమురైన కెరూబులు.":"<b>Ex 26:1, 31</b> — Cherubim woven into the Tabernacle curtains and the veil.",
        T?"<b>1 Ki 6:23–28</b> — సొలొమోను దేవాలయంలో కెరూబులు.":"<b>1 Ki 6:23–28</b> — Cherubim in Solomon's Temple.",
        T?"<b>Ezek 1; 10</b> — జీవిల దర్శనం, దేవుని మహిమ.":"<b>Ezek 1; 10</b> — visions of living creatures and God's glory.",
        T?"<b>Rev 4:6–8</b> — సింహాసనం ముందు నాలుగు జీవిలు.":"<b>Rev 4:6–8</b> — four living creatures before God's throne."])
    + REFS("Gen 3:24","Ex 25:18","Ex 26:1","Ex 26:31","1 Ki 6:23","1 Ki 8:11","Ezek 1:26","Ezek 10:1","Isa 6:2","Isa 6:3","Rev 4:6","Rev 4:7","Rev 4:8")
    + P(T?"<b>ముఖ్యమైన అవగాహన:</b> ఆదిలో కెరూబులు దేవుని పవిత్ర సన్నిధికి మార్గం కాపాడతారు; నిర్గమలో వారు గుడారంలో చిత్రించబడతారు; యెహెజ్కేలులో దేవుని మహిమ కెరూబులతో వెల్లడి అవుతుంది; ప్రకటనలో పరలోక జీవులు దేవుని సింహాసనం ముందు ఆరాధిస్తారు. దేవుని పవిత్రత, సన్నిధి, పరలోక ఆరాధన — ఒక సంపన్న బైబిలు వాస్తవికత."
          :"<b>Important observation:</b> In Genesis cherubim guard the way to God's holy presence; in Exodus they are represented in the Tabernacle; in Ezekiel God's glory is revealed with cherubim; in Revelation heavenly living creatures worship before God's throne — God's holiness, His presence and the worship of heaven.")
  )}
  ${IMG("heavenly-eden-garden", T?"ఏదేను తోట, అరణ్య గుడారం":"The Garden of Eden and the Tabernacle")}
  ${SEC("12", T?"గుడారం, ఏదేను తోట":"The Tabernacle and the Garden of Eden","Gen 2–3 ↔ Ex 25",
    P(T?"బైబిలులో అత్యంత ఆసక్తికరమైన అధ్యయనాలలో ఒకటి ఏదేను తోటకు, గుడారానికి మధ్య సంబంధం. బైబిలు గుడారం ఏదేను పునర్నిర్మాణమని స్పష్టంగా చెప్పదు — కానీ బలమైన అనుభూతిపూర్వక సంబంధాలు కనిపిస్తాయి."
          :"One of the most interesting biblical studies is the relationship between the Garden of Eden and the Tabernacle. The Bible does not explicitly say the Tabernacle is a reconstruction of Eden — but several strong thematic connections can be observed.")
    + TABLE(T?["ఏదేను తోట","గుడారం"]:["Garden of Eden","Tabernacle"],[
        [T?"మానవులతో దేవుని సన్నిధి (Gen 3:8)":"God's presence with humanity (Gen 3:8)", T?"ఇశ్రాయేలు మధ్య దేవుడు (Ex 25:8)":"God dwelling among Israel (Ex 25:8)"],
        [T?"మార్గం కాపాడే కెరూబులు (Gen 3:24)":"Cherubim guarding the way (Gen 3:24)", T?"తెర, కరుణాపీఠంపై కెరూబులు":"Cherubim on the veil and Mercy Seat"],
        [T?"జీవ వృక్షం (Gen 2:9)":"Tree of life (Gen 2:9)", T?"బాదంపప్పు కొమ్మలతో దీపస్తంభం":"Lampstand with almond-shaped branches and flowers"],
        [T?"తూర్పు వైపు ప్రవేశం (Gen 3:24)":"Eastward entrance (Gen 3:24)", T?"గుడారం తలుపు తూర్పున (Ex 27:13–16)":"Tabernacle entrance faced east (Ex 27:13–16)"],
        [T?"పవిత్ర తోట":"Sacred garden", T?"పవిత్ర పవిత్ర స్థలం":"Sacred sanctuary"],
        [T?"పాపం వలన దేవుని సన్నిధి నుండి వేరు":"Separated from God's presence through sin", T?"అతి పరిశుద్ధ స్థలాన్ని వేరుచేసే తెర":"The veil separating the Most Holy Place"]])
    + P(T?"<b>లోతైన సంబంధం:</b> ఆదిలో పాపం కారణంగా మానవుడు దేవుని సన్నిధి నుండి వేరు చేయబడతాడు. నిర్గమలో దేవుడు గుడారాన్ని తన నిబంధన జనం మధ్య నివసించే చోటుగా ఏర్పాటు చేస్తాడు. Rev 21–22లో కథ నెరవేరుతుంది: దేవుడు తన జనంతో నివసిస్తాడు, జీవ వృక్షం మళ్ళీ కనిపిస్తుంది."
          :"<b>The deeper connection:</b> In Genesis, humanity is separated from God's presence because of sin. In Exodus, God establishes the Tabernacle as the place where He dwells among His covenant people. In Revelation 21–22 the story reaches its fulfilment: God dwells with His people, and the tree of life appears again.")
    + NOTE(T?"<b>అందమైన బైబిలు ఇతిహాసం:</b> సృష్టి → వేరుపరచడం → గుడారం → క్రీస్తు → కొత్త సృష్టి."
           :"<b>A beautiful biblical theme emerges:</b> Creation → Separation → Tabernacle → Christ → New Creation.")
    + REFS("Gen 2:8","Gen 2:9","Gen 3:8","Gen 3:24","Ex 25:8","Ex 26:31","Ex 27:9","Rev 21:3","Rev 22:2")
    + TOPICLINK(5, T?"అంశం":"Study topic") + `<button class="chip gold" data-go="study-eden" style="margin:4px 6px 4px 0">${T?"పూర్తి ఏదేను అధ్యయనం →":"Full Eden study →"}</button>`
  )}
  ${SEC("13", T?"కొత్త యెరూషలేం, పరలోక మాదిరి":"The Heavenly Pattern and the New Jerusalem","Rev 21–22",
    P(T?"ప్రకటన చివరి అధ్యాయాలు దేవుడు మానవులతో నివసించాలనే తన ప్రణాళిక తుది లక్ష్యాన్ని వెల్లడిస్తాయి. యోహాను కొత్త యెరూషలేం ఆకాశం నుండి దిగివచ్చుట చూచెను. రెండు అద్భుతమైన ప్రకటనలు:"
          :"The final chapters of Revelation reveal the ultimate purpose of God's plan to dwell with humanity. John sees the New Jerusalem coming down from heaven. Two remarkable statements:")
    + NOTE(T?"<b>Rev 21:3</b> — \"ఇదిగో దేవుని గుడారం మనుష్యులతో ఉండును; ఆయన వారి మధ్య నివసించును.\"<br><b>Rev 21:22</b> — \"అందు మందిరం చూడలేదు — యెహోవా దేవుడు, గొర్రెపిల్లే దాని మందిరం.\""
           :"<b>Rev 21:3</b> — \"Behold, the tabernacle of God is with men, and he will dwell with them.\"<br><b>Rev 21:22</b> — \"And I saw no temple therein: for the Lord God Almighty and the Lamb are the temple of it.\"")
    + P(T?"అరణ్యంలో దేవుడు గుడారం ద్వారా ఇశ్రాయేలు మధ్య నివసించాడు. NTలో యేసు క్రీస్తు దేవుని రక్షణ ప్రణాళిక నెరవేర్పు. కొత్త యెరూషలేంలో దేవుని సన్నిధి తన విమోచించబడిన జనం నేరుగా అనుభవిస్తారు."
          :"In the wilderness, God dwelt among Israel through the Tabernacle. In the New Testament, Jesus Christ is revealed as the fulfilment of God's saving purpose. In the New Jerusalem, God's presence is experienced directly by His redeemed people.")
    + P(T?"<b>మొత్తం బైబిలు ప్రయాణం:</b>":"<b>The overall biblical journey:</b>")
    + OL([
        T?"<b>ఏదేను తోట (Gen 1–3)</b> — దేవుడు మానవులను తనతో సహవాసం కోసం సృష్టిస్తాడు.":"<b>Garden of Eden (Gen 1–3)</b> — God creates humanity for fellowship with Him.",
        T?"<b>గుడారం (Ex 25–40)</b> — దేవుడు తన నిబంధన జనం మధ్య నివసిస్తాడు.":"<b>The Tabernacle (Ex 25–40)</b> — God dwells among His covenant people.",
        T?"<b>దేవాలయం (1 Ki 6–8)</b> — దేవుని నివాసం, ఆరాధన యెరూషలేంలో స్థాపించబడతాయి.":"<b>The Temple (1 Ki 6–8)</b> — God's dwelling and worship established in Jerusalem.",
        T?"<b>యేసు క్రీస్తు (Jn 1:14)</b> — వాక్యం మాంసమై మన మధ్య నివసించెను.":"<b>Jesus Christ (Jn 1:14)</b> — the Word became flesh and dwelt among us.",
        T?"<b>సంఘం (1 Cor 3:16)</b> — దేవుని జనం ఆయన మందిరంగా వర్ణించబడతారు.":"<b>The Church (1 Cor 3:16)</b> — God's people are described as His temple.",
        T?"<b>కొత్త యెరూషలేం (Rev 21–22)</b> — దేవుడు తన జనంతో నిత్యం నివసిస్తాడు.":"<b>The New Jerusalem (Rev 21–22)</b> — God dwells with His people forever."])
    + REFS("Rev 21:1","Rev 21:2","Rev 21:3","Rev 21:22","Rev 22:1","Rev 22:2","Rev 22:3","Jn 1:14","1 Cor 3:16")
  )}
  ${IMG("heavenly-heavenly-light", T?"పరలోక వెలుగు కింద అరణ్య గుడారం":"The tabernacle in the wilderness under heavenly light")}
  ${SEC("14", T?"గుడారం, యేసు క్రీస్తు, పరలోక మాదిరి":"The Tabernacle, Jesus Christ and the Heavenly Pattern","shadow → substance",
    P(T?"గుడారం గురించిన మొత్తం అధ్యయనం చివరికి యేసు క్రీస్తును చేరుకోవాలి. క్రీస్తు-కేంద్రిత పోలిక:"
          :"The entire study of the Tabernacle must ultimately lead us to Jesus Christ. A Christ-centred comparison:")
    + UL([
        T?"<b>తలుపు</b> — యేసు గుమ్మం (Jn 10:9)":"<b>The Gate</b> — Jesus, the Door (Jn 10:9)",
        T?"<b>కాంస్య బలిపీఠం</b> — క్రీస్తు బలి (Heb 10:10)":"<b>Bronze Altar</b> — Christ's sacrifice (Heb 10:10)",
        T?"<b>గంగాళం</b> — శుద్ధి, నూతనీకరణ (Titus 3:5)":"<b>Laver</b> — cleansing and renewal (Titus 3:5)",
        T?"<b>దీపస్తంభం</b> — యేసు వెలుగు (Jn 8:12)":"<b>Lampstand</b> — Jesus, the Light (Jn 8:12)",
        T?"<b>రొట్టెల బల్లు</b> — యేసు జీవమైన రొట్టె (Jn 6:35)":"<b>Showbread table</b> — Jesus, the Bread of Life (Jn 6:35)",
        T?"<b>ధూపవేదిక</b> — ప్రార్థన, ఆరాధన (Rev 8:3–4)":"<b>Incense altar</b> — prayer and worship (Rev 8:3–4)",
        T?"<b>తెర</b> — క్రీస్తు ద్వారా ప్రవేశం (Heb 10:19–20)":"<b>Veil</b> — access through Christ (Heb 10:19–20)",
        T?"<b>మందసం, కరుణాపీఠం</b> — ప్రాయశ్చిత్తం, దేవుని సన్నిధి (Rom 3:25; Heb 9)":"<b>Ark and Mercy Seat</b> — atonement and God's presence (Rom 3:25; Heb 9)",
        T?"<b>ప్రధాన యాజకుడు</b> — యేసు మన మహా ప్రధాన యాజకుడు (Heb 4:14)":"<b>High Priest</b> — Jesus, our Great High Priest (Heb 4:14)"])
    + P(T?"గుర్తుంచుకోండి: ఇవి బైబిలు వేదాంత సంబంధాలు. కొన్ని NT నేరుగా వివరించినవి; మిగిలినవి విస్తృత బైబిలు సందేశం ఆధారంగా రూపక అనువర్తనాలు."
          :"Remember: these are biblical theological connections — some are direct New Testament explanations, while others are typological applications based on the wider biblical message.")
    + REFS("Jn 10:9","Heb 10:10","Titus 3:5","Jn 8:12","Jn 6:35","Rev 8:3","Heb 10:19","Heb 10:20","Rom 3:25","Heb 4:14")
    + `<button class="chip gold" data-go="study-jesus" style="margin:4px 6px 4px 0">${T?"పూర్తి క్రీస్తు అధ్యయనం →":"Full Jesus study →"}</button>` + TOPICLINK(76, T?"అంశం":"Study topic")
  )}
  ${IMG("heavenly-infographic", T?"భూమిపై గుడారం — పరలోక వాస్తవికతల నీడ":"The earthly tabernacle — a shadow of heavenly realities")}
  ${IMG("heavenly-gallery-7", T?"గుడారం, పరలోక సింహాసన గది — పోలిక":"The tabernacle and the heavenly throne room — comparison")}
  ${SEC("15", T?"ముగింపు — భూమిపై గుడారం నుండి పరలోక సన్నిధికి":"Conclusion: From the Earthly Tabernacle to the Heavenly Presence","",
    P(T?"గుడారం తెరలు, బంగారం, వెండి, ఇత్తడి, కుంకుమ కర్రతో చేసిన నిర్మాణం కంటే చాలా ఎక్కువ. అది దేవుని పవిత్రత, సన్నిధి, నిబంధన, విమోచన ప్రయోజనాల దివ్య వెల్లడి. మోషే సీనయి పర్వతంపై మాదిరిని పొందాడు; హెబ్రీయులు పుస్తకం మనల్ని మహా ప్రధాన యాజకుడు యేసు నుండి పరలోక ఆరాధన వరకు నడిపిస్తుంది."
          :"The Tabernacle was much more than a structure made of curtains, gold, silver, bronze and acacia wood. It was a divine revelation of God's holiness, His presence, His covenant and His redemptive purpose. Moses received the pattern on Mount Sinai; the Book of Hebrews takes us beyond the earthly structure and reveals Jesus Christ ministering in the true heavenly sanctuary; and the Book of Revelation gives us a glimpse of heavenly worship and God's eternal dwelling with His people.")
    + NOTE(T?"<b>కేంద్ర సందేశం:</b> దేవుని ప్రయోజనం ఎల్లప్పుడూ తన జనంతో నివసించడమే — యేసు క్రీస్తు ద్వారా ఆయన మానవులను తన సన్నిధిలోకి రావడానికి మార్గం తెరిచాడు."
           :"<b>The central message of the heavenly pattern:</b> God's purpose has always been to dwell with His people — and through Jesus Christ, He has opened the way for humanity to come into His presence.")
  )}
  <div style="border-top:1px solid var(--line,rgba(143,180,255,.18));padding-top:18px;color:var(--muted,#b9cbf0);font-size:15px;margin-top:10px">
    ${T?"పైనున్న వచనాలపై కర్సర్ పెడితే వాక్యాలు కనిపిస్తాయి. కష్టమైన పదాలు క్లిక్ చేయవచ్చు.":"Hover any reference above to read the verse. Difficult words elsewhere are clickable."}
  </div>
  </div>`;
}

function studyEden(){
  const T = te();
  return `<div class="wrap">
  ${headerBlock(T?"ఏదేను తోట":"Eden & Tabernacle",
    T?"ఏదేను తోట, గుడారం":"The Garden of Eden and the Tabernacle",
    T?"రెండు నివాస స్థలాలు, ఒక దివ్య ప్రయోజనం":"Two dwelling places, one divine purpose · From Creation to God's dwelling · Genesis to Exodus")}
  ${GALLERY(["eden-gallery-1","eden-gallery-2","eden-gallery-3","eden-gallery-4","eden-gallery-5","eden-gallery-6"])}
  ${SEC("01", T?"పరిచయం — రెండు నివాస స్థలాలు, ఒక దివ్య ప్రయోజనం":"Introduction: Two Dwelling Places, One Divine Purpose","Gen 2 ↔ Ex 25",
    P(T?"ఏదేను తోట, గుడారం — దేవుడు మానవులతో నివసించాలనే కోరికను వెల్లడించే రెండు ముఖ్యమైన బైబిలు సన్నివేశాలు. ఏదేను తోట ఆదాము, హవ్వలను దేవుడు ఉంచిన మొదటి పవిత్ర వాతావరణం. గుడారం ఇశ్రాయేలు మధ్య దేవుడు నివసించే పవిత్ర స్థలంగా తర్వాత స్థాపించబడింది."
          :"The Garden of Eden and the Tabernacle are two significant biblical settings that reveal God's desire to dwell with humanity. Eden was the first sacred environment in which God placed Adam and Eve; the Tabernacle was later established among the Israelites as a sanctuary where God would dwell in their midst.")
    + P(T?"ఆది పుస్తకం ఏదేనును గుడారం అని స్పష్టంగా పిలవదు — కానీ అనేక ముఖ్యమైన బైబిలు సంబంధాలు ఉన్నాయి:"
          :"Although Genesis does not explicitly call Eden a tabernacle, several important biblical connections exist:")
    + OL([
        T?"దేవుని సన్నిధి.":"God's presence.",
        T?"పవిత్ర స్థలం.":"Sacred space.",
        T?"కెరూబుల సన్నిహిత్యం.":"The presence of cherubim.",
        T?"తూర్పు నుండి ప్రవేశం.":"The entrance from the east.",
        T?"యాజక బాధ్యత.":"Priestly responsibility.",
        T?"బంగారం, విలువైన పదార్థాలు.":"Gold and precious materials.",
        T?"చెట్లు, దీపస్తంభాలు, తోట చిత్రాలు.":"Trees, lampstands and garden imagery.",
        T?"నదులు, నీరు, జీవం.":"Rivers, water and life.",
        T?"పవిత్రత, వేరుపరచడం.":"Holiness and separation.",
        T?"దేవుని సన్నిధికి ప్రవేశం పునరుద్ధరణ.":"The restoration of access to God's presence."])
    + NOTE(T?"<b>కేంద్ర వేదాంత సందేశం:</b> దేవుడు మానవులను తన సన్నిధిలో జీవించడానికి సృష్టించాడు. పాపం ఆ సహవాసాన్ని క్షణభంగం చేసింది — కానీ దేవుని విమోచన ప్రణాళిక మానవుడిని ఆయన సన్నిధికి పునరుద్ధరించే ఉద్దేశాన్ని క్రమంగా వెల్లడిస్తుంది."
           :"<b>The central theological message:</b> God created humanity to live in His presence. Sin interrupted that fellowship — but God's plan of redemption progressively reveals His intention to restore humanity to His presence.")
    + REFS("Gen 2:8","Gen 2:15","Gen 3:23","Gen 3:24","Ex 25:8","Ex 25:9","Lev 26:11","Lev 26:12","Ezek 28:13","Ezek 28:14","Rev 21:3","Rev 22:1")
  )}
  ${IMG("eden-eden-presence", T?"ఏదేను తోటలో దేవుని సన్నిధి":"God's presence in the Garden of Eden")}
  ${SEC("02", T?"దేవుడు ఏదేనును తన సన్నిధి స్థలంగా స్థాపించాడు":"God Established Eden as a Place of His Presence","Gen 2:8; Ex 25:8",
    P(T?"<b>Gen 2:8</b> — \"యెహోవా దేవుడు ఏదేనులో తూర్పు వైపున ఒక తోటను పెంచి, తాను సృష్టించిన మనుష్యుని అందు ఉంచెను.\" ఏదేను కేవలం అందమైన తోట కాదు — దేవుడు మానవజాతి కోసం సిద్ధం చేసిన వాతావరణం."
          :"<b>Genesis 2:8</b> — \"And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.\" Eden was not merely a beautiful garden — it was the environment God prepared for humanity.")
    + UL([
        T?"<b>ఎ) తోటను సృష్టించింది దేవుడే.</b> మానవ రాజ్యాలు, భవనాల మాదిరి కాదు — ఏదేను నేరుగా దేవుడిచే స్థాపించబడింది."
        :"<b>A. God was the Creator of the garden.</b> Unlike human kingdoms and buildings, Eden was established directly by God.",
        T?"<b>బి) దేవుడు మానవులను తోటలో ఉంచాడు.</b> ఆదాము ఏదేనును సృష్టించలేదు, అక్కడ స్థానం సంపాదించలేదు — దేవుడు తన సృష్టిలో స్థానం ఇచ్చాడు."
        :"<b>B. God placed humanity in the garden.</b> Adam did not create Eden or earn his position — God gave him a place within His creation.",
        T?"<b>సి) దేవుడు మానవులతో సహవాసం కోరుకున్నాడు.</b> Gen 3:8 — యెహోవా దేవుడు తోటలో నడుస్తున్నట్టు — పతనానికి ముందు దేవుడు, మానవుడి మధ్య వ్యక్తిగత సంబంధం."
        :"<b>C. God desired fellowship with humanity.</b> Genesis 3:8 describes the LORD God walking in the garden — the personal relationship between God and humanity before the fall."])
    + P(T?"గుడారం తర్వాత సంబంధిత ప్రయోజనాన్ని వ్యక్తపరుస్తుంది. <b>Ex 25:8</b> — \"నా నివాసమందిరమును వారు నిర్మింపుడి విధిగా నేను వారి నడుమ నివసించుదును.\""
          :"The Tabernacle later expresses a related purpose. <b>Exodus 25:8</b> — \"And let them make me a sanctuary; that I may dwell among them.\"")
    + TABLE(T?["ఏదేను తోట","గుడారం"]:["Garden of Eden","Tabernacle"],[
        [T?"తోటను దేవుడు స్థాపించాడు":"God established the garden", T?"పవిత్ర స్థలాన్ని నిర్మించమని దేవుడు మోషేను ఆజ్ఞాపించాడు":"God instructed Moses to build the sanctuary"],
        [T?"మానవులు దేవుని సృష్టి వాతావరణంలో జీవించారు":"Humanity lived in God's created environment", T?"ఇశ్రాయేలు దేవుని నివాస స్థలం చుట్టూ కూడారు":"Israel gathered around God's dwelling place"],
        [T?"దేవుడు మానవులతో సహవాసం కోరుకున్నాడు":"God desired fellowship with humanity", T?"దేవుడు ఇశ్రాయేలు మధ్య నివసిస్తానని ప్రకటించాడు":"God declared He would dwell among Israel"],
        [T?"సృష్టి పవిత్ర వాతావరణం":"Sacred environment of creation", T?"ఆరాధన పవిత్ర వాతావరణం":"Sacred environment of worship"]])
    + REFS("Gen 2:8","Gen 3:8","Ex 25:8","Gen 2:9","Gen 2:10","Gen 2:15")
    + P(T?"<b>ఆధ్యాత్మిక అవగాహన:</b> దేవుడు తన జనంతో నివసించాలనే కోరిక సీనయి పర్వతం వద్ద మొదలవలేదు — అది సృష్టిలోనే కనిపించే ప్రయోజనాన్ని ప్రతిబింబిస్తుంది."
          :"<b>Spiritual understanding:</b> God's desire to dwell with His people did not begin at Mount Sinai — it reflects a purpose already visible in creation.")
    + TOPICLINK(5, T?"అంశం":"Study topic") + TOPICLINK(58, T?"అంశం":"Study topic")
  )}
  ${IMG("eden-gallery-7", T?"ఏదేను, గుడారం — వేదాంత పోలిక":"Eden and the Tabernacle — theological comparison")}
  ${SEC("03", T?"పవిత్రత మూడు రకాల మాదిరి":"The Threefold Pattern of Holiness","Ex 26 ↔ Gen 2–3",
    P(T?"గుడారానికి మూడు ప్రధాన విభజనలు: బయటి ఆవరణ, పరిశుద్ధ స్థలం, అతి పరిశుద్ధ స్థలం. ఏదేను తోటలో కూడా పవిత్ర స్థలంతో సంబంధం ఉన్న లక్షణాలు అధ్యయనం చేయవచ్చు."
          :"The Tabernacle had three principal divisions: Outer Court, Holy Place, Most Holy Place. The Garden of Eden also contains features that can be studied in relation to sacred space.")
    + TABLE(T?["ఏదేను","గుడారం"]:["Eden","Tabernacle"],[
        [T?"ఏదేను వెలుపల విశాల భూమి":"The wider land outside Eden", T?"పవిత్ర స్థలం వెలుపల":"Outside the sanctuary"],
        [T?"ఏదేను తోట":"Garden of Eden", T?"పరిశుద్ధ స్థలం చిత్రం":"Holy Place imagery"],
        [T?"దేవుని సన్నిధికి సంబంధించిన లోపలి ప్రాంతం":"The inner region associated with God's presence", T?"అతి పరిశుద్ధ స్థలం చిత్రం":"Most Holy Place imagery"]])
    + NOTE(T?"<b>ముఖ్య వేదాంత అర్హత:</b> ఆది పుస్తకం ఏదేనును మూడు గదులుగా విభజించదు. ఇది వేదాంత పోలిక మాత్రమే — ఖచ్చితమైన నిర్మాణ నమూనా కాదు. గుడారపు మూడు విభజనలు నిర్గమ 26లో స్పష్టంగా వర్ణించబడ్డాయి."
           :"<b>Important qualification:</b> Genesis does not divide Eden into three rooms. This is a theological comparison, not an exact architectural blueprint. The Tabernacle's three divisions are explicitly described in Exodus 26.")
    + P(T?"<b>ఈ పోలిక ఎందుకు ముఖ్యం?</b> గుడారం పవిత్రత స్థాయిలను, నియంత్రిత ప్రవేశాన్ని తెలియజేస్తుంది — బయటి ఆవరణ ఆరాధకులకు; పరిశుద్ధ స్థలం యాజకులకు; అతి పరిశుద్ధ స్థలం ప్రధాన యాజకుడికి నిర్దిష్ట షరతులతో. ఏదేను కూడా వేరుపరచడం, ప్రవేశ నియమాల భావనను చూపుతుంది."
          :"<b>Why is this comparison important?</b> The Tabernacle communicates degrees of holiness and restricted access — the outer court was accessible to worshippers; the priests ministered in the Holy Place; the Most Holy Place was entered by the high priest under specific conditions. Eden also presents the idea of separation and rules of access.")
    + REFS("Ex 26:31","Ex 26:33","Heb 9:2","Heb 9:3","Heb 9:7","Lev 16:2","Gen 3:24")
    + TOPICLINK(6, T?"అంశం":"Study topic") + TOPICLINK(57, T?"అంశం":"Study topic") + TOPICLINK(59, T?"అంశం":"Study topic")
  )}
  ${SEC("04", T?"పంచుకున్న చిహ్నాలు — కెరూబులు, తూర్పు, నదులు, వృక్షాలు":"Shared Symbols — Cherubim, East, Rivers, Trees","Gen 2–3 ↔ Ex 25–27",
    UL([
      T?"<b>కెరూబులు</b> — Gen 3:24 ఏదేనులో జీవ వృక్షానికి తూర్పున ఉంచబడ్డారు; Ex 25:18–22 కరుణాపీఠంపై; Ex 26:1, 31 తెరలలో, తెరపై ఎమురబడ్డారు."
      :"<b>Cherubim</b> — Gen 3:24: placed at the east of Eden guarding the tree of life; Ex 25:18–22: on the Mercy Seat; Ex 26:1, 31: woven into the Tabernacle curtains and veil.",
      T?"<b>తూర్పు ప్రవేశం</b> — ఏదేనులో తూర్పు నుండి ప్రవేశం; గుడారం తలుపు కూడా తూర్పు వైపున (Ex 27:13–16)."
      :"<b>Eastward entrance</b> — Eden was entered from the east (Gen 3:24); the Tabernacle gate also faced east (Ex 27:13–16).",
      T?"<b>నదులు, నీరు</b> — ఏదేనులో నది తోటను సేద్యం చేసింది (Gen 2:10); గుడారంలో గంగాళం శుద్ధిని సూచించింది; Rev 22:1 జీవజల నది మళ్ళీ కనిపిస్తుంది."
      :"<b>Rivers and water</b> — a river went out of Eden to water the garden (Gen 2:10); the laver spoke of cleansing; Rev 22:1 the pure river of water of life appears again.",
      T?"<b>చెట్లు, వృక్షాలు</b> — జీవ వృక్షం తోట మధ్యలో (Gen 2:9); దీపస్తంభం బాదంపప్పు కొమ్మలు, పుష్పాలతో చెట్టు చిత్రంగా రూపొందించబడింది."
      :"<b>Trees</b> — the tree of life in the midst of the garden (Gen 2:9); the lampstand was shaped like a tree with almond-shaped branches and flowers.",
      T?"<b>బంగారం, విలువైన రత్నాలు</b> — Ezek 28:13 ఏదేనును \"దేవుని తోట\" అని పిలుస్తూ విలువైన రత్నాలు వర్ణిస్తుంది; గుడారం బంగారం, విలువైన పదార్థాలతో నిర్మించబడింది."
      :"<b>Gold and precious stones</b> — Ezek 28:13 calls Eden \"the garden of God\" and lists precious stones; the Tabernacle was built with gold and precious materials.",
      T?"<b>యాజక బాధ్యత</b> — ఆదామును తోటను \"సేద్యం చేయుటకు, కాపాడుటకు\" ఉంచబడ్డాడు (Gen 2:15) — సేవ, కాపాడే పని; యాజకులు పవిత్ర స్థలంలో సేవ చేశారు."
      :"<b>Priestly responsibility</b> — Adam was placed in the garden \"to dress it and to keep it\" (Gen 2:15) — a serving and keeping role; priests served and guarded the holy place."])
    + REFS("Gen 2:9","Gen 2:10","Gen 2:15","Gen 3:24","Ex 25:18","Ex 26:1","Ex 26:31","Ex 27:9","Ezek 28:13","Rev 22:1","Rev 22:2")
  )}
  ${SEC("05", T?"సృష్టి → పతనం → గుడారం → క్రీస్తు → కొత్త సృష్టి":"Creation → Fall → Tabernacle → Christ → New Creation","the whole story",
    P(T?"<b>ఆధ్యాత్మిక అవగాహన — మొత్తం కథ:</b> ఆదిలో దేవుడు మానవుడితో తోటలో నడిచాడు; పాపం వేరుపరచడాన్ని తెచ్చింది; నిర్గమలో దేవుడు గుడారంలో నివసించాడు; NTలో వాక్యం మాంసమై మన మధ్య \"గుడారం వేసి\" (eskēnōsen) నివసించింది (Jn 1:14); చివరికి Rev 21:3 — \"దేవుని గుడారం మనుష్యులతో ఉండును.\""
          :"<b>The whole story:</b> In Genesis God walked with man in the garden; sin brought separation; in Exodus God dwelt in the tabernacle; in the New Testament the Word became flesh and \"tabernacled\" (eskēnōsen) among us (Jn 1:14); and finally Rev 21:3 — \"Behold, the tabernacle of God is with men.\"")
    + TABLE(T?["దశ","వచనం","సత్యం"]:["Stage","Scripture","Truth"],[
        [T?"సృష్టి":"Creation", "Gen 2:8", T?"దేవుడు తోటలో నడిచాడు":"God walked in the garden"],
        [T?"పతనం":"The Fall", "Gen 3:24", T?"కెరూబులు మార్గం కాపాడిరి":"Cherubim guarded the way"],
        [T?"గుడారం":"Tabernacle", "Ex 25:8", T?"దేవుడు జనం మధ్య నివసించాడు":"God dwelt among His people"],
        [T?"దేవాలయం":"Temple", "1 Ki 8:11", T?"మహిమ గృహం నింపింది":"The glory filled the house"],
        [T?"క్రీస్తు":"Christ", "Jn 1:14", T?"వాక్యం మన మధ్య గుడారం వేసింది":"The Word tabernacled among us"],
        [T?"సంఘం":"Church", "1 Cor 3:16", T?"ఆత్మ మందిరం":"The Spirit's temple"],
        [T?"కొత్త సృష్టి":"New Creation", "Rev 21:3", T?"దేవుని గుడారం మనుష్యులతో":"God's tabernacle with men"]])
    + REFS("Gen 2:8","Gen 3:24","Ex 25:8","1 Ki 8:11","Jn 1:14","1 Cor 3:16","Rev 21:3","Rev 22:2")
    + `<button class="chip gold" data-go="study-heavenly" style="margin:4px 6px 4px 0">${T?"పరలోక మాదిరి అధ్యయనం →":"Heavenly Pattern study →"}</button>` + TOPICLINK(5, T?"అంశం":"Study topic")
  )}
  <div style="border-top:1px solid var(--line,rgba(143,180,255,.18));padding-top:18px;color:var(--muted,#b9cbf0);font-size:15px;margin-top:10px">
    ${T?"పైనున్న వచనాలపై కర్సర్ పెడితే వాక్యాలు కనిపిస్తాయి.":"Hover any reference above to read the verse. Difficult words elsewhere are clickable."}
  </div>
  </div>`;
}

function studyJesus(){
  const T = te();
  return `<div class="wrap">
  ${headerBlock(T?"గుడారం & యేసు":"Tabernacle & Jesus",
    T?"గుడారం, యేసు క్రీస్తు":"The Tabernacle and Jesus Christ",
    T?"గుడారం యేసు క్రీస్తును ఎలా వెల్లడిస్తుంది":"How the Tabernacle reveals Jesus Christ · The shadow and the substance · John 1:14")}
  ${GALLERY(["jesus-gallery-1","jesus-gallery-2","jesus-gallery-3","jesus-gallery-4","jesus-gallery-5","jesus-gallery-6"])}
  ${SEC("01", T?"మొత్తం పోలిక — గుడారం, యేసు":"Overall Comparison: Tabernacle and Jesus","Jn 1:14; Heb 10:1",
    P(T?"<b>ముఖ్య వచనం — Jn 1:14:</b> \"వాక్యము మాంసమాయెను, మన మధ్య నివసించెను.\" గుడారం ఆరాధన స్థలం కంటే ఎక్కువ — దేవుడు తన జనం మధ్య నివసించడానికి ఉన్న ప్రణాళిక చిత్రం; అది యేసు క్రీస్తు వ్యక్తిత్వాన్ని, సేవను, బలిని, మహిమను వెల్లడిస్తుంది. గుడారం నీడ; యేసు క్రీస్తు వాస్తవికత."
          :"<b>Key Scripture — John 1:14:</b> \"And the Word was made flesh, and dwelt among us.\" The Tabernacle was more than a place of worship — it was a picture of God's plan to dwell among His people, revealing the person, ministry, sacrifice and glory of Jesus Christ. The Tabernacle was a shadow; Jesus Christ is the reality (Heb 10:1).")
    + TABLE(T?["గుడారం","యేసులో నెరవేర్పు"]:["Tabernacle","Fulfilment in Jesus"],[
        [T?"దేవుని నివాస స్థలం":"God's dwelling place", T?"యేసు మన మధ్య నివసించిన దేవుడు":"Jesus is God dwelling among us"],
        [T?"తలుపు":"The gate", T?"యేసు గుమ్మం":"Jesus is the Door"],
        [T?"కాంస్య బలిపీఠం":"Bronze altar", T?"యేసు మన బలి":"Jesus is our sacrifice"],
        [T?"కాంస్య గంగాళం":"Bronze laver", T?"యేసు శుద్ధి, పవిత్రత ఇస్తాడు":"Jesus cleanses and sanctifies"],
        [T?"బంగారు దీపస్తంభం":"Golden lampstand", T?"యేసు వెలుగు":"Jesus is the Light"],
        [T?"రొట్టెల బల్లు":"Showbread table", T?"యేసు జీవమైన రొట్టె":"Jesus is the Bread of Life"],
        [T?"ధూపవేదిక":"Altar of incense", T?"యేసు మన మధ్యవర్తి":"Jesus is our intercessor"],
        [T?"తెర":"The veil", T?"యేసు దేవునికి మార్గం తెరుస్తాడు":"Jesus opens the way to God"],
        [T?"కరుణాపీఠం":"Mercy seat", T?"యేసు మన ప్రాయశ్చిత్త బలి":"Jesus is our atoning sacrifice"],
        [T?"ప్రధాన యాజకుడు":"High priest", T?"యేసు మన మహా ప్రధాన యాజకుడు":"Jesus is our Great High Priest"],
        [T?"అతి పరిశుద్ధ స్థలం":"Holy of Holies", T?"యేసు మనల్ని దేవుని సన్నిధిలోకి తీసుకువెళ్తాడు":"Jesus brings us into God's presence"]])
    + REFS("Jn 1:14","Heb 10:1","Jn 1:1","Col 2:9")
  )}
  ${IMG("jesus-complete-view", T?"అరణ్య గుడారం మొత్తం దృశ్యం":"The complete tabernacle in the wilderness")}
  ${SEC("02", T?"గుడారం — దేవుని నివాస స్థలం":"The Tabernacle as God's Dwelling Place","Ex 25:8 ↔ Jn 1:14",
    P(T?"<b>OT — Ex 25:8:</b> \"నా నివాసమందిరమును వారు నిర్మింపుడి విధిగా నేను వారి నడుమ నివసించుదును.\" దేవుడు మోషేకు ఇశ్రాయేలు మధ్య నివసించడానికి గుడారాన్ని నిర్మించమని ఆజ్ఞాపించాడు."
          :"<b>OT — Exodus 25:8:</b> \"Let them make me a sanctuary; that I may dwell among them.\" God instructed Moses to construct the Tabernacle so that He could dwell among Israel.")
    + P(T?"<b>NT — Jn 1:14:</b> యేసు లోకంలోకి వచ్చి మానవుల మధ్య నివసించాడు. \"నివసించెను\"గా అనువదించబడిన గ్రీకు పదం <i>eskēnōsen</i> — గుడారం వేయడం అంటే."
          :"<b>NT — John 1:14:</b> Jesus came into the world and dwelt among humanity. The Greek word translated \"dwelt\" is <i>eskēnōsen</i> — meaning to tabernacle, or pitch a tent.")
    + UL([
        T?"OTలో దేవుడు గుడారం ద్వారా ఇశ్రాయేలు మధ్య నివసించాడు.":"In the Old Testament, God dwelt among Israel through the Tabernacle.",
        T?"NTలో దేవుడు యేసు క్రీస్తు ద్వారా మానవుల మధ్యకు వచ్చాడు.":"In the New Testament, God came among humanity through Jesus Christ.",
        T?"యేసు ద్వారా మనకు దేవునితో సహవాసం ఉంది.":"Through Jesus, we can have fellowship with God."])
    + NOTE(T?"<b>ముఖ్య సంబంధం:</b> గుడారం దేవుడు మానవులతో నివసించాలనే కోరికను వెల్లడిస్తుంది — యేసు ఆ కోరికను నెరవేరుస్తాడు."
           :"<b>Important connection:</b> The Tabernacle reveals God's desire to dwell with humanity — and Jesus brings that desire to fulfilment.")
    + REFS("Ex 25:8","Jn 1:14","Jn 2:19","Jn 2:21","Col 2:9")
    + TOPICLINK(41, T?"అంశం":"Study topic")
  )}
  ${IMG("jesus-east-gate", T?"తూర్పు తలుపు — నీల, ధూమ్ర, రక్తవర్ణ తెరలు":"The east gate — blue, purple and scarlet curtains")}
  ${SEC("03", T?"ప్రవేశ తలుపు — యేసు గుమ్మం":"The Entrance Gate — Jesus is the Door","Ex 27:16 ↔ Jn 10:9",
    P(T?"<b>OT — Ex 27:16:</b> గుడారానికి ఆవరణలోకి ఒకే ఒక్క ప్రధాన ప్రవేశం ఉంది — తూర్పు వైపున, నీలము, ధూమ్రము, రక్తవర్ణము, తెల్ల నారతో నేసిన 20 మూర్ల తెర."
          :"<b>OT — Exodus 27:16:</b> The Tabernacle had one main entrance into its courtyard — on the east, a twenty-cubit hanging of blue, purple, scarlet and fine twined linen.")
    + P(T?"<b>NT — Jn 10:9:</b> \"నేను తలుపును; నా ద్వారా లోపలికి ప్రవేశించు వాడు రక్షింపబడును.\""
          :"<b>NT — John 10:9:</b> \"I am the door: by me if any man enter in, he shall be saved.\"")
    + UL([
        T?"గుడారానికి ఒకే ప్రవేశం ఉంది.":"The Tabernacle had one entrance.",
        T?"యేసు తానే గుమ్మమని ప్రకటించాడు.":"Jesus declares Himself to be the Door.",
        T?"దేవునికి ప్రవేశం యేసు క్రీస్తు ద్వారానే.":"Access to God is through Jesus Christ."])
    + P(T?"<b>ఆధ్యాత్మిక పాఠం:</b> మానవుడు తండ్రి దగ్గరకు వచ్చే మార్గం యేసే. Jn 14:6 కూడా చదవండి."
          :"<b>Spiritual lesson:</b> Jesus is the way through whom humanity comes to the Father. Also read John 14:6.")
    + REFS("Ex 27:16","Jn 10:9","Jn 14:6","Ex 27:13")
    + TOPICLINK(8, T?"అంశం":"Study topic") + TOPICLINK(62, T?"అంశం":"Study topic")
  )}
  ${IMG("jesus-bronze-altar", T?"దహన బలిపీఠం — బలులు అర్పించబడిన చోటు":"The bronze altar of burnt offering")}
  ${SEC("04", T?"కాంస్య బలిపీఠం — యేసు దేవుని గొర్రెపిల్ల":"Bronze Altar — Jesus is the Lamb of God","Ex 27:1–8 ↔ Jn 1:29",
    P(T?"<b>OT — Ex 27:1–8:</b> కాంస్య బలిపీఠం ఆవరణలో ఉండేది. ప్రాయశ్చిత్తం కోసం దానిపై బలులు అర్పించబడేవి."
          :"<b>OT — Exodus 27:1–8:</b> The bronze altar was located in the courtyard. Sacrifices were offered upon it for atonement.")
    + UL([
        T?"<b>Jn 1:29</b> — యేసు దేవుని గొర్రెపిల్ల.":"<b>John 1:29</b> — Jesus is the Lamb of God.",
        T?"<b>Heb 9:26</b> — క్రీస్తు తన బలితో పాపాన్ని తొలగించడానికి ప్రత్యక్షమయ్యెను.":"<b>Heb 9:26</b> — Christ appeared to put away sin by the sacrifice of Himself.",
        T?"<b>1 Pet 1:18–19</b> — క్రీస్తు విలువైన రక్తం.":"<b>1 Pet 1:18–19</b> — Christ's precious blood."])
    + TABLE(T?["కాంస్య బలిపీఠం","యేసు క్రీస్తు"]:["Bronze altar","Jesus Christ"],[
        [T?"బలి జంతువులు":"Sacrificial animals", T?"దేవుని గొర్రెపిల్ల యేసు":"Jesus, the Lamb of God"],
        [T?"అర్పించిన రక్తం":"Blood offered", T?"క్రీస్తు విలువైన రక్తం":"Christ's precious blood"],
        [T?"పాపానికి ప్రాయశ్చిత్తం":"Atonement for sin", T?"క్రీస్తు ఒకేసారి అయిన బలి":"Christ's once-for-all sacrifice"],
        [T?"బలి సమర్పించబడింది":"Sacrifice presented", T?"యేసు తనను తాను అర్పించుకున్నాడు":"Jesus offered Himself"]])
    + P(T?"<b>లోతైన అర్థం:</b> బలిపీఠం పాపం తీవ్రమైనదని, దేవునితో రాజీ ప్రాయశ్చిత్తం అవసరమని గుర్తు చేస్తుంది. జంతు బలులు యేసు క్రీస్తు సంపూర్ణ బలిని ముందుగా ఊహించాయి."
          :"<b>Deep spiritual meaning:</b> The altar reminds us that sin is serious and reconciliation with God requires atonement. The animal sacrifices anticipated the perfect sacrifice of Jesus Christ.")
    + REFS("Ex 27:1","Heb 9:26","Heb 10:10","Heb 10:14","1 Pet 1:18","1 Pet 1:19","Jn 1:29","Isa 53:5","Heb 9:22")
    + TOPICLINK(42, T?"అంశం":"Study topic") + TOPICLINK(11, T?"అంశం":"Study topic")
  )}
  ${IMG("jesus-laver", T?"కాంస్య గంగాళం — కడుగుకునే నీటి గంగాళం":"The bronze laver — the washing basin")}
  ${SEC("05", T?"కాంస్య గంగాళం — యేసు మనల్ని శుద్ధి చేస్తాడు":"Bronze Laver — Jesus Cleanses Us","Ex 30:17–21 ↔ Eph 5:26",
    P(T?"<b>OT — Ex 30:17–21:</b> యాజకులు సేవ చేసే ముందు చేతులు, కాళ్లు కడుక్కునేవారు — \"తప్ప చావకుండా ఉండుటకు\" (Ex 30:21)."
          :"<b>OT — Exodus 30:17–21:</b> The priests washed their hands and feet before ministering — \"that they die not\" (Ex 30:21).")
    + UL([
        T?"<b>Jn 13:8–10</b> — యేసు తన శిష్యుల కాళ్లు కడుగుతాడు.":"<b>John 13:8–10</b> — Jesus washes His disciples' feet.",
        T?"<b>Eph 5:26</b> — వాక్యంతో నీటి స్నానం ద్వారా శుద్ధి.":"<b>Ephesians 5:26</b> — cleansing by the washing of water with the Word.",
        T?"<b>Titus 3:5</b> — పునరుత్పత్తి స్నానం.":"<b>Titus 3:5</b> — the washing of regeneration."])
    + P(T?"గంగాళం యాజక సేవకు శుద్ధి, ప్రత్యేకీకరణను సూచిస్తుంది. యేసు తన జనాన్ని శుద్ధి చేసి పవిత్రులను చేస్తాడు."
          :"The laver represents cleansing and consecration for priestly service. Jesus cleanses His people and makes them holy.")
    + NOTE(T?"<b>ఆధ్యాత్మిక పాఠం:</b> దేవుని దగ్గరకు అజాగ్రత్త మనస్సుతో రాలేము. క్రీస్తు శుద్ధి, పవిత్రత పని మనకు అవసరం."
           :"<b>Spiritual lesson:</b> We cannot approach God with a careless attitude. We need the cleansing and sanctifying work of Christ.")
    + REFS("Ex 30:17","Ex 30:18","Ex 30:21","Jn 13:8","Jn 13:10","Eph 5:26","Titus 3:5","1 Jn 1:7","1 Jn 1:9")
    + TOPICLINK(12, T?"అంశం":"Study topic") + TOPICLINK(60, T?"అంశం":"Study topic")
  )}
  ${IMG("jesus-gallery-7", T?"దీపస్తంభం — పరిశుద్ధ స్థలంలో వెలుగు":"The lampstand — light in the Holy Place")}
  ${SEC("06", T?"బంగారు దీపస్తంభం — యేసు లోక వెలుగు":"Golden Lampstand — Jesus is the Light of the World","Ex 25:31–40 ↔ Jn 8:12",
    P(T?"<b>OT — Ex 25:31–40:</b> బంగారు దీపస్తంభం పరిశుద్ధ స్థలంలో వెలుగు ఇచ్చింది."
          :"<b>OT — Exodus 25:31–40:</b> The golden lampstand provided light inside the Holy Place.")
    + P(T?"<b>NT — Jn 8:12:</b> \"నేను లోక వెలుగును.\""
          :"<b>NT — John 8:12:</b> \"I am the light of the world.\"")
    + UL([
        T?"దీపస్తంభం గుడారం లోపల వెలుగు ఇచ్చింది.":"The lampstand gave light inside the Tabernacle.",
        T?"యేసు లోకానికి ఆధ్యాత్మిక వెలుగు ఇస్తాడు.":"Jesus gives spiritual light to the world.",
        T?"దీపస్తంభం వెలుగు నిరంతరం కాపాడబడింది.":"The lampstand's light was continually maintained.",
        T?"యేసు ఆధ్యాత్మిక వెలుగుకు నిత్య మూలం.":"Jesus is the everlasting source of spiritual light."])
    + REFS("Ex 25:31","Ex 25:37","Lev 24:2","Lev 24:5","Jn 8:12","Rev 1:12","Rev 1:13","Rev 1:20")
    + TOPICLINK(13, T?"అంశం":"Study topic")
  )}
  ${IMG("jesus-gallery-6", T?"సన్నిధి రొట్టెల బల్లు — పన్నెండు రొట్టెలు":"The showbread table — twelve loaves before the LORD")}
  ${SEC("07", T?"రొట్టెల బల్లు, ధూపవేదిక, తెర, కరుణాపీఠం":"Showbread, Incense Altar, Veil and Mercy Seat — in Christ","the inner furnishings",
    UL([
      T?"<b>రొట్టెల బల్లు</b> — పన్నెండు రొట్టెలు ఎప్పుడూ దేవుని ముందు (Ex 25:30; Lev 24:5–8). <b>క్రీస్తు:</b> యేసు జీవమైన రొట్టె (Jn 6:35); మనుష్యుడు దేవుని మాటతో జీవిస్తాడు (Mt 4:4)."
      :"<b>Table of Showbread</b> — twelve loaves always before God (Ex 25:30; Lev 24:5–8). <b>In Christ:</b> Jesus is the Bread of Life (Jn 6:35); man lives by every word of God (Mt 4:4).",
      T?"<b>ధూపవేదిక</b> — ప్రతి ఉదయం, సాయంత్రం సుగంధ ధూపం (Ex 30:7). <b>క్రీస్తు:</b> ప్రార్థన ధూపం మాదిరి (Ps 141:2); పరిశుద్ధుల ప్రార్థనలు ధూపంతో (Rev 5:8; 8:3–4); యేసు మన కొరకు ప్రార్థించువాడు (Heb 7:25; Rom 8:34)."
      :"<b>Altar of Incense</b> — sweet incense morning and evening (Ex 30:7). <b>In Christ:</b> prayer compared with incense (Ps 141:2); the saints' prayers with incense (Rev 5:8; 8:3–4); Jesus intercedes for us (Heb 7:25; Rom 8:34).",
      T?"<b>తెర</b> — పరిశుద్ధ స్థలాన్ని అతి పరిశుద్ధ స్థలం నుండి వేరుచేసింది. <b>క్రీస్తు:</b> యేసు మరణించినప్పుడు తెర పైనుండి క్రిందివరకు చిరిగిపోయింది (Mt 27:51; Mk 15:38) — దేవుని సన్నిధికి కొత్త, జీవమైన మార్గం (Heb 10:19–20)."
      :"<b>The Veil</b> — separated the Holy Place from the Most Holy Place. <b>In Christ:</b> when Jesus died the veil was torn from top to bottom (Mt 27:51; Mk 15:38) — a new and living way into God's presence (Heb 10:19–20).",
      T?"<b>మందసం, కరుణాపీఠం</b> — కరుణాపీఠంపై రక్తం చల్లబడింది (Lev 16:14). <b>క్రీస్తు:</b> దేవుడు యేసును ప్రాయశ్చిత్త పీఠంగా ఉంచెను (Rom 3:25); క్రీస్తు తన రక్తంతో ఒకసారి ప్రవేశించి నిత్య విమోచన పొందెను (Heb 9:12)."
      :"<b>Ark and Mercy Seat</b> — blood was sprinkled on the mercy seat (Lev 16:14). <b>In Christ:</b> God set forth Jesus as a propitiation (Rom 3:25); Christ entered once by His own blood, obtaining eternal redemption (Heb 9:12)."])
    + REFS("Ex 25:30","Lev 24:5","Lev 24:6","Jn 6:35","Mt 4:4","Ex 30:1","Ex 30:7","Ps 141:2","Rev 5:8","Heb 7:25","Rom 8:34","Mt 27:51","Mk 15:38","Heb 10:19","Heb 10:20","Lev 16:14","Rom 3:25","Heb 9:12")
    + TOPICLINK(14, T?"అంశం":"Study topic") + TOPICLINK(15, T?"అంశం":"Study topic") + TOPICLINK(45, T?"అంశం":"Study topic") + TOPICLINK(43, T?"అంశం":"Study topic")
  )}
  ${SEC("08", T?"ప్రధాన యాజకుడు, అతి పరిశుద్ధ స్థలం — క్రీస్తులో":"High Priest and the Holy of Holies — in Christ","Heb 4–10",
    P(T?"<b>OT:</b> ప్రధాన యాజకుడు సంవత్సరానికి ఒకసారి రక్తంతో అతి పరిశుద్ధ స్థలంలోకి ప్రవేశించేవాడు (Lev 16; Heb 9:7). <b>NT:</b> యేసు పరలోకంలోకి ప్రవేశించి దేవుని సన్నిధిలో మన కొరకు ప్రత్యక్షమగుచున్నాడు (Heb 9:24); ఆయన మారని యాజకత్వంతో మనల్ని పూర్తిగా రక్షింపగలడు (Heb 7:24–25)."
          :"<b>OT:</b> the high priest entered the Most Holy Place once a year with blood (Lev 16; Heb 9:7). <b>NT:</b> Jesus entered heaven itself to appear in the presence of God for us (Heb 9:24); with an unchangeable priesthood He is able to save to the uttermost (Heb 7:24–25).")
    + NOTE(T?"<b>సందేశం:</b> గుడారంలోని ప్రతి భాగం యేసు క్రీస్తును సూచిస్తుంది — నీడ వాస్తవికతలో సంపూర్ణమవుతుంది."
           :"<b>Message:</b> Every part of the Tabernacle points to Jesus Christ — the shadow is completed in the reality.")
    + REFS("Lev 16:2","Heb 9:7","Heb 9:24","Heb 7:24","Heb 7:25","Heb 4:14","Heb 4:16","Heb 6:20","Heb 9:12","Heb 9:26","Heb 9:28","Heb 10:1","Heb 10:10")
    + `<button class="chip gold" data-go="study-heavenly" style="margin:4px 6px 4px 0">${T?"పరలోక మాదిరి అధ్యయనం →":"Heavenly Pattern study →"}</button>` + TOPICLINK(46, T?"అంశం":"Study topic") + TOPICLINK(73, T?"అంశం":"Study topic")
  )}
  <div style="border-top:1px solid var(--line,rgba(143,180,255,.18));padding-top:18px;color:var(--muted,#b9cbf0);font-size:15px;margin-top:10px">
    ${T?"పైనున్న వచనాలపై కర్సర్ పెడితే వాక్యాలు కనిపిస్తాయి.":"Hover any reference above to read the verse. Difficult words elsewhere are clickable."}
  </div>
  </div>`;
}

/* ------------------------------------------------------------
   4. ROUTER — intercept #study-* (same pattern as enhance.js #history)
   ------------------------------------------------------------ */
const ROUTES = {
  "study-heavenly": studyHeavenly,
  "study-eden": studyEden,
  "study-jesus": studyJesus
};
window.STUDY_ROUTES = ROUTES;   /* exposed for the additive content module */
function studiesRouter(){
  const h = location.hash.slice(1);
  const view = ROUTES[h];
  if (!view) return;
  const app = document.getElementById("app");
  if (!app) return;
  try{ if (typeof unmount3D === "function") unmount3D(); }catch(e){}
  app.innerHTML = view();
  app.dataset.study = h;
  window.scrollTo(0,0);
  try { if (window.ENH && ENH.bindEnh) ENH.bindEnh(); else if (typeof bindEnh === "function") bindEnh(); }catch(e){}
}
window.addEventListener("hashchange", ()=> setTimeout(studiesRouter, 5), false);
document.addEventListener("DOMContentLoaded", ()=> setTimeout(studiesRouter, 80));
setTimeout(studiesRouter, 120);
/* defer to the single site router: it draws the one page and sets dataset.study,
   so this check simply passes through instead of redrawing. */
const _srStudiesRouter = studiesRouter;
studiesRouter = function(){
  const a = document.getElementById("app");
  const h = location.hash.slice(1);
  if (a && (h in ROUTES) && a.dataset.study === h) return;
  return _srStudiesRouter.apply(this, arguments);
};
// late safety net — if the site's render() re-runs (e.g. language switch), re-apply
(function(){
  let lastLang = (typeof LANG !== "undefined" ? LANG : "en");
  setInterval(()=>{
    const h = location.hash.slice(1);
    if (h in ROUTES){
      const app = document.getElementById("app");
      if (app && app.dataset.study !== h) setTimeout(studiesRouter, 20);
    }
    const lang = (typeof LANG !== "undefined" ? LANG : "en");
    if (lang !== lastLang){ lastLang = lang; setTimeout(()=>{ refreshStudiesNavButtons(); }, 30); }
  }, 1000);
})();

/* ------------------------------------------------------------
   5. NAV BUTTONS — three study tabs in the header nav
   ------------------------------------------------------------ */
function addStudiesNavButtons(){
  const nav = document.querySelector("header.bar nav.nav");
  if (!nav || document.getElementById("studies-nav-1")) return;
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const defs = [
    ["studies-nav-1","study-heavenly", T?"పరలోక మాదిరి":"Heavenly Pattern"],
    ["studies-nav-2","study-eden",     T?"ఏదేను":"Eden"],
    ["studies-nav-3","study-jesus",    T?"యేసు":"Jesus"]
  ];
  const before = nav.querySelector(".ref-mini");
  defs.forEach(d=>{
    const b = document.createElement("button");
    b.id = d[0];
    b.textContent = d[2];
    b.onclick = ()=>{ location.hash = d[1]; };
    nav.insertBefore(b, before);
  });
}
function refreshStudiesNavButtons(){
  const T = (typeof LANG !== "undefined" && LANG === "te");
  const map = {"studies-nav-1":T?"పరలోక మాదిరి":"Heavenly Pattern",
               "studies-nav-2":T?"ఏదేను":"Eden",
               "studies-nav-3":T?"యేసు":"Jesus"};
  for (const id in map){ const b = document.getElementById(id); if (b) b.textContent = map[id]; }
}
window.addEventListener("hashchange", ()=> setTimeout(()=>{ addStudiesNavButtons(); refreshStudiesNavButtons(); }, 60));
function studiesBoot(){ addStudiesNavButtons(); refreshStudiesNavButtons(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ()=> setTimeout(studiesBoot, 60));
else setTimeout(studiesBoot, 60);
setTimeout(studiesBoot, 500);
})();
