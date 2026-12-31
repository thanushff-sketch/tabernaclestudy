/* ============================================================
   TABERNACLE STUDY — TABERNACLE IN THE HUMAN BODY MODULE (additive)
   Adds #study-body study: The Tabernacle in the Human Body
   ============================================================ */
(function(){
  "use strict";
  if (typeof window.TABERNACLE_BODY !== "undefined") return;
  window.TABERNACLE_BODY = true;

  const T = () => (typeof LANG !== "undefined" && LANG === "te");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));

  const studyBody = () => {
    const isTe = T();
    return `<div class="wrap">
      <div class="view-head">
        <h1>${isTe?"మానవ దేహంలో గుడారం":"The Tabernacle in the Human Body"}</h1>
        <div class="te">${isTe?"పవిత్రత, దేవుని సన్నిధి — బైబిలు సత్యం":"Holiness, God's presence — a biblical truth"}</div>
      </div>

      <div class="acc" open>
        <summary><b>${isTe?"గుడారం — మానవ దేహం":"The Tabernacle and the Human Body"}</b></summary>
        <div class="body">
          <p>${isTe?"బైబిలు బోధనల ప్రకారం, గుడారం దేవుని సన్నిధి నివాసం. 1 కోరింథీయులకు 6:19 ప్రకారం, మన శరీరం పరిశుద్ధాత్మ మందిరం. గుడారంలోని బయటి ఆవరణ, పరిశుద్ధ స్థలం, అతి పరిశుద్ధ స్థలాలు మానవ దేహం, ప్రాణం, ఆత్మకు చిహ్నాలుగా పరిగణించబడతాయి."
                 :"According to biblical teachings, the Tabernacle was the dwelling place of God's presence. As stated in 1 Corinthians 6:19, our body is the temple of the Holy Spirit. The three divisions of the Tabernacle — the Outer Court, the Holy Place, and the Most Holy Place — are often understood as symbolic reflections of the human spirit, soul, and body."}</p>
        </div>
      </div>

      <div style="margin:20px 0">
        <h3>${isTe?"దేవుని ఆలయం":"The Temple of God"}</h3>
        <ul>
          <li>${isTe?"1 కోరింథీయులకు 3:16 — మీరు దేవుని మందిరమని తెలియక యున్నారా?":"1 Corinthians 3:16 — Do you not know that you are God's temple?"}</li>
          <li>${isTe?"1 కోరింథీయులకు 6:19 — మీ శరీరం పరిశుద్ధాత్మ మందిరం.":"1 Corinthians 6:19 — Your body is a temple of the Holy Spirit."}</li>
          <li>${isTe?"2 కోరింథీయులకు 5:1 — మన శరీర రూపం ఒక గుడారం వంటిది.":"2 Corinthians 5:1 — Our earthly body is like a tent."}</li>
        </ul>
      </div>
    </div>`;
  };

  window.STUDY_ROUTES["study-body"] = studyBody;

  /* update nav */
  function addNav() {
    const nav = document.querySelector("header.bar nav.nav");
    if (!nav || document.getElementById("studies-nav-4")) return;
    const te = T();
    const b = document.createElement("button");
    b.id = "studies-nav-4";
    b.textContent = te ? "మానవ దేహం" : "Human Body";
    b.onclick = () => { location.hash = "study-body"; };
    nav.insertBefore(b, nav.querySelector(".ref-mini"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addNav);
  else addNav();
})();
