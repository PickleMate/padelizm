/* =========================================================
   Padelizm — etkileşimler
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Yerel önizleme: file:// için klasör linklerine index.html ekle ---------- */
  if (location.protocol === "file:") {
    $$('a[href^="rehberler/"], a[href^="hikayeler/"]').forEach(a => a.setAttribute("href", a.getAttribute("href").replace(/\/$/, "/index.html")));
  }

  /* ---------- Mobil menü ---------- */
  const burger = $("#burger"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Aktif menü ---------- */
  const links = $$('.nav a[href^="#"]:not(.button)');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("is-current", l.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(l => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });

  /* ---------- Kaydırınca belirme ---------- */
  const rev = $$(".head, .pillar, .finder, .article, .story, .game, .news, .manifesto blockquote");
  rev.forEach(el => el.classList.add("reveal"));
  const ro = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); }
  }), { threshold: .1 });
  rev.forEach(el => ro.observe(el));

  /* =========================================================
     RAKET BULUCU
     ========================================================= */
  const SHAPES = {
    round: {
      title: "Yuvarlak raket",
      text: "Denge noktası sapa yakın, tatlı bölge geniş. Hata payı düşük, kontrolü kolay ve kola daha az yük bindirir. Yeni başlayanlar ve savunmacı oyuncular için en güvenli seçim.",
      specs: [["Kontrol", "Yüksek"], ["Güç", "Orta"], ["Denge", "Düşük"], ["Seviye", "Başlangıç–Orta"]],
      path: "M60 8 C100 8 112 40 112 66 C112 98 92 118 60 118 C28 118 8 98 8 66 C8 40 20 8 60 8 Z"
      ,picks: [
        { b: "Nox", m: "ML10 Pro Cup", d: "Yılların klasik kontrol raketi; geniş tatlı bölge, yumuşak his." },
        { b: "Adidas", m: "Adipower CTRL", d: "Adidas'ın kontrol odaklı yuvarlak modeli; hassas yerleştirme için." },
        { b: "Babolat", m: "Contact", d: "Hafif ve affedici; padel'e yeni başlayanlar için." }
      ]
    },
    tear: {
      title: "Damla raket",
      text: "Güç ve kontrol arasında dengeli. Denge noktası ortada; hem file önünde hem arka alanda rahat. Oyununu geliştiren, her iki tarafı da seven oyuncular için ideal.",
      specs: [["Kontrol", "Orta"], ["Güç", "Orta–Yüksek"], ["Denge", "Orta"], ["Seviye", "Orta–İleri"]],
      path: "M60 4 C96 4 110 34 108 62 C106 92 84 120 60 120 C36 120 14 92 12 62 C10 34 24 4 60 4 Z"
      ,picks: [
        { b: "Nox", m: "AT10 Genius", d: "Agustín Tapia'nın raket serisi; güç ve kontrolü dengeler." },
        { b: "Babolat", m: "Air Viper", d: "Technical Viper'ın daha hafif ve çevik, dengeli kardeşi." },
        { b: "Bullpadel", m: "Neuron", d: "Her bölgede rahat, çok yönlü bir damla raket." }
      ]
    },
    diamond: {
      title: "Elmas raket",
      text: "Denge noktası başa yakın; smaçlarda maksimum güç verir. Tatlı bölge daha küçük ve üst tarafta, bu yüzden teknik isteyen bir raket. File önünde agresif oynayan ileri seviye oyuncular için.",
      specs: [["Kontrol", "Düşük"], ["Güç", "Çok yüksek"], ["Denge", "Yüksek"], ["Seviye", "İleri"]],
      path: "M60 2 L106 40 C110 60 96 96 70 120 L50 120 C24 96 10 60 14 40 Z"
      ,picks: [
        { b: "Adidas", m: "Metalbone", d: "Ale Galán'ın raket serisi; smaçlarda patlayıcı güç." },
        { b: "Babolat", m: "Technical Viper", d: "Juan Lebrón'un raket serisi; sert ve agresif oyun için." },
        { b: "Bullpadel", m: "Vertex 04", d: "Bullpadel'in güç odaklı amiral gemisi elmas modeli." }
      ]
    }
  };
  const answers = [];
  const qs = $$(".q"), bar = $("#finderBar");
  const showQ = i => { qs.forEach((q, n) => q.classList.toggle("is-active", n === i)); bar.style.width = (i / qs.length * 100) + "%"; };

  $$(".opts button").forEach(b => b.addEventListener("click", () => {
    const i = +b.closest(".q").dataset.q;
    answers[i] = b.dataset.v;
    if (i < qs.length - 1) return showQ(i + 1);
    // En çok seçilen şekli bul; eşitlikte 3. soru (öncelik) belirler
    const c = answers.reduce((m, v) => (m[v] = (m[v] || 0) + 1, m), {});
    let best = answers[2];
    for (const k in c) if (c[k] > c[best]) best = k;
    showResult(best);
  }));

  function showResult(key) {
    const s = SHAPES[key];
    qs.forEach(q => q.classList.remove("is-active"));
    bar.style.width = "100%";
    $("#resultTitle").textContent = s.title;
    $("#resultText").textContent = s.text;
    $("#resultSpecs").innerHTML = s.specs.map(([k, v]) => `<li>${k}<b>${v}</b></li>`).join("");
    const holes = [];
    for (let y = 36; y < 104; y += 13) for (let x = 30; x <= 90; x += 13) {
      const dx = (x - 60) / 44, dy = (y - 66) / 52;
      if (dx * dx + dy * dy < .75) holes.push(`<circle cx="${x}" cy="${y}" r="2.6" fill="#F6F2E9"/>`);
    }
    $("#resultShape").innerHTML =
      `<rect x="52" y="116" width="16" height="50" rx="4" fill="#25231F"/>
       <path d="${s.path}" fill="#25231F"/>
       <path d="${s.path}" fill="none" stroke="#E7652B" stroke-width="4"/>${holes.join("")}`;
    // Affiliate linkleri ayarlar.js > finder içinden gelir; boşsa Google Alışveriş araması
    const P = window.Padelizm || {};
    let anyAff = false;
    $("#resultPicks").innerHTML = s.picks.map(p => {
      const aff = P.finderUrl ? P.finderUrl(p.b, p.m) : "";
      if (aff) anyAff = true;
      const url = aff || "https://www.google.com/search?tbm=shop&q=" + encodeURIComponent(p.b + " " + p.m + " padel raketi");
      return `<a class="pick" href="${url}" target="_blank" rel="${aff ? "sponsored noopener" : "noopener"}"${aff ? ' data-aff="1"' : ""}>
        <span class="pick__brand" lang="en">${p.b}</span>
        <b class="pick__model">${p.m}</b>
        <span class="pick__desc">${p.d}</span>
        <span class="pick__cta">Fiyatları gör <i>↗</i></span>
      </a>`;
    }).join("");
    const affNote = $("#picksAff");
    if (affNote) { affNote.hidden = !anyAff; affNote.textContent = anyAff ? P.DISCLOSURE : ""; }
    $("#finderResult").hidden = false;
    if (P.track) P.track("raket_testi_sonuc", { sekil: key });
  }
  $("#finderReset").addEventListener("click", () => {
    answers.length = 0; $("#finderResult").hidden = true; showQ(0);
  });
  showQ(0);

  /* ---------- Rehber filtresi ---------- */
  $("#gearFilter").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", e.currentTarget).forEach(x => x.classList.toggle("is-active", x === b));
    $$("#gearList .article").forEach(a => a.classList.toggle("is-hidden", b.dataset.f !== "all" && a.dataset.cat !== b.dataset.f));
  });

  /* =========================================================
     KORT KEŞFİ
     İzmir verisi Google Haritalar kayıtlarından derlendi (Aralık 2026).
     Puan ve saatler değişebilir; düzenli olarak güncelleyin.
     t: "kapali" | "acik" | "ikisi" | null (bilinmiyor)
     ========================================================= */
  const COURTS = {
    izmir: [
      { n: "Orange Padel Club Westpark", d: "Bayraklı", r: 4.9, cat: "Spor kulübü", t: "kapali",
        addr: "Refik Şevket İnce Mah., 2148. Sk. No:9/4, Bayraklı/İzmir", h: "Her gün 08:00 – 00:00",
        info: "Westpark Outlet bünyesinde 7 kapalı kort; soyunma odası, duş ve kafe var.",
        p: "Kişi başı 900 TL / saat", web: "https://www.orangepadel.club/rezervasyon" },
      { n: "Parla Padel Fabrika", d: "Bornova", r: 4.5, cat: "Padel kulübü", t: null,
        addr: "Kazımdirik Mah., Sanayi Cd. No:23, Bornova/İzmir", h: "Her gün 07:00 – 23:30",
        info: "Bornova Kazımdirik'te merkezi konumda bir tesis." },
      { n: "Padel Zone Social Club", d: "Karşıyaka", r: 4.6, cat: "Spor kulübü", t: "acik",
        addr: "Yalı Mah., 6496. Sk., Karşıyaka/İzmir", h: "Her gün 08:00 – 00:00",
        info: "Aydınlatmalı açık kortlar ve sosyal alanlar; ulaşımı kolay bir noktada." },
      { n: "Bostanlı Padel Kortları", d: "Karşıyaka", r: null, cat: "Belediye tesisi", t: "acik",
        addr: "Bostanlı, Yasemin Kafe yanı, Karşıyaka/İzmir", h: "Her gün 08:00 – 22:00",
        info: "Büyükşehir Belediyesi'nin 20 Aralık 2026'da açtığı 2 aydınlatmalı kort.",
        p: "Kişi başı 200 TL / saat", tel: "0232 294 21 72", web: "https://spor.izmir.bel.tr" },
      { n: "Area Padel Club", d: "Çiğli", r: 5.0, cat: "Padel kulübü", t: null,
        addr: "Atatürk OSB, 10015. Sk. No:10, Çiğli/İzmir", h: "Her gün 07:00 – 00:00",
        info: "Atatürk Organize Sanayi Bölgesi içinde hizmet veriyor." },
      { n: "Campus Padel & Pickleball Club", d: "Buca", r: 4.9, cat: "Spor kulübü", t: null,
        addr: "Aydoğdu Mah., 1267/1 Sk. No:4, Buca/İzmir", h: "Pzt 09:00 – 22:30 · Sal–Paz 09:00 – 23:30",
        info: "Tınaztepe Üniversitesi kampüsünde; padel ve pickleball kortları bir arada." },
      { n: "Pine Padel Club", d: "Buca", r: 4.9, cat: "Padel kulübü", t: "ikisi",
        addr: "Zafer Mah., Atatürk Cd. No:196, Buca/İzmir", h: "Her gün 07:00 – 00:00",
        info: "Kaynaklar yolunda doğayla iç içe; açık ve kapalı kort seçenekleri var.",
        tel: "0551 272 87 77" },
      { n: "Padel Empire Sports Club", d: "Güzelbahçe", r: 4.9, cat: "Spor kulübü", t: null,
        addr: "Kahramandere Mah., 747. Sk. No:26, Güzelbahçe/İzmir", h: "Her gün 07:00 – 23:00",
        info: "Kahramandere'de modern bir raket sporları kulübü." },
      { n: "Mavi Ege Tennis & Padel", d: "Güzelbahçe", r: 4.5, cat: "Spor tesisi", t: null,
        addr: "Kahramandere Mah., 747. Sk. No:29, Güzelbahçe/İzmir", h: null,
        info: "Tenis ve padel kortlarıyla hizmet veren bir tesis." },
      { n: "Orange Padel Club Urla", d: "Urla", r: 4.6, cat: "Spor kulübü", t: "acik",
        addr: "Atatürk Mah., 2190. Sk. No:2A, Urla/İzmir", h: "Her gün 08:00 – 00:00",
        info: "Göztepe Yelken tesislerinde, denize yakın 3 açık kort.",
        p: "Kişi başı 750 TL / saat", web: "https://www.orangepadel.club/rezervasyon" },
      { n: "Urlamor Padel Club", d: "Urla", r: 5.0, cat: "Padel kulübü", t: null,
        addr: "Şavkar, Sefa Sk. No:13, Urla/İzmir", h: "Her gün 07:00 – 02:00",
        info: "Gece geç saatlere kadar açık." },
      { n: "Bom Padel Club", d: "Urla", r: 5.0, cat: "Padel kulübü", t: null,
        addr: "Rüstem Mah., Çiçek Sk., Urla/İzmir", h: "Her gün 09:00 – 00:00",
        info: "Urla Rüstem Mahallesi'nde." },
      { n: "Alfie The Padel Çeşme", d: "Çeşme", r: 5.0, cat: "Padel kulübü", t: null,
        addr: "16 Eylül Mah., 3317. Sk. No:4, Çeşme/İzmir", h: "Her gün 07:00 – 23:00",
        info: "Çeşme merkezde butik bir padel kulübü." },
      { n: "Çeşme Batı Padel", d: "Çeşme", r: 5.0, cat: "Padel kortu", t: null,
        addr: "Altınyunus Mah., 3215. Sk., Çeşme/İzmir", h: "24 saat açık",
        info: "Altınyunus bölgesinde 24 saat açık olarak listeleniyor." },
      { n: "Prime Padel & Sports Club", d: "Çeşme", r: 4.4, cat: "Spor kulübü", t: null,
        addr: "Liman Mevkii, Alaçatı Mah. No:11, Çark Plajı, Çeşme/İzmir", h: "Her gün 07:00 – 02:00",
        info: "Alaçatı Beach Resort & Spa bünyesinde, Çark Plajı'nda." },
      { n: "Padel Kortu (Musalla)", d: "Çeşme", r: 5.0, cat: "Spor salonu", t: null,
        addr: "Musalla Mah., 1034. Sk. No:29, Çeşme/İzmir", h: null,
        info: "Çeşme Musalla Mahallesi'nde bir kort noktası." }
    ],
    istanbul: [], ankara: [], antalya: []
  };
  // Ayrıntılı bilgisi henüz olmayan ek noktalar
  const OTHERS = {
    izmir: [
      { n: "Mistral Carrera Fitness & Spa", d: "Bayraklı", txt: "Açık padel kortu" },
      { n: "CNC Padel", d: "Karşıyaka", txt: "Mavişehir" },
      { n: "Swiss Padel", d: "Konak", txt: "Swissôtel Büyük Efes, Alsancak · dışarıdan katılıma açık" },
      { n: "Alaçatı Padel Club", d: "Çeşme", txt: "Alaçatı · açık kortlar" },
      { n: "Tiebreakers Tennis & Padel Club", d: "Çeşme", txt: "Tenis & padel" },
      { n: "Prime Padel @ OM Paparazzi", d: "Çeşme", txt: "Yaz sezonunda aktif" },
      { n: "Hiddenbay Teos Hotel", d: "Seferihisar", txt: "Sığacık · otel bünyesinde açık kort" }
    ]
  };
  const CITY = { izmir: "İzmir", istanbul: "İstanbul", ankara: "Ankara", antalya: "Antalya" };
  const TYPE = { kapali: "Kapalı kort", acik: "Açık kort", ikisi: "Açık + kapalı" };
  const courtState = { city: "izmir", f: "all", d: "all" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mapUrl = c => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.n + ", " + c.addr);
  const typeOk = c => courtState.f === "all" || c.t === courtState.f || c.t === "ikisi";

  function renderDistricts() {
    const all = [...COURTS[courtState.city], ...(OTHERS[courtState.city] || [])];
    const ds = [...new Set(all.map(c => c.d))];
    const el = $("#districts");
    el.hidden = ds.length < 2;
    el.innerHTML = ["all", ...ds].map(d =>
      `<button class="${d === courtState.d ? "is-active" : ""}" data-d="${esc(d)}">${d === "all" ? "Tüm ilçeler" : esc(d)}</button>`).join("");
  }

  function renderCourts() {
    const src = COURTS[courtState.city];
    const list = src.filter(c => (courtState.d === "all" || c.d === courtState.d) && typeOk(c));
    const others = (OTHERS[courtState.city] || []).filter(o => courtState.d === "all" || o.d === courtState.d);

    if (!src.length) {
      $("#courtCount").textContent = "";
      $("#courtList").innerHTML = `<div class="soon"><span class="no">Çok yakında</span><h3>${CITY[courtState.city]} kort rehberi hazırlanıyor.</h3><p>Bu şehirdeki kulüpleri derliyoruz. Yayına girdiğinde haber almak için bültene katıl.</p><a class="button button--sm" href="#bulten">Haber Ver ↗</a></div>`;
      $("#otherSpots").innerHTML = ""; $("#courtNote").textContent = "";
      return;
    }

    $("#courtCount").textContent = `${list.length} kulüp listeleniyor`;
    $("#courtList").innerHTML = list.length ? list.map((c, i) => `
      <article class="court" style="animation-delay:${Math.min(i, 8) * 50}ms">
        <div class="court__top">
          <div><span class="court__district">${esc(c.d)}</span><h3>${esc(c.n)}</h3></div>
          ${c.r ? `<div class="score" title="Google puanı">${c.r.toFixed(1)}<small>/5</small></div>` : ""}
        </div>
        <div class="tags"><span>${esc(c.cat)}</span>${c.t ? `<span class="tag--hl">${TYPE[c.t]}</span>` : ""}</div>
        <p class="court__info">${esc(c.info)}</p>
        <dl class="court__meta">
          <div><dt>Adres</dt><dd>${esc(c.addr)}</dd></div>
          <div><dt>Saatler</dt><dd>${c.h ? esc(c.h) : '<em>Doğrulanamadı · gitmeden önce teyit edin</em>'}</dd></div>
          ${c.p ? `<div><dt>Fiyat</dt><dd>${esc(c.p)}</dd></div>` : ""}
        </dl>
        <div class="court__actions">
          <a href="${mapUrl(c)}" target="_blank" rel="noopener">Yol tarifi</a>
          ${c.web ? `<a href="${c.web}" target="_blank" rel="noopener">Rezervasyon</a>` : ""}
          ${c.tel ? `<a href="tel:+90${c.tel.replace(/\D/g, "").slice(1)}">Ara: ${esc(c.tel)}</a>` : ""}
        </div>
      </article>`).join("")
      : others.length && courtState.f === "all" ? `<p class="empty">Bu ilçe için ayrıntılı kulüp kaydı henüz yok; aşağıdaki noktalara göz at.</p>` : `<p class="empty">Bu filtreye uygun kulüp bulunamadı.${courtState.f !== "all" ? " Kort tipi bilgisi tüm kulüpler için henüz eklenmedi; “Hepsi” seçeneğini deneyin." : ""}</p>`;

    $("#otherSpots").innerHTML = others.length ? `
      <h4>Diğer noktalar</h4>
      <ul>${others.map(o => `<li><b>${esc(o.n)}</b><span>${esc(o.d)} · ${esc(o.txt)}</span></li>`).join("")}</ul>` : "";
    $("#courtNote").textContent = "Puanlar ve çalışma saatleri Google Haritalar kayıtlarından derlenmiştir (Aralık 2026) ve değişebilir. Kort tipi yalnızca bilinen kulüplerde gösterilir. Gitmeden önce kulüple teyit etmeni öneririz.";
  }

  $("#cityTabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", e.currentTarget).forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
    courtState.city = b.dataset.city; courtState.d = "all";
    renderDistricts(); renderCourts();
  });
  $("#courtFilter").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", e.currentTarget).forEach(x => x.classList.toggle("is-active", x === b));
    courtState.f = b.dataset.f; renderCourts();
  });
  $("#districts").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    courtState.d = b.dataset.d;
    $$("button", e.currentTarget).forEach(x => x.classList.toggle("is-active", x === b));
    renderCourts();
  });
  renderDistricts();
  renderCourts();

  /* =========================================================
     MİNİ OYUN: DINK DINK
     ========================================================= */
  const stage = $("#gStage"), track = $(".game__track"), ball = $("#gBall"), zone = $("#gZone"),
        msg = $("#gMsg"), pop = $("#gPop");
  const BEST_KEY = "padelizm-tatli-nokta-rekor";
  let best = 0;
  try { best = +localStorage.getItem(BEST_KEY) || 0; } catch (_) {}
  $("#gBest").textContent = best;

  const g = { on: false, x: 0, dir: 1, speed: 0, score: 0, streak: 0, lives: 3, zx: 0, zw: 0, last: 0, cool: 0 };

  function placeZone() {
    const w = track.clientWidth;
    g.zw = Math.max(44, 120 - g.score * 3);                      // bölge giderek daralır
    g.zx = 40 + Math.random() * (w - g.zw - 80);
    zone.style.left = g.zx + "px"; zone.style.width = g.zw + "px";
  }
  function hud() {
    $("#gScore").textContent = g.score;
    $("#gStreak").textContent = g.streak;
    $("#gLives").textContent = "●".repeat(g.lives) + "○".repeat(3 - g.lives);
  }
  function flash(text, color) {
    pop.textContent = text; pop.style.color = color;
    pop.classList.remove("show"); void pop.offsetWidth; pop.classList.add("show");
  }
  function start() {
    Object.assign(g, { on: true, x: 0, dir: 1, speed: 312, score: 0, streak: 0, lives: 3, last: performance.now(), cool: 0 });
    msg.hidden = true; placeZone(); hud(); stage.focus({ preventScroll: true });
    requestAnimationFrame(loop);
  }
  function end() {
    g.on = false; g.endedAt = performance.now();
    if (g.score > best) { best = g.score; try { localStorage.setItem(BEST_KEY, best); } catch (_) {} }
    $("#gBest").textContent = best;
    msg.innerHTML = `<b>Set bitti!</b><span>Skorun <strong style="color:#E7652B">${g.score}</strong> · Rekor ${best}</span><button class="button" id="gStart">Tekrar Oyna</button>`;
    msg.hidden = false;
    $("#gStart").addEventListener("click", e => { e.stopPropagation(); start(); });
  }
  function loop(t) {
    if (!g.on) return;
    const dt = Math.min(.05, (t - g.last) / 1000); g.last = t;
    const w = track.clientWidth;
    g.x += g.dir * g.speed * dt;
    if (g.x >= w) { g.x = w; g.dir = -1; }
    if (g.x <= 0) { g.x = 0; g.dir = 1; }
    ball.style.left = g.x + "px";
    requestAnimationFrame(loop);
  }
  function swing() {
    if (!g.on) return;
    const now = performance.now();
    if (now - g.cool < 180) return;                               // art arda basmayı engelle
    g.cool = now;
    const c = g.zx + g.zw / 2, d = Math.abs(g.x - c);
    if (d <= g.zw / 2) {
      const perfect = d <= g.zw * .15;
      g.streak++;
      g.score += perfect ? 3 : 1;
      g.speed = Math.min(1080, g.speed + 26);
      flash(perfect ? "Mükemmel! +3" : "İsabet +1", perfect ? "#E7652B" : "#F6F2E9");
      ball.classList.remove("hit"); void ball.offsetWidth; ball.classList.add("hit");
      placeZone();
    } else {
      g.streak = 0; g.lives--;
      flash("Kaçtı!", "#B8AA98");
      if (g.lives <= 0) { hud(); return end(); }
    }
    hud();
  }
  $("#gStart").addEventListener("click", e => { e.stopPropagation(); start(); });
  stage.addEventListener("pointerdown", e => { if (!e.target.closest("button")) swing(); });
  // Oyun sürerken boşluk tuşu her yerden çalışır; oyun dururken yalnızca oyun alanı odaktaysa başlatır
  document.addEventListener("keydown", e => {
    if (e.code !== "Space" && e.code !== "Enter") return;
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    const inStage = stage.contains(e.target);
    if (g.on && (e.code === "Space" || e.target === stage)) { e.preventDefault(); swing(); }
    else if (inStage && e.target === stage && performance.now() - (g.endedAt || 0) > 900) { e.preventDefault(); start(); }
  });

  /* ---------- Bülten ---------- */
  $("#newsForm").addEventListener("submit", e => {
    e.preventDefault();
    const inp = $("#nEmail"), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
    inp.classList.toggle("is-invalid", !ok);
    if (!ok) { $("#newsMsg").textContent = "Lütfen geçerli bir e-posta adresi yaz."; return; }
    const consent = $("#nConsent");
    if (consent && !consent.checked) { $("#newsMsg").textContent = "Devam etmek için e-posta onay kutusunu işaretlemelisin."; consent.focus(); return; }
    const btn = e.target.querySelector("button"), email = inp.value.trim();
    btn.disabled = true;
    const P = window.Padelizm || {};
    (P.subscribe ? P.subscribe(email) : Promise.resolve(false))
      .then(() => { $("#newsMsg").textContent = "Neredeyse tamam! Gelen kutuna bir onay e-postası gönderdik; kaydını tamamlamak için içindeki bağlantıya tıkla."; inp.value = ""; if (consent) consent.checked = false; })
      .catch(err => { console.error("Bülten kaydı başarısız:", err); $("#newsMsg").textContent = /email/i.test(String(err && err.message)) ? "Bu e-posta adresi kabul edilmedi, lütfen kontrol et." : "Bir sorun oldu, lütfen biraz sonra tekrar dene."; })
      .finally(() => { btn.disabled = false; });
  });

  $("#year").textContent = new Date().getFullYear();
})();
