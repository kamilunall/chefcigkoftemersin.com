# Chef Çiğköfte Mersin — web sitesi

Statik site (HTML + CSS + JS). GitHub Pages üzerinde çalışır, sunucu gerektirmez.

## Klasör yapısı

```
index.html                 Ana sayfa
hakkimizda.html            Hakkımızda (hikâye, vizyon, misyon, değerler)
subelerimiz.html           Tüm şubeler (kartlar + "Daha Fazla")
sube-merkez.html           Şube detay sayfaları (içerik js/site-data.js'den gelir)
sube-mezitli.html
sube-toroslar.html
sube-tarsus.html
bayimiz-olun.html          Bayilik formu → WhatsApp
iletisim.html              İletişim + mesaj formu → WhatsApp
sss.html                   Sıkça sorulan sorular
malzeme-beyani.html        Malzeme & alerjen beyanı
kvkk.html                  KVKK, çerez, telif / yasal uyarı
blog.html                  Blog listesi
blog-*.html                Blog yazıları
404.html                   Bulunamayan sayfa
css/style.css              Tüm tasarım (renkler en üstte :root içinde)
js/site-data.js            TELEFON, ADRES, WHATSAPP NO, ŞUBELER  ← en çok burası değişir
js/layout.js               Ortak HEADER + FOOTER + menü linkleri
js/main.js                 Mobil menü, şube listeleri, WhatsApp formları
img/                       Logo (hero.png), favicon (hero.ico) — bkz. img/OKU-BENI.txt
```

## Sık yapılan değişiklikler

| Ne değişecek? | Hangi dosya? |
|---|---|
| Telefon, adres, e-posta, çalışma saati | `js/site-data.js` → `SITE` |
| Formların gideceği WhatsApp numarası | `js/site-data.js` → `whatsapp: "905xxxxxxxxx"` |
| Şube bilgileri / fotoğrafları | `js/site-data.js` → `SUBELER` |
| Yemeksepeti, Getir vb. linkleri | `js/site-data.js` → `siparis` |
| Menü, footer linkleri, telif yazısı | `js/layout.js` |
| Renkler, yazı tipleri | `css/style.css` → `:root` |

### Yeni şube eklemek
1. `js/site-data.js` içinde `SUBELER` listesine yeni bir blok ekleyin (`id: "erdemli"` gibi).
2. `sube-merkez.html` dosyasını kopyalayıp `sube-erdemli.html` yapın.
3. İçindeki `data-sube="merkez"` → `data-sube="erdemli"` ve `<title>` satırını düzeltin.

Şube listeleri (ana sayfa, şubelerimiz, iletişim) kendiliğinden güncellenir.

## Formlar nasıl çalışıyor?

Site statik olduğu için form sunucuya gönderilmez. "WhatsApp ile Gönder"e basılınca
ziyaretçinin WhatsApp'ı (telefonda uygulama, bilgisayarda WhatsApp Web) açılır ve form
bilgileri hazır yazılmış mesaj olarak `SITE.whatsapp` numarasına gelir. Ziyaretçinin
WhatsApp'ta son kez "Gönder"e basması gerekir.

İleride site PHP sunucuya taşındığında: `js/main.js` içindeki "WhatsApp formları" bölümü
yerine formlar `action="gonder.php"` ile e-posta gönderecek şekilde değiştirilecek.
Header/footer da `header.php` / `footer.php` olarak `include` edilecek.

## Görseller

Şu an ürün ve şube fotoğrafları Pexels'tan (ücretsiz lisans, kaynak gösterme zorunlu değil)
doğrudan bağlantıyla geliyor. Gerçek çekimler gelince `img/` klasörüne koyup ilgili
`src="..."` adreslerini `img/dosya-adi.jpg` olarak değiştirin.

## Yerel önizleme

Dosyaları doğrudan çift tıklayarak açabilirsiniz. VS Code'da "Live Server" eklentisiyle
`index.html` → sağ tık → "Open with Live Server" daha rahattır.

---
Tasarım: [Kamil Ünal](https://kamilunal.com)
