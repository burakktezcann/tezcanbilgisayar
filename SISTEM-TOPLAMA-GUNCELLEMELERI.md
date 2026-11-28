# Sistem Toplama Sihirbazı – Katalog ve Görsel Güncellemesi

## Yapılan değişiklikler

- `sistem-topla.html` sağ sistem özetindeki sekiz bileşen alanına ürün görseli alanı eklendi.
- `assets/js/pages/system-builder-page.js` artık önce Supabase `catalog_products` tablosundaki yayındaki ürünleri yükler; bağlantı/erişim hatasında `assets/data/builder-products.json` yedeğine döner.
- Ürün listeleri CPU, anakart, RAM, GPU, disk, kasa, soğutucu ve PSU kategorilerinden dinamik oluşturulur. Sihirbazda ürün eklemek/güncellemek için sabit JavaScript listelerini düzenlemek gerekmez.
- Supabase ürün tablosu değişiklikleri için Realtime dinleyicisi ve `catalog_products` tablosunu `supabase_realtime` yayınına ekleyen migration eklendi. Migration uygulandığında yeni ürün, görsel, fiyat, stok veya yayın durumu değişikliği geldiğinde sihirbaz kataloğu yeniler.
- Seçim kartlarına ve sağdaki özete görsel eklendi. Son sistem özeti ekranında da seçilen parçaların küçük görselleri gösterilir.
- Görseli olmayan veya yüklenemeyen ürünlerde marka/model metin kartı gösterilir. Geçici/temsili ürün fotoğrafı üretilmez.
- Görseller `loading="lazy"` ve `decoding="async"` ile yüklenir.
- Katalog fiyatı ve stok bilgisi seçim kartlarında ve sistem toplamında gösterilir. Stok adedi sıfır olan ürünler seçilemez.
- Yönetim panelindeki CPU, GPU, kasa ve PSU teknik özellik alanları genişletildi. Yeni ürünlerin sihirbazda sınıflandırılması için CPU ailesi alanı eklendi; kasa radyatör/soğutucu/PSU boşlukları, GPU önerilen PSU ve PSU uzunluğu alanları da eklendi.
- LGA soket değerleri `LGA1700` / `LGA 1700` gibi yazımlardan bağımsız olarak normalize edilir.
- Eski kaydedilmiş sistemlerdeki seçim kimliklerini korumak için mevcut ürünlerle eşleşen eski seçim ID'leri mümkün olduğunca korunur.

## Dosyalar

- `sistem-topla.html`
- `assets/js/pages/system-builder-page.js`
- `assets/js/pages/category-attributes.js`
- `assets/css/pages/system-builder.css`
- `supabase/migrations/20261128000100_builder_catalog_realtime.sql`
- `scripts/test-builder-catalog.mjs`

## Testler

- Tüm JavaScript dosyalarında `node --check`: başarılı.
- Katalog JSON dosyalarının parse kontrolü: başarılı.
- Sistem toplama HTML sayfasında yinelenen ID ve eksik yerel referans kontrolü: başarılı.
- Yerel katalogdaki 41 ürün görselinin dosya varlığı: başarılı.
- Katalog adaptörü testi: 65 CPU, 21 anakart, 11 RAM, 24 GPU, 15 depolama, 9 kasa, 8 soğutucu ve 11 PSU kaydı doğru gruplandı.
- Yeni CPU ve `LGA 1700` biçimindeki anakart soketinin katalogdan dinamik eklenmesi: başarılı.

## Notlar

- ZIP içindeki yerel katalogda 164 ürünün 41'inde görsel yolu bulunuyor. Kalan ürünlerde marka/model yer tutucusu gösterilir; yanlış veya uydurma ürün fotoğrafı kullanılmaz.
- Canlı Supabase bağlantısı ve Realtime davranışı bu çalışma ortamında gerçek proje anahtarlarıyla uçtan uca doğrulanamadı. Yeni migration uzak Supabase projesine uygulanmalıdır. Migration uygulanana kadar katalog sayfa açılışında canlı tablodan yüklenir; bağlantı kurulamazsa yerel JSON kataloğu kullanılır.
- Yönetim panelinden yeni bileşen eklerken ilgili kategori teknik alanlarının doldurulması gerekir. Örneğin CPU için `family` ve `socket`, anakart için `socket`, `memory_type` ve `form_factor`, RAM için `memory_type` ve `capacity_gb`, GPU için `gpu_chip`, kasa için `board_support`, PSU için `power_w` girilmelidir.
