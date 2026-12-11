/* ==========================================================================
   SAYFA DAVRANIŞLARI
   - Mobil menü
   - Telefon / sipariş platformu bağlantılarını SITE ayarlarından doldurma
   - Şube listeleri ve şube detay sayfaları (veriler: js/site-data.js)
   - Formları WhatsApp mesajı olarak gönderme
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  function mailHtml(m) { return esc(m).replace("@", "<wbr>@"); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function haritaArama(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function haritaGomme(q) { return "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&output=embed"; }
  function yolTarifi(q)   { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q); }

  /* ---------------- Mobil menü ---------------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var acik = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", acik ? "true" : "false");
      toggle.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) toggle.click();
    });
  }

  /* ---------------- Telefon bağlantıları ----------------
     <a data-tel></a> yazan her bağlantı SITE.telefon ile dolar. */
  document.querySelectorAll("a[data-tel]").forEach(function (a) {
    a.href = "tel:" + SITE.telefonLink;
    if (!a.textContent.trim()) a.textContent = SITE.telefon;
  });
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var k = el.getAttribute("data-site");
    if (SITE[k] != null) el.textContent = SITE[k];
  });
  document.querySelectorAll("a[data-mail]").forEach(function (a) {
    a.href = "mailto:" + SITE.eposta;
    if (!a.textContent.trim()) a.textContent = SITE.eposta;
  });

  /* ---------------- Sipariş platformları ---------------- */
  document.querySelectorAll("[data-siparis]").forEach(function (kutu) {
    kutu.innerHTML = SITE.siparis.map(function (p) {
      return '<a class="platform" href="' + esc(p.url) + '"' + (p.url && p.url !== "#" ? ' target="_blank" rel="noopener"' : "") + ">" + esc(p.ad) + "</a>";
    }).join("");
  });

  /* ---------------- Şube kartları ----------------
     <div data-sube-list></div>            → tüm şubeler
     <div data-sube-list="3"></div>        → ilk 3 şube */
  document.querySelectorAll("[data-sube-list]").forEach(function (kutu) {
    var limit = parseInt(kutu.getAttribute("data-sube-list"), 10);
    var liste = isNaN(limit) ? SUBELER : SUBELER.slice(0, limit);
    var haric = kutu.getAttribute("data-haric");
    if (haric) liste = liste.filter(function (s) { return s.id !== haric; });

    kutu.innerHTML = liste.map(function (s) {
      var link = "sube-" + s.id + ".html";
      return '' +
        '<article class="sube-kart">' +
          '<a class="sube-kart-img" href="' + link + '" tabindex="-1" aria-hidden="true">' +
            '<img src="' + esc(s.foto[0]) + '" alt="" loading="lazy" width="800" height="500">' +
            '<span class="sube-ilce">' + esc(s.ilce) + "</span>" +
          "</a>" +
          '<div class="sube-kart-body">' +
            '<h3><a href="' + link + '">' + esc(s.ad) + "</a></h3>" +
            '<p class="info-line">' + ICON.pin + "<span>" + esc(s.adres) + "</span></p>" +
            '<p class="info-line">' + ICON.phone + '<a href="tel:' + esc(s.telefonLink) + '">' + esc(s.telefon) + "</a></p>" +
            '<p class="info-line">' + ICON.mail + '<a href="mailto:' + esc(s.eposta) + '">' + mailHtml(s.eposta) + "</a></p>" +
            '<a class="btn btn-outline btn-sm" href="' + link + '">Daha Fazla ' + ICON.arrow + "</a>" +
          "</div>" +
        "</article>";
    }).join("");
  });

  /* ---------------- Şube detay sayfası ----------------
     <main id="sube-detay" data-sube="merkez"></main> */
  var detay = document.getElementById("sube-detay");
  if (detay) {
    var id = detay.getAttribute("data-sube");
    var s = SUBELER.filter(function (x) { return x.id === id; })[0];

    if (!s) {
      detay.innerHTML = '<section class="section"><div class="wrap"><h1>Şube bulunamadı</h1><p><a href="subelerimiz.html">Tüm şubelerimize göz atın.</a></p></div></section>';
    } else {
      var galeri = s.foto.map(function (f, i) {
        return '<a href="' + esc(f) + '" target="_blank" rel="noopener"><img src="' + esc(f) + '" alt="' + esc(s.ad) + " fotoğraf " + (i + 1) + '" loading="lazy" width="800" height="600"></a>';
      }).join("");

      detay.innerHTML = '' +
        '<section class="page-hero torn-bottom" style="background-image:url(\'' + esc(s.foto[0]) + '\')">' +
          '<div class="wrap">' +
            '<p class="breadcrumb"><a href="index.html">Ana Sayfa</a> / <a href="subelerimiz.html">Şubelerimiz</a> / ' + esc(s.ilce) + "</p>" +
            "<h1>" + esc(s.ad) + "</h1>" +
            "<p>" + esc(s.aciklama) + "</p>" +
          "</div>" +
        "</section>" +

        '<section class="section"><div class="wrap sube-detay-grid">' +
          '<aside class="bilgi-kart">' +
            '<p class="info-line">' + ICON.pin + "<span><strong>Adres</strong>" + esc(s.adres) + "</span></p>" +
            '<p class="info-line">' + ICON.phone + '<span><strong>Telefon</strong><a href="tel:' + esc(s.telefonLink) + '">' + esc(s.telefon) + "</a></span></p>" +
            '<p class="info-line">' + ICON.mail + '<span><strong>E-posta</strong><a href="mailto:' + esc(s.eposta) + '">' + mailHtml(s.eposta) + "</a></span></p>" +
            '<p class="info-line">' + ICON.clock + "<span><strong>Çalışma saatleri</strong>" + esc(s.saat) + "</span></p>" +
            '<div class="bilgi-butonlar">' +
              '<a class="btn btn-red" href="tel:' + esc(s.telefonLink) + '">' + ICON.phone + "Hemen Ara</a>" +
              '<a class="btn btn-outline" href="' + yolTarifi(s.harita) + '" target="_blank" rel="noopener">' + ICON.route + "Yol Tarifi Al</a>" +
            "</div>" +
          "</aside>" +
          '<div class="harita">' +
            '<iframe src="' + haritaGomme(s.harita) + '" title="' + esc(s.ad) + ' harita" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
          "</div>" +
        "</div></section>" +

        '<section class="section section-paper"><div class="wrap">' +
          '<div class="section-head"><span class="kicker">Fotoğraflar</span><h2>' + esc(s.ad) + "'nden kareler</h2></div>" +
          '<div class="galeri">' + galeri + "</div>" +
        "</div></section>" +

        '<section class="band-dark siparis-band"><div class="wrap">' +
          "<div><span class=\"kicker kicker-light\">Paket servis</span><h2>Kapınıza gelsin</h2></div>" +
          '<div class="platformlar" data-siparis-inline>' +
            SITE.siparis.map(function (p) { return '<a class="platform" href="' + esc(p.url) + '">' + esc(p.ad) + "</a>"; }).join("") +
          "</div>" +
        "</div></section>" +

        '<section class="section"><div class="wrap">' +
          '<div class="section-head"><span class="kicker">Diğer şubeler</span><h2>Mersin\'deki diğer şubelerimiz</h2></div>' +
          '<div class="sube-grid" id="diger-subeler"></div>' +
        "</div></section>";

      // Diğer şubeler
      var digerleri = SUBELER.filter(function (x) { return x.id !== s.id; });
      document.getElementById("diger-subeler").innerHTML = digerleri.map(function (d) {
        return '<article class="sube-kart sube-kart-mini">' +
          '<a class="sube-kart-img" href="sube-' + d.id + '.html"><img src="' + esc(d.foto[0]) + '" alt="" loading="lazy" width="800" height="500"><span class="sube-ilce">' + esc(d.ilce) + "</span></a>" +
          '<div class="sube-kart-body"><h3><a href="sube-' + d.id + '.html">' + esc(d.ad) + "</a></h3>" +
          '<p class="info-line">' + ICON.phone + '<a href="tel:' + esc(d.telefonLink) + '">' + esc(d.telefon) + "</a></p>" +
          '<a class="link-arrow" href="sube-' + d.id + '.html">Daha Fazla ' + ICON.arrow + "</a></div></article>";
      }).join("");
    }
  }

  /* ---------------- İletişim sayfası şube telefon listesi ---------------- */
  document.querySelectorAll("[data-sube-telefonlar]").forEach(function (ul) {
    ul.innerHTML = SUBELER.map(function (s) {
      return '<li><a href="sube-' + s.id + '.html">' + esc(s.ad) + '</a><a href="tel:' + esc(s.telefonLink) + '">' + esc(s.telefon) + "</a></li>";
    }).join("");
  });

  /* ---------------- Harita (iletişim sayfası) ---------------- */
  document.querySelectorAll("iframe[data-harita]").forEach(function (fr) {
    fr.src = haritaGomme(fr.getAttribute("data-harita") || SITE.adres);
  });
  document.querySelectorAll("a[data-harita-link]").forEach(function (a) {
    a.href = haritaArama(SITE.adres);
  });

  /* ---------------- WhatsApp formları ----------------
     <form data-whatsapp="Yeni Bayilik Başvurusu">
     Her alanın data-etiket değeri mesajda başlık olarak kullanılır.
     NOT: Site statik olduğu için mesaj kendiliğinden gitmez; ziyaretçinin
     WhatsApp'ı hazır yazılmış mesajla açılır, "Gönder"e basması yeterlidir.
     (Site PHP'ye taşınınca bu kısım e-posta gönderimine çevrilecek.) */
  document.querySelectorAll("form[data-whatsapp]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var baslik = form.getAttribute("data-whatsapp");
      var satirlar = ["*" + baslik + "*", ""];
      form.querySelectorAll("[data-etiket]").forEach(function (alan) {
        var deger = (alan.value || "").trim();
        if (deger) satirlar.push("*" + alan.getAttribute("data-etiket") + ":* " + deger);
      });
      satirlar.push("", "_" + SITE.domain + " üzerinden gönderildi_");

      var url = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(satirlar.join("\n"));

      var bilgi = form.querySelector(".form-basari");
      if (bilgi) bilgi.classList.add("show");

      var pencere = window.open(url, "_blank");
      if (pencere) { pencere.opener = null; } else { window.location.href = url; }
    });
  });
});
