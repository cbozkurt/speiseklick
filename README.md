# Speiseklick

Restoranlar için QR ve NFC ile açılan dijital menüler.

- Ana site: `https://speiseklick.com/` (bu repodaki `site/` klasörü)
- Her restoran: `https://speiseklick.com/restoran-adi/`

## Klasörler

| Klasör | İçinde ne var |
| --- | --- |
| `site/` | Ana site. Derleme adımı yok, dosyalar olduğu gibi yüklenir. |
| `entwurf/` | Yayında olmayan Impressum ve Datenschutz taslakları. |
| `qr/` | Restoranların QR kodları (`.svg` matbaa için, `.png` ekran için). |
| `tools/qr.py` | Yeni restoran için QR kodu üretir. |

## Ana siteyi yayına alma (Plesk)

1. `site/` klasörünün **içindekileri** `httpdocs` klasörüne yükle.
2. `httpdocs/jovanotti/` ve varsa `web.config` dosyasına dokunma. Yükleme bunları değiştirmez.
3. Plesk'te 404 hata sayfası olarak `/404.html` dosyasını seç. Yanlış adres yazan misafir düzgün bir sayfa görür.
4. Eski sürüm görünüyorsa Cloudflare'de önbelleği temizle.

## Impressum ve Datenschutz

Şu an sitede iletişim bilgisi ve bu iki sayfa yok. Taslakları `entwurf/` klasöründe duruyor.
Avusturya'da yayındaki bir işletme sitesinde bu bilgiler gerekir: sarı alanları doldur, dosyaları `site/` içine taşı ve `index.html` altındaki `<footer>` kısmına linklerini ekle.

## Yeni restoran ekleme

1. Kısa bir adres seç: küçük harf, rakam ve tire. Örnek: `gasthaus-sonne`. QR basıldıktan sonra bu adres değişmemeli.
2. Menü dosyalarını `httpdocs/gasthaus-sonne/` klasörüne yükle, giriş dosyası `index.html` olsun.
3. Telefonda `https://speiseklick.com/gasthaus-sonne/` adresini aç ve kontrol et.
4. QR kodunu üret: `pip install "qrcode[pil]"`, sonra `python tools/qr.py gasthaus-sonne`
5. NFC etiketine (NTAG213 yeterli) NFC Tools gibi bir uygulamayla aynı adresi **URL** kaydı olarak yaz. Test ettikten sonra etiketi yazmaya karşı kilitle, yoksa başkası adresi değiştirebilir. Kilit geri alınamaz.
6. Baskıdan önce QR'ı ve NFC'yi bir iPhone, bir Android ile dene.

## Teknik not

3D sahne `site/scene.js` içinde, three.js 0.180.0 ile çalışır (`site/vendor/`). Telefon 3D desteklemiyorsa çizimli sürüm görünür. Yazı tipleri de sitenin içindedir, Google'a istek gitmez.
