/* ==========================================================================
   ORTAK HEADER + FOOTER
   --------------------------------------------------------------------------
   Header ve footer her sayfada aynıdır ve SADECE bu dosyadan değişir.
   Menüye sayfa eklemek için aşağıdaki MENU listesine bir satır ekleyin.
   (İleride site PHP'ye taşınınca bu kısım header.php / footer.php olur.)
   ========================================================================== */

var ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6.5-8 12-8 12s-8-5.5-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-4.8A8.5 8.5 0 1 1 20.5 11.5z"/><path d="M9 10.5h6M9 13.5h4"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9 4.5 4h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.6l.4-3h-3V7a1 1 0 0 1 1-1h2z"/></svg>'
};

/* Menü — header'da görünen linkler (Bayimiz Olun butonu ayrıca eklenir) */
var MENU = [
  { ad: "Ana Sayfa",   href: "index.html" },
  { ad: "Hakkımızda",  href: "hakkimizda.html" },
  { ad: "Şubelerimiz", href: "subelerimiz.html", alt: "sube-" }   // sube-*.html sayfalarında da aktif görünür
];

/* Footer 2. sütun — site haritası */
var FOOTER_SITE_HARITASI = [
  { ad: "Hakkımızda",     href: "hakkimizda.html" },
  { ad: "Şubelerimiz",    href: "subelerimiz.html" },
  { ad: "İletişim",       href: "iletisim.html" },
  { ad: "SSS",            href: "sss.html" },
  { ad: "Malzeme Beyanı", href: "malzeme-beyani.html" }
];

/* Footer 3. sütun — blog yazıları */
var FOOTER_BLOG = [
  { ad: "Çiğköfte Nedir?",          href: "blog-cigkofte-nedir.html" },
  { ad: "Çiğköftenin Tarihi",       href: "blog-cigkofte-tarihi.html" },
  { ad: "Çiğköfte Çeşitleri",       href: "blog-cigkofte-cesitleri.html" },
  { ad: "Çiğköfte Nasıl Yenir?",    href: "blog-cigkofte-nasil-yenir.html" }
];

(function () {
  var sayfa = location.pathname.split("/").pop().toLowerCase() || "index.html";

  function aktifMi(m) {
    if (sayfa === m.href) return true;
    if (m.alt && sayfa.indexOf(m.alt) === 0) return true;
    return false;
  }

  /* ---------------- HEADER ---------------- */
  var menuHtml = MENU.map(function (m) {
    var aktif = aktifMi(m);
    return '<li><a href="' + m.href + '"' + (aktif ? ' class="active" aria-current="page"' : "") + ">" + m.ad + "</a></li>";
  }).join("");

  var sosyal = "";
  if (SITE.instagram) sosyal += '<a href="' + SITE.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.instagram + "</a>";
  if (SITE.facebook)  sosyal += '<a href="' + SITE.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + ICON.facebook + "</a>";

  var header =
    '<div class="topbar"><div class="wrap">' +
      '<span class="topbar-left">Mersin\'de ' + SUBELER.length + ' şube &middot; ' + SITE.calismaSaatleri + '</span>' +
      '<span class="topbar-right">' +
        '<a href="tel:' + SITE.telefonLink + '">' + ICON.phone + SITE.telefon + "</a>" +
        '<span class="topbar-social">' + sosyal + "</span>" +
      "</span>" +
    "</div></div>" +
    '<header class="site-header" id="ust">' +
      '<div class="wrap header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + SITE.ad + ' ana sayfa">' +
          /* LOGO: img/hero.png — dosya yoksa yazılı logo görünür */
          '<img src="img/hero.png" alt="' + SITE.ad + '" width="180" height="60" onerror="this.parentNode.classList.add(\'no-logo\')">' +
          '<span class="brand-text">Chef Çiğköfte<small>Mersin</small></span>' +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="ana-menu" aria-label="Menüyü aç">' +
          "<span></span><span></span><span></span>" +
        "</button>" +
        '<nav class="main-nav" id="ana-menu" aria-label="Ana menü">' +
          /* Bayimiz Olun: mobilde menünün en üstünde, masaüstünde en sağda (CSS ile) */
          '<a class="btn-bayi" href="bayimiz-olun.html"' + (sayfa === "bayimiz-olun.html" ? ' aria-current="page"' : "") + ">" +
            '<span class="btn-bayi-icon">' + ICON.store + "</span>" +
            "<span>Bayimiz Olun</span>" +
          "</a>" +
          "<ul>" + menuHtml + "</ul>" +
        "</nav>" +
      "</div>" +
    "</header>";

  var yer = document.getElementById("site-header");
  if (yer) yer.outerHTML = header;

  /* ---------------- FOOTER ---------------- */
  function liste(dizi) {
    return dizi.map(function (l) { return '<li><a href="' + l.href + '">' + l.ad + "</a></li>"; }).join("");
  }

  function footerCiz() {
    var yil = new Date().getFullYear();
    var footer =
      '<footer class="site-footer">' +
        '<div class="footer-stripe" aria-hidden="true"></div>' +
        '<div class="wrap footer-main">' +

          /* Footer 1 — marka + adres + telefon */
          '<div class="footer-col footer-contact">' +
            '<div class="footer-brand">' + SITE.ad + "</div>" +
            '<p class="info-line">' + ICON.pin + "<span>" + SITE.adres + "</span></p>" +
            '<p class="info-line">' + ICON.phone + '<a href="tel:' + SITE.telefonLink + '">' + SITE.telefon + "</a></p>" +
            '<p class="info-line">' + ICON.mail + '<a href="mailto:' + SITE.eposta + '">' + SITE.eposta + "</a></p>" +
            '<div class="footer-social">' + sosyal + "</div>" +
          "</div>" +

          /* Footer 2 — site haritası */
          '<div class="footer-col">' +
            "<h4>Site Haritası</h4>" +
            "<ul>" + liste(FOOTER_SITE_HARITASI) + "</ul>" +
          "</div>" +

          /* Footer 3 — blog */
          '<div class="footer-col">' +
            "<h4>Blog</h4>" +
            "<ul>" + liste(FOOTER_BLOG) + '<li><a href="blog.html" class="tum-yazilar">Tüm yazılar &rarr;</a></li></ul>' +
          "</div>" +

        "</div>" +
        '<div class="footer-bottom"><div class="wrap">' +
          '<p>&copy; ' + yil + " " + SITE.ad + '. Tüm hakları saklıdır. <span class="ayrac">|</span> <a href="kvkk.html">KVKK &amp; Yasal Uyarı</a></p>' +
          '<p class="tasarim">Tasarım: <a href="https://kamilunal.com" target="_blank" rel="noopener">Kamil Ünal</a></p>' +
        "</div></div>" +
      "</footer>";

    var f = document.getElementById("site-footer");
    if (f) f.outerHTML = footer;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", footerCiz);
  } else {
    footerCiz();
  }
})();
