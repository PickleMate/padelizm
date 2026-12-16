/* Padelizm — rehber sayfaları için ortak betik */
(() => {
  // Dosyadan (file://) açıldığında klasör linklerine index.html ekle; sunucuda temiz adresler kullanılır
  if (location.protocol === "file:") {
    document.querySelectorAll('a[href]').forEach(a => {
      const h = a.getAttribute("href");
      if (/^(\.\.\/|[a-z0-9-]+\/)/i.test(h) && !/^[a-z]+:/i.test(h)) {
        a.setAttribute("href", h.replace(/\/(#.*)?$/, "/index.html$1"));
      }
    });
  }
  const burger = document.getElementById("burger"), nav = document.getElementById("nav");
  if (burger && nav) {
    const set = o => { nav.classList.toggle("is-open", o); burger.setAttribute("aria-expanded", o); };
    burger.addEventListener("click", () => set(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => set(false)));
  }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
