/* =========================================================
   Padelizm — ölçüm, bülten ve satış ortaklığı (affiliate)
   Ayarlar ayarlar.js dosyasında; bu dosyayı değiştirmen gerekmez.
   ========================================================= */
(() => {
  const C = window.PADELIZM || {};
  const DISCLOSURE = "Bu sayfadaki bazı ürün bağlantıları satış ortaklığı bağlantısıdır. Bu bağlantılardan alışveriş yaparsan Padelizm küçük bir komisyon kazanabilir; ödediğin fiyat değişmez.";

  /* ---------- Google Analytics 4 ---------- */
  const isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (C.ga4 && /^G-[A-Z0-9]+$/.test(C.ga4) && !isLocal) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + C.ga4;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", C.ga4);
  }
  const track = (name, params = {}) => { if (typeof window.gtag === "function") window.gtag("event", name, params); };

  /* ---------- Affiliate linkleri ---------- */
  const affFor = href => (C.links && C.links[href]) || "";
  const finderUrl = (brand, model) => (C.finder && C.finder[brand + " " + model]) || "";
  const markAff = a => {
    a.dataset.aff = "1";
    const rel = new Set((a.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
    ["sponsored", "noopener"].forEach(r => rel.add(r));
    a.setAttribute("rel", [...rel].join(" "));
  };

  // Rehber sayfalarındaki üretici linklerini, ayarlanmışsa affiliate linkiyle değiştir
  let swapped = 0;
  document.querySelectorAll('a[href^="http"]').forEach(a => {
    const url = affFor(a.getAttribute("href"));
    if (!url) return;
    a.dataset.orig = a.getAttribute("href");
    a.setAttribute("href", url);
    markAff(a);
    swapped++;
  });
  if (swapped) {
    document.querySelectorAll(".kime__note:not(.kime__note--top)").forEach(n => {
      n.textContent = n.textContent.replace("Bağlantılar üreticinin sayfasına gider", "Bağlantılar üreticinin ya da satıcının sayfasına gider");
    });
    const notes = document.querySelectorAll(".kime__note:not(.kime__note--top)");
    const last = notes[notes.length - 1];
    if (last) {
      const p = document.createElement("p");
      p.className = "kime__note aff-note";
      p.textContent = DISCLOSURE;
      last.after(p);
    }
  }

  /* ---------- Dış link tıklamalarını ölç ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!a || a.host === location.host) return;
    track("urun_tiklama", {
      urun: (a.querySelector(".pick__model") ? (a.querySelector(".pick__brand").textContent + " " + a.querySelector(".pick__model").textContent) : a.textContent).replace(/\s+/g, " ").replace("↗", "").trim().slice(0, 100),
      hedef: a.dataset.orig || a.href,
      affiliate: a.dataset.aff === "1" ? "evet" : "hayir",
      kaynak: a.classList.contains("pick") ? "raket_testi" : "rehber"
    });
  }, true);

  /* ---------- Bülten ---------- */
  const subscribe = email => {
    const n = C.newsletter || {};
    if (!n.endpoint || !n.emailField) return Promise.resolve(false);
    const body = new URLSearchParams();
    body.append(n.emailField, email);
    // no-cors: servis cevabını okuyamayız ama kayıt gider (MailerLite ve Google Form ile çalışır)
    return fetch(n.endpoint, { method: "POST", mode: "no-cors", body })
      .then(() => { track("bulten_kayit"); return true; });
  };

  window.Padelizm = { track, finderUrl, markAff, subscribe, DISCLOSURE };
})();
