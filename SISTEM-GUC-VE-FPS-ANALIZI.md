# Sistem Toplama: Güç Analizi ve Oyun FPS Referansı

## Eklenenler
- Sistem özeti ekranına katalog tabanlı güç analizi.
- CPU için `max_turbo_power_w` (varsa), yoksa `tdp_w`; GPU için `board_power_w` (varsa), yoksa `tdp_w`.
- Anakart, RAM, depolama ve fanlar için ayrıca 75 W tasarım payı.
- Tahmini bileşen yükü üzerine %30 PSU kapasite payı ve 50 W basamakla hedef PSU hesabı.
- Seçili PSU kapasitesine göre yük çubuğu ve durum mesajı.
- GPU seçimine göre 1080p, 1440p ve 4K raster / ray tracing referans FPS kartları.
- FPS verisi bulunmayan GPU'larda benzer modelden değer türetilmez.
- Yönetim paneline CPU azami turbo güç ve GPU kart toplam güç alanları eklendi.

## Güç hesabı notları
- CPU ve GPU güç değerleri katalog ürün niteliklerinden okunur.
- 75 W diğer bileşen payı ve %30 PSU payı planlama varsayımıdır; prizden ölçüm değildir.
- Partner kartların fabrika hız aşırtmalı PCB/BIOS tasarımı referans karttan farklı güç tüketebilir.
- Supabase kullanılıyorsa canlı kataloğu güncellemek için `supabase/migrations/20261128000200_builder_power_benchmarks.sql` migration dosyasını uygulayın.
- Yerel yedek katalog `assets/data/builder-products.json` içinde de aynı güç nitelikleri bulunur.

## Oyun test metodolojisi
- Kaynak: Tom's Hardware GPU Benchmarks Hierarchy 2026
- Güncelleme tarihi: 18 Kasım 2026
- Rasterizasyon: 11 oyun; ışın izleme: 8 oyun.
- Native çözünürlük; upscaling ve frame generation kapalı.
- Kaynakta raporlanan geometrik ortalama FPS değerleri gösterilir.
- Test sistemi Ryzen 7 9800X3D + RTX 5090; gerçek kullanıcı sisteminde CPU sınırlaması, oyun, sürücü ve grafik ayarları sonucu değiştirebilir.
- Veriler `assets/data/gpu-benchmarks-2026.json` dosyasındadır.

## Kaynaklar
- GPU benchmark tablosu: https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html
- Intel CPU güç örnekleri ve işlemci güç sınırları: https://www.intel.com/content/www/us/en/gaming/overclocking-intel-processors.html
- Intel Core i9-14900K teknik özellikleri: https://www.intel.com/content/www/us/en/products/sku/236773/intel-core-i9-processor-14900k-36m-cache-up-to-6-00-ghz/specifications.html
- AMD Radeon RX 9070 XT tipik kart gücü: https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070xt.html
- AMD Ryzen 7 9850X3D TDP: https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9850x3d.html
- AMD Ryzen 9 9950X3D2 TDP: https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9950x3d2-dual-edition.html

## Mevcut katalog kapsaması
- CPU güç alanları: 65 / 65
- GPU kart gücü alanları: 24 / 24
- FPS benchmark kayıtları: 14 GPU ailesi.
