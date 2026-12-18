/* =========================================================
   Padelizm — ölçüm, bülten ve satış ortaklığı (affiliate)
   Ayarlar ayarlar.js dosyasında; bu dosyayı değiştirmen gerekmez.
   ========================================================= */
(() => {
  const C = window.PADELIZM || {};
  const DISCLOSURE = "Bu sayfadaki bazı ürün bağlantıları satış ortaklığı bağlantısıdır. Bu bağlantılardan alışveriş yaparsan Padelizm küçük bir komisyon kazanabilir; ödediğin fiyat değişmez.";

  /* ---------- Çerez onayı (KVKK) + Google Analytics 4 ----------
     Analytics yalnızca ziyaretçi "Kabul et" derse yüklenir.
     Tercih tarayıcıda saklanır; gizlilik sayfasından değiştirilebilir. */
  const isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const KEY = "padelizm-cerez";
  const getConsent = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const setConsent = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const hasGa = !!(C.ga4 && /^G-[A-Z0-9]+$/.test(C.ga4));
  let gaLoaded = false;
  const loadGa = () => {
    if (gaLoaded || !hasGa || isLocal) return;
    gaLoaded = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + C.ga4;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", C.ga4);
  };
  // Gizlilik sayfasına göreli yol (ana sayfa ya da iki seviye alt klasör)
  const root = document.querySelector('link[rel="stylesheet"][href*="styles.css"]');
  const base = root ? root.getAttribute("href").replace(/styles\.css(\?.*)?$/, "") : "";
  const showBanner = () => {
    if (document.getElementById("cerez")) return;
    const box = document.createElement("div");
    box.className = "cerez"; box.id = "cerez";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Çerez tercihi");
    box.innerHTML = `<p>Siteyi nasıl kullandığını anlamak için, onay verirsen Google Analytics çerezlerini kullanıyoruz. Reddedersen site aynı şekilde çalışır. <a href="${base}gizlilik/">Ayrıntılar</a></p>
      <div class="cerez__btns"><button type="button" class="quiet-link" data-c="red">Reddet</button><button type="button" class="button button--sm" data-c="kabul">Kabul et</button></div>`;
    box.addEventListener("click", e => {
      const v = e.target.closest("button") && e.target.closest("button").dataset.c;
      if (!v) return;
      setConsent(v); box.remove();
      if (v === "kabul") loadGa();
    });
    document.body.appendChild(box);
  };
  if (hasGa) {
    const c = getConsent();
    if (c === "kabul") loadGa();
    else if (c !== "red") showBanner();
  }
  // Gizlilik sayfasındaki "tercihini değiştir" düğmesi
  document.querySelectorAll("[data-cerez-ayar]").forEach(b => b.addEventListener("click", () => {
    if (getConsent() === "kabul" && gaLoaded) {
      // Kabulden vazgeçince GA çerezlerini sil ve sayfayı yenile
      setConsent("red");
      document.cookie.split(";").map(c => c.split("=")[0].trim()).filter(n => /^_ga/.test(n)).forEach(n => {
        const h = location.hostname.replace(/^www\./, "");
        ["", "; domain=" + h, "; domain=." + h].forEach(d => { document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d; });
      });
      location.reload();
      return;
    }
    try { localStorage.removeItem(KEY); } catch (e) {}
    showBanner();
  }));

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
    if (/mailerlite\.com/.test(n.endpoint)) { body.append("ml-submit", "1"); body.append("anticsrf", "true"); }
    // MailerLite CORS'a izin veriyor: cevabı okuyup hatayı ziyaretçiye gösteriyoruz.
    // Google Form CORS vermez; onun için no-cors ile gönderip başarılı sayıyoruz.
    if (/mailerlite\.com/.test(n.endpoint)) {
      return fetch(n.endpoint, { method: "POST", body, redirect: "error" })
        .then(r => r.json())
        .then(j => {
          if (!j || !j.success) throw new Error((j && j.errors && JSON.stringify(j.errors)) || "MailerLite hatası");
          track("bulten_kayit"); return true;
        });
    }
    return fetch(n.endpoint, { method: "POST", mode: "no-cors", body })
      .then(() => { track("bulten_kayit"); return true; });
  };

  window.Padelizm = { track, finderUrl, markAff, subscribe, DISCLOSURE };
})();
