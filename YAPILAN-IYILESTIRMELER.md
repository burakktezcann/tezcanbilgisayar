# Yapılan iyileştirmeler

Bu sürümde mevcut tasarım, sayfa yapısı ve işlevler korunarak site genelinde erişilebilirlik ve temel kalite iyileştirmeleri yapıldı.

- Tüm HTML sayfalarına klavye kullanıcıları için görünür olduğunda ortaya çıkan **Ana içeriğe geç** bağlantısı eklendi.
- Ana içerik alanları klavye odağı alabilecek şekilde düzenlendi; mevcut `main` kimlikleri korundu.
- Bağlantı, buton ve form alanları için belirgin `:focus-visible` odak göstergeleri eklendi.
- İşletim sisteminde hareket azaltma tercihi açık olan ziyaretçiler için animasyon ve geçişler azaltıldı.
- Erişilebilirlik kuralları ortak `assets/css/accessibility.css` dosyasında toplandı ve tüm sayfalara bağlandı.
- Eksik meta açıklamaları olan 404, yönetim, hesap ve sepet sayfalarına açıklamalar eklendi.

## Kontroller

- 18 HTML dosyasında yerel CSS, JavaScript ve görsel referansları kontrol edildi; eksik dosya referansı bulunmadı.
- HTML sayfalarında yinelenen `id` bulunmadı.
- JavaScript dosyaları `node --check` ile sözdizimi kontrolünden geçirildi.

Not: Bu kontroller statik kontrollerdir. Canlı Supabase bağlantısı, gerçek kullanıcı oturumu, ödeme/sipariş akışı ve farklı cihazlarda görsel tarayıcı testi bu ortamda uçtan uca doğrulanmadı. Site mevcut hazırlık aşaması metinleri korunarak bırakıldı; satış veya sipariş alındığı izlenimi oluşturulmadı.

## 2026-11-27 – Sepet düzeltmesi ve kullanılabilirlik iyileştirmeleri

- Sepet modülündeki kritik `read()` referansı hatası giderildi. Modül `readStorage()` tanımlamasına rağmen sepet işlemleri `read()` çağırıyordu; bu durum sepete ekleme sırasında `ReferenceError` oluşturuyordu.
- Sepet ürün kimlikleri katalog kaynakları arasında tutarlı olması için metne dönüştürülüyor; eski/eksik durum alanı bulunan katalog kayıtları da açıkça pasif olarak işaretlenmedikçe sepete eklenebiliyor.
- Sepet sayfasında ara toplam, indirim ve indirim sonrası genel toplam hesaplaması tamamlandı.
- Sepet boşaltıldığında eski ürün/özet değerlerinin ekranda kalması engellendi; boş sepet durumu daha açıklayıcı hale getirildi.
- Adet artırma/azaltma işlemlerinde ürün eşleştirmesi kimlik veya ürün kısa adı üzerinden yapılıyor.
- Sepet ekleme, aynı ürünü birleştirme, adet güncelleme ve kaldırma işlemleri yerel depolama üzerinde otomatik test edildi.
