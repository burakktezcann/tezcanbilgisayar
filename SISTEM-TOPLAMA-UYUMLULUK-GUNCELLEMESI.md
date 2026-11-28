# Sistem Toplama Uyumluluk Motoru – Güncelleme

Bu sürümde uyumluluk kontrolleri dört durumla gösterilir: **Uyumlu**, **Uyarı**, **Uyumsuz** ve **Doğrulanamadı**.

## Yapılan geliştirmeler
- İşlemci–anakart soketi ve RAM DDR nesli kesin olarak karşılaştırılır.
- RAM modül sayısı, anakart bellek yuvası; toplam kapasite, anakart azami RAM kapasitesiyle karşılaştırılır.
- RAM hızı, anakartın katalogda tanımlı azami bellek hızıyla karşılaştırılır; sınırı aşarsa uyarı verilir.
- Anakart–kasa form faktörü, GPU uzunluğu–kasa boşluğu, soğutucu soketi/yüksekliği/radyatörü ve PSU uzunluğu kontrol edilir.
- NVMe için M.2 yuvası; SATA sürücüler için SATA port sayısı denetlenir.
- PSU watt değeri GPU üreticisinin önerisiyle karşılaştırılır. Altındaysa ürün listeden gizlenmez; uyarı verilir.
- Eksik katalog verileri “Doğrulanamadı” gösterilir; eksik bilgi kesin uyumsuzluk gibi değerlendirilmez.
- Yönetim panelindeki kategori özelliklerine uyumluluk için gereken ek alanlar eklendi.

## Yerel katalogdaki veri eksikleri
Bu alanlar şu an eksik olduğundan ilgili kontroller “Doğrulanamadı” olarak görünür. Ürün teknik sayfası doğrulanmadan değer girilmemelidir.

| Kategori / alan | Eksik ürün | Toplam |
|---|---:|---:|
| CPU TDP (tdp_w) | 65 | 65 |
| Anakart bellek yuvası (memory_slots) | 21 | 21 |
| Anakart azami RAM (max_memory_gb) | 21 | 21 |
| Anakart azami RAM hızı (max_memory_speed_mts) | 21 | 21 |
| Anakart M.2 yuvası (m2_slots) | 21 | 21 |
| Anakart SATA portu (sata_ports) | 21 | 21 |
| GPU uzunluğu (length_mm) | 24 | 24 |
| GPU güç tüketimi (tdp_w) | 24 | 24 |
| GPU güç konektörü (power_connector) | 24 | 24 |
| PSU GPU konektörleri (pcie_power_connectors) | 11 | 11 |
| Soğutucu yüksekliği (height_mm) | 4 | 8 |
| Soğutucu radyatör (radiator_mm) | 4 | 8 |

## Bilinen sınırlar
- Anakart BIOS/CPU destek listesi ve BIOS sürümü katalogda olmadığı için ayrıca doğrulanamıyor.
- PCIe slot paylaşımı, M.2/SATA port devre dışı kalma koşulları ve GPU/PSU kablo adaptörleri model bazında katalogda tutulmadığından otomatik hüküm verilmez.
- Ekran kartı uzunluğu, kartın tam üretici/soğutucu varyantına göre girilmelidir; GPU çip ailesi tek başına yeterli değildir.
- PSU üretici önerisi, toplam sistemin ölçülmüş güç tüketimi değildir; yalnızca GPU üreticisinin referans sistem PSU önerisidir.

## Testler
- `node scripts/test-builder-catalog.mjs`
- `node scripts/test-builder-compatibility.mjs`
- JavaScript dosyaları için `node --check` kontrolleri
