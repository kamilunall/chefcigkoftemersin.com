/* ==========================================================================
   SİTE AYARLARI
   --------------------------------------------------------------------------
   Telefon, adres, e-posta, sosyal medya ve ŞUBE bilgilerinin hepsi buradan
   değişir. Bu dosyayı kaydettiğinizde header, footer, şube listeleri ve
   şube sayfaları kendiliğinden güncellenir.

   Not: Şu an buradaki bilgilerin hepsi SEMBOLİKTİR. Gerçek bilgiler gelince
   sadece tırnak içindeki yazıları değiştirin.
   ========================================================================== */

var SITE = {
  ad: "Chef Çiğköfte Mersin",
  domain: "chefcigkoftemersin.com",

  // Ekranda görünen telefon
  telefon: "0555 555 55 55",
  // Arama bağlantısı (tel:) — başında +90, boşluksuz
  telefonLink: "+905555555555",

  // "Bayimiz Olun" ve "İletişim" formları WhatsApp ile BU NUMARAYA gider.
  // Başında + veya 0 OLMADAN, ülke kodu (90) ile yazın. Örn: 905321234567
  whatsapp: "905555555555",

  eposta: "merkez@chefcigkoftemersin.com",
  adres: "Örnek Mah. 1234. Sk. No:1, Yenişehir / Mersin",
  calismaSaatleri: "Her gün 10:00 – 24:00",

  // Sosyal medya (boş bırakılırsa ikon gizlenir)
  instagram: "#",
  facebook: "#",

  // Paket servis platformları — url'ler şimdilik "#"
  siparis: [
    { ad: "Yemeksepeti",    url: "#" },
    { ad: "Getir Yemek",    url: "#" },
    { ad: "Trendyol Yemek", url: "#" },
    { ad: "Migros Yemek",   url: "#" }
  ]
};

/* --------------------------------------------------------------------------
   ŞUBELER
   Yeni şube eklemek için:
     1) Aşağıdaki listeye bir blok daha ekleyin (id benzersiz olsun, örn. "erdemli")
     2) sube-merkez.html dosyasını kopyalayıp sube-erdemli.html yapın,
        içindeki data-sube="merkez" yazısını data-sube="erdemli" yapın
        ve <title> satırını düzeltin.
   Fotoğraflar: img/ klasörüne koyduğunuz dosyaları "img/subeler/merkez-1.jpg"
   gibi yazabilirsiniz.
   -------------------------------------------------------------------------- */

var SUBELER = [
  {
    id: "merkez",
    ad: "Merkez Şube",
    ilce: "Yenişehir",
    adres: "Örnek Mah. 1234. Sk. No:1, Yenişehir / Mersin",
    telefon: "0555 555 55 51",
    telefonLink: "+905555555551",
    eposta: "merkez@chefcigkoftemersin.com",
    saat: "Her gün 10:00 – 24:00",
    harita: "Yenişehir, Mersin",          // Google Haritalar'da aranacak adres
    aciklama: "Mersin'deki ilk şubemiz. Gel-al, paket servis ve toplu siparişler için bizi arayabilirsiniz.",
    foto: [
      "https://images.pexels.com/photos/24739741/pexels-photo-24739741.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/29838484/pexels-photo-29838484.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/9399948/pexels-photo-9399948.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ]
  },
  {
    id: "mezitli",
    ad: "Mezitli Şube",
    ilce: "Mezitli",
    adres: "Örnek Mah. Örnek Cad. No:2, Mezitli / Mersin",
    telefon: "0555 555 55 52",
    telefonLink: "+905555555552",
    eposta: "sube1@chefcigkoftemersin.com",
    saat: "Her gün 10:00 – 24:00",
    harita: "Mezitli, Mersin",
    aciklama: "Sahil yolunun hemen yanında, gel-al ve paket servis şubemiz.",
    foto: [
      "https://images.pexels.com/photos/32968451/pexels-photo-32968451.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/6034050/pexels-photo-6034050.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/28536526/pexels-photo-28536526.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ]
  },
  {
    id: "toroslar",
    ad: "Toroslar Şube",
    ilce: "Toroslar",
    adres: "Örnek Mah. 5678. Sk. No:3, Toroslar / Mersin",
    telefon: "0555 555 55 53",
    telefonLink: "+905555555553",
    eposta: "sube2@chefcigkoftemersin.com",
    saat: "Her gün 10:00 – 23:30",
    harita: "Toroslar, Mersin",
    aciklama: "Mahallenin çiğköftecisi. Telefonla sipariş verip gelip alabilirsiniz.",
    foto: [
      "https://images.pexels.com/photos/37012447/pexels-photo-37012447.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/32986453/pexels-photo-32986453.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/9181649/pexels-photo-9181649.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ]
  },
  {
    id: "tarsus",
    ad: "Tarsus Şube",
    ilce: "Tarsus",
    adres: "Örnek Mah. Örnek Blv. No:4, Tarsus / Mersin",
    telefon: "0555 555 55 54",
    telefonLink: "+905555555554",
    eposta: "sube3@chefcigkoftemersin.com",
    saat: "Her gün 10:00 – 23:30",
    harita: "Tarsus, Mersin",
    aciklama: "Tarsus'taki şubemiz; dürüm, porsiyon ve aile paketlerimizin hepsi burada da var.",
    foto: [
      "https://images.pexels.com/photos/29838501/pexels-photo-29838501.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/9399948/pexels-photo-9399948.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/32968451/pexels-photo-32968451.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ]
  }
];
