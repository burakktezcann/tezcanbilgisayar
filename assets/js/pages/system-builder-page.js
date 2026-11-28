const processorFamilies = {
  intel: [
    { id: 'i3', name: 'Core i3', note: 'Günlük kullanım', generation: '12.–14. nesil · LGA1700', socket: 'LGA1700', models: ['i3-14100', 'i3-14100F', 'i3-13100', 'i3-13100F', 'i3-12100', 'i3-12100F'] },
    { id: 'i5', name: 'Core i5', note: 'Oyun ve çok yönlü kullanım', generation: '12.–14. nesil · LGA1700', socket: 'LGA1700', models: ['i5-14600K', 'i5-14600KF', 'i5-14500', 'i5-14400', 'i5-14400F', 'i5-13600K', 'i5-13600KF', 'i5-13400F', 'i5-12600K', 'i5-12400', 'i5-12400F'] },
    { id: 'i7', name: 'Core i7', note: 'Yüksek performans', generation: '12.–14. nesil · LGA1700', socket: 'LGA1700', models: ['i7-14700K', 'i7-14700KF', 'i7-14700F', 'i7-13700K', 'i7-13700KF', 'i7-12700K', 'i7-12700F'] },
    { id: 'i9', name: 'Core i9', note: 'Üst seviye performans', generation: '12.–14. nesil · LGA1700', socket: 'LGA1700', models: ['i9-14900K', 'i9-14900KF', 'i9-14900F', 'i9-13900K', 'i9-13900KF', 'i9-12900K', 'i9-12900KF'] },
    { id: 'i3-10-11', name: 'Core i3 · 10/11. Nesil', note: 'Önceki nesil sistemler', generation: '10.–11. nesil · LGA1200', socket: 'LGA1200', models: ['i3-10100', 'i3-10100F', 'i3-10300', 'i3-10105', 'i3-10105F', 'i3-10325', 'i3-11100B'] },
    { id: 'i5-10-11', name: 'Core i5 · 10/11. Nesil', note: 'Önceki nesil sistemler', generation: '10.–11. nesil · LGA1200', socket: 'LGA1200', models: ['i5-10400', 'i5-10400F', 'i5-10500', 'i5-10600K', 'i5-10600KF', 'i5-11400', 'i5-11400F', 'i5-11500', 'i5-11600K', 'i5-11600KF'] },
    { id: 'i7-10-11', name: 'Core i7 · 10/11. Nesil', note: 'Önceki nesil sistemler', generation: '10.–11. nesil · LGA1200', socket: 'LGA1200', models: ['i7-10700', 'i7-10700F', 'i7-10700K', 'i7-10700KF', 'i7-11700', 'i7-11700F', 'i7-11700K', 'i7-11700KF'] },
    { id: 'i9-10-11', name: 'Core i9 · 10/11. Nesil', note: 'Önceki nesil sistemler', generation: '10.–11. nesil · LGA1200', socket: 'LGA1200', models: ['i9-10850K', 'i9-10900', 'i9-10900K', 'i9-10900KF', 'i9-11900', 'i9-11900K', 'i9-11900KF'] },
    { id: 'ultra5', name: 'Core Ultra 5', note: 'Yeni nesil masaüstü', generation: 'Series 2 · LGA1851', socket: 'LGA1851', models: ['250K Plus', '250KF Plus', '245K', '245KF', '225', '225F'] },
    { id: 'ultra7', name: 'Core Ultra 7', note: 'Yeni nesil yüksek performans', generation: 'Series 2 · LGA1851', socket: 'LGA1851', models: ['270K Plus', '265K', '265KF'] },
    { id: 'ultra9', name: 'Core Ultra 9', note: 'Yeni nesil üst seviye', generation: 'Series 2 · LGA1851', socket: 'LGA1851', models: ['285K', '285'] }
  ],
  amd: [
    { id: 'ryzen5', name: 'Ryzen 5', note: 'Oyun ve çok yönlü kullanım', generation: 'Ryzen 9000 / 8000G · AM5', socket: 'AM5', models: ['9600X', '9600', '9500F', '8600G', '8500G'] },
    { id: 'ryzen7', name: 'Ryzen 7', note: 'Yüksek performans', generation: 'Ryzen 9000 / 8000G · AM5', socket: 'AM5', models: ['9850X3D', '9800X3D', '9700X', '9700F', '8700G'] },
    { id: 'ryzen9', name: 'Ryzen 9', note: 'Üst seviye performans', generation: 'Ryzen 9000 · AM5', socket: 'AM5', models: ['9950X3D2 Dual Edition', '9950X3D', '9950X', '9900X3D', '9900X'] },
    { id: 'ryzen5-7000', name: 'Ryzen 5 · 7000 Serisi', note: 'Oyun ve çok yönlü kullanım', generation: 'Ryzen 7000 · AM5', socket: 'AM5', models: ['7600X', '7600'] },
    { id: 'ryzen7-7000', name: 'Ryzen 7 · 7000 Serisi', note: 'Yüksek performans ve oyun', generation: 'Ryzen 7000 · AM5', socket: 'AM5', models: ['7800X3D', '7700X', '7700'] },
    { id: 'ryzen9-7000', name: 'Ryzen 9 · 7000 Serisi', note: 'Üst seviye üretkenlik', generation: 'Ryzen 7000 · AM5', socket: 'AM5', models: ['7950X3D', '7950X', '7900X3D', '7900X', '7900'] },
    { id: 'ryzen5-am4', name: 'Ryzen 5 · 5000 Serisi', note: 'Önceki nesil sistemler', generation: 'Ryzen 5000 · AM4', socket: 'AM4', models: ['5600', '5600X', '5600G', '5600GT', '5500', '5500GT', '5700X', '5700G', '5800X', '5800XT'] },
    { id: 'ryzen7-am4', name: 'Ryzen 7 · 5000 Serisi', note: 'Önceki nesil yüksek performans', generation: 'Ryzen 5000 · AM4', socket: 'AM4', models: ['5700X3D', '5800X3D', '5800X', '5800XT'] },
    { id: 'ryzen9-am4', name: 'Ryzen 9 · 5000 Serisi', note: 'Önceki nesil üst seviye', generation: 'Ryzen 5000 · AM4', socket: 'AM4', models: ['5900X', '5950X'] }
  ]
};

const motherboardsBySocket = {
  LGA1200: [
    { id: 'asus-tuf-z590-plus-wifi', name: 'ASUS TUF GAMING Z590-PLUS WIFI', chipset: 'Intel Z590', memory: 'DDR4', form: 'ATX', url: 'https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z590-plus-wifi/' },
    { id: 'asus-prime-b560-plus', name: 'ASUS PRIME B560-PLUS', chipset: 'Intel B560', memory: 'DDR4', form: 'ATX', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b560-plus/' },
    { id: 'msi-mag-z590-tomahawk-wifi', name: 'MSI MAG Z590 TOMAHAWK WIFI', chipset: 'Intel Z590', memory: 'DDR4', form: 'ATX', url: 'https://www.msi.com/Motherboard/MAG-Z590-TOMAHAWK-WIFI/Specification' },
    { id: 'gigabyte-z590-aorus-elite-ax', name: 'GIGABYTE Z590 AORUS ELITE AX', chipset: 'Intel Z590', memory: 'DDR4', form: 'ATX', url: 'https://www.gigabyte.com/Motherboard/Z590-AORUS-ELITE-AX-rev-10' },
    { id: 'msi-b560m-pro-vdh-wifi', name: 'MSI B560M PRO-VDH WIFI', chipset: 'Intel B560', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.msi.com/Motherboard/B560M-PRO-VDH-WIFI/Specification' }
  ],
  LGA1700: [
    { id: 'asus-tuf-b760-plus-wifi', name: 'ASUS TUF GAMING B760-PLUS WIFI', chipset: 'Intel B760', memory: 'DDR5', form: 'ATX', url: 'https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b760-plus-wifi/techspec/' },
    { id: 'asus-prime-b760m-a-d4', name: 'ASUS PRIME B760M-A D4', chipset: 'Intel B760', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.asus.com/us/motherboards-components/motherboards/prime/prime-b760m-a-d4/techspec/' },
    { id: 'msi-mag-b760-tomahawk-wifi', name: 'MSI MAG B760 TOMAHAWK WIFI', chipset: 'Intel B760', memory: 'DDR5', form: 'ATX', url: 'https://us.msi.com/Motherboard/MAG-B760-TOMAHAWK-WIFI/Specification' },
    { id: 'gigabyte-b760-gaming-x-ax', name: 'GIGABYTE B760 GAMING X AX', chipset: 'Intel B760', memory: 'DDR5', form: 'ATX' },
    { id: 'gigabyte-b760m-ds3h-ddr4', name: 'GIGABYTE B760M DS3H DDR4', chipset: 'Intel B760', memory: 'DDR4', form: 'Micro-ATX' },
    { id: 'msi-pro-b760m-a-wifi-ddr4', name: 'MSI PRO B760M-A WIFI DDR4', chipset: 'Intel B760', memory: 'DDR4', form: 'Micro-ATX' },
    { id: 'asus-prime-z790-p-wifi', name: 'ASUS PRIME Z790-P WIFI', chipset: 'Intel Z790', memory: 'DDR5', form: 'ATX' },
    { id: 'gigabyte-z790-aorus-elite-ax', name: 'GIGABYTE Z790 AORUS ELITE AX', chipset: 'Intel Z790', memory: 'DDR5', form: 'ATX' },
    { id: 'msi-pro-z790-a-max-wifi', name: 'MSI PRO Z790-A MAX WIFI', chipset: 'Intel Z790', memory: 'DDR5', form: 'ATX' },
    { id: 'asus-rog-strix-z790-e-gaming-wifi-ii', name: 'ASUS ROG STRIX Z790-E GAMING WIFI II', chipset: 'Intel Z790', memory: 'DDR5', form: 'ATX', url: 'https://rog.asus.com/motherboards/rog-strix/rog-strix-z790-e-gaming-wifi-ii/' },
    { id: 'asus-prime-z790m-plus-d4', name: 'ASUS PRIME Z790M-PLUS D4', chipset: 'Intel Z790', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-z790m-plus-d4/' },
    { id: 'msi-mag-z790-tomahawk-max-wifi', name: 'MSI MAG Z790 TOMAHAWK MAX WIFI', chipset: 'Intel Z790', memory: 'DDR5', form: 'ATX', url: 'https://www.msi.com/Motherboard/MAG-Z790-TOMAHAWK-MAX-WIFI/Specification' },
    { id: 'gigabyte-z790-aorus-elite-ax-ice', name: 'GIGABYTE Z790 AORUS ELITE AX ICE', chipset: 'Intel Z790', memory: 'DDR5', form: 'ATX', url: 'https://www.gigabyte.com/Motherboard/Z790-AORUS-ELITE-AX-ICE' },
    { id: 'asrock-b760m-pro-rs-d4', name: 'ASRock B760M Pro RS/D4', chipset: 'Intel B760', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.asrock.com/mb/Intel/B760M%20Pro%20RS-D4/' }
  ],
  LGA1851: [
    { id: 'asus-tuf-z890-plus-wifi', name: 'ASUS TUF GAMING Z890-PLUS WIFI', chipset: 'Intel Z890', memory: 'DDR5', form: 'ATX', url: 'https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-plus-wifi/techspec/' },
    { id: 'asus-prime-b860m-a-wifi', name: 'ASUS PRIME B860M-A WIFI', chipset: 'Intel B860', memory: 'DDR5', form: 'Micro-ATX', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a-wifi/' },
    { id: 'msi-pro-z890-s-wifi-pz', name: 'MSI PRO Z890-S WIFI PZ', chipset: 'Intel Z890', memory: 'DDR5', form: 'ATX', url: 'https://storage-asset.msi.com/datasheet/mb/in/PRO-Z890-S-WIFI-PZ.pdf' },
    { id: 'gigabyte-z890-aorus-elite-wifi7', name: 'GIGABYTE Z890 AORUS ELITE WIFI7', chipset: 'Intel Z890', memory: 'DDR5', form: 'ATX' },
    { id: 'msi-mag-z890-tomahawk-wifi', name: 'MSI MAG Z890 TOMAHAWK WIFI', chipset: 'Intel Z890', memory: 'DDR5', form: 'ATX' },
    { id: 'asus-rog-strix-z890-e-gaming-wifi', name: 'ASUS ROG STRIX Z890-E GAMING WIFI', chipset: 'Intel Z890', memory: 'DDR5', form: 'ATX', url: 'https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-e-gaming-wifi/' },
    { id: 'msi-mag-b860-tomahawk-wifi', name: 'MSI MAG B860 TOMAHAWK WIFI', chipset: 'Intel B860', memory: 'DDR5', form: 'ATX', url: 'https://www.msi.com/Motherboard/MAG-B860-TOMAHAWK-WIFI/Specification' },
    { id: 'gigabyte-b860-aorus-elite-wifi7', name: 'GIGABYTE B860 AORUS ELITE WIFI7', chipset: 'Intel B860', memory: 'DDR5', form: 'ATX', url: 'https://www.gigabyte.com/Motherboard/B860-AORUS-ELITE-WIFI7' }
  ],
  AM5: [
    { id: 'asus-tuf-b650-plus-wifi', name: 'ASUS TUF GAMING B650-PLUS WIFI', chipset: 'AMD B650', memory: 'DDR5', form: 'ATX', url: 'https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/techspec/' },
    { id: 'asus-prime-b650m-a-wifi-ii', name: 'ASUS PRIME B650M-A WIFI II', chipset: 'AMD B650', memory: 'DDR5', form: 'Micro-ATX', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b650m-a-wifi-ii/' },
    { id: 'gigabyte-b650-aorus-elite-ax', name: 'GIGABYTE B650 AORUS ELITE AX', chipset: 'AMD B650', memory: 'DDR5', form: 'ATX', url: 'https://www.gigabyte.com/Motherboard/B650-AORUS-ELITE-AX-rev-12/sp' },
    { id: 'msi-b650-gaming-plus-wifi', name: 'MSI B650 GAMING PLUS WIFI', chipset: 'AMD B650', memory: 'DDR5', form: 'ATX', url: 'https://us.msi.com/Motherboard/B650-GAMING-PLUS-WIFI/Specification' },
    { id: 'msi-mag-x870-tomahawk-wifi', name: 'MSI MAG X870 TOMAHAWK WIFI', chipset: 'AMD X870', memory: 'DDR5', form: 'ATX' },
    { id: 'gigabyte-x870-aorus-elite-wifi7', name: 'GIGABYTE X870 AORUS ELITE WIFI7', chipset: 'AMD X870', memory: 'DDR5', form: 'ATX' },
    { id: 'asus-tuf-b850-plus-wifi', name: 'ASUS TUF GAMING B850-PLUS WIFI', chipset: 'AMD B850', memory: 'DDR5', form: 'ATX' },
    { id: 'asus-rog-strix-x870e-e-gaming-wifi', name: 'ASUS ROG STRIX X870E-E GAMING WIFI', chipset: 'AMD X870E', memory: 'DDR5', form: 'ATX', url: 'https://rog.asus.com/motherboards/rog-strix/rog-strix-x870e-e-gaming-wifi/' },
    { id: 'msi-mag-b850-tomahawk-max-wifi', name: 'MSI MAG B850 TOMAHAWK MAX WIFI', chipset: 'AMD B850', memory: 'DDR5', form: 'ATX', url: 'https://www.msi.com/Motherboard/MAG-B850-TOMAHAWK-MAX-WIFI/Specification' },
    { id: 'gigabyte-b850-aorus-elite-wifi7', name: 'GIGABYTE B850 AORUS ELITE WIFI7', chipset: 'AMD B850', memory: 'DDR5', form: 'ATX', url: 'https://www.gigabyte.com/Motherboard/B850-AORUS-ELITE-WIFI7' },
    { id: 'asrock-b850-steel-legend-wifi', name: 'ASRock B850 Steel Legend WiFi', chipset: 'AMD B850', memory: 'DDR5', form: 'ATX', url: 'https://www.asrock.com/mb/AMD/B850%20Steel%20Legend%20WiFi/' },
    { id: 'asus-prime-x870-p-wifi', name: 'ASUS PRIME X870-P WIFI', chipset: 'AMD X870', memory: 'DDR5', form: 'ATX', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-x870-p-wifi/' }
  ],
  AM4: [
    { id: 'asus-tuf-b550-plus-wifi-ii', name: 'ASUS TUF GAMING B550-PLUS WIFI II', chipset: 'AMD B550', memory: 'DDR4', form: 'ATX', url: 'https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b550-plus-wifi-ii/' },
    { id: 'asus-prime-b550m-a-wifi-ii', name: 'ASUS PRIME B550M-A WIFI II', chipset: 'AMD B550', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b550m-a-wifi-ii/' },
    { id: 'msi-mag-b550-tomahawk-max-wifi', name: 'MSI MAG B550 TOMAHAWK MAX WIFI', chipset: 'AMD B550', memory: 'DDR4', form: 'ATX', url: 'https://www.msi.com/Motherboard/MAG-B550-TOMAHAWK-MAX-WIFI/Specification' },
    { id: 'msi-b550m-pro-vdh-wifi', name: 'MSI B550M PRO-VDH WIFI', chipset: 'AMD B550', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.msi.com/Motherboard/B550M-PRO-VDH-WIFI/Specification' },
    { id: 'gigabyte-b550-aorus-elite-v2', name: 'GIGABYTE B550 AORUS ELITE V2', chipset: 'AMD B550', memory: 'DDR4', form: 'ATX', url: 'https://www.gigabyte.com/Motherboard/B550-AORUS-ELITE-V2-rev-10' },
    { id: 'gigabyte-b550m-ds3h', name: 'GIGABYTE B550M DS3H', chipset: 'AMD B550', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.gigabyte.com/Motherboard/B550M-DS3H-rev-15' },
    { id: 'asrock-b550m-pro4', name: 'ASRock B550M Pro4', chipset: 'AMD B550', memory: 'DDR4', form: 'Micro-ATX', url: 'https://www.asrock.com/mb/AMD/B550M%20Pro4/' }
  ]
};

const ramKitsByType = {
  DDR4: [
    { id: 'kingston-fury-beast-ddr4-16', name: 'Kingston FURY Beast 16GB (2×8GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 16, code: 'KF432C16BBK2/16', url: 'https://www.kingston.com/en/memory/search?partid=KF432C16BBK2%2F16' },
    { id: 'kingston-fury-beast-ddr4-32', name: 'Kingston FURY Beast 32GB (2×16GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 32, code: 'KF432C16BBK2/32', url: 'https://www.kingston.com/en/memory/search?partid=KF432C16BBK2%2F32' },
    { id: 'kingston-fury-beast-ddr4-64', name: 'Kingston FURY Beast 64GB (2×32GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 64, code: 'KF432C16BBK2/64', url: 'https://www.kingston.com/en/memory/search?partid=KF432C16BBK2%2F64' },
    { id: 'corsair-vengeance-lpx-ddr4-16', name: 'CORSAIR VENGEANCE LPX 16GB (2×8GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 16, code: 'CMK16GX4M2E3200C16', brand: 'CORSAIR' },
    { id: 'corsair-vengeance-lpx-ddr4-32', name: 'CORSAIR VENGEANCE LPX 32GB (2×16GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 32, code: 'CMK32GX4M2E3200C16', brand: 'CORSAIR' },
    { id: 'corsair-vengeance-lpx-ddr4-64', name: 'CORSAIR VENGEANCE LPX 64GB (2×32GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 64, code: 'CMK64GX4M2E3200C16', brand: 'CORSAIR' },
    { id: 'gskill-ripjaws-v-ddr4-32', name: 'G.SKILL Ripjaws V 32GB (2×16GB)', spec: 'DDR4-3600 · CL18 · Kit of 2', capacity: 32, code: 'F4-3600C18D-32GVK', brand: 'G.SKILL', url: 'https://www.gskill.com/product/165/184/1536052590/F4-3600C18D-32GVK' },
    { id: 'gskill-ripjaws-v-ddr4-64', name: 'G.SKILL Ripjaws V 64GB (2×32GB)', spec: 'DDR4-3600 · CL18 · Kit of 2', capacity: 64, code: 'F4-3600C18D-64GVK', brand: 'G.SKILL', url: 'https://www.gskill.com/product/165/184/1536052590/F4-3600C18D-64GVK' },
    { id: 'crucial-pro-ddr4-32', name: 'Crucial Pro 32GB (2×16GB)', spec: 'DDR4-3200 · CL22 · Kit of 2', capacity: 32, code: 'CP2K16G4DFRA32A', brand: 'Crucial', url: 'https://www.crucial.com/memory/ddr4/cp2k16g4dfra32a' },
    { id: 'teamgroup-vulcan-z-ddr4-32', name: 'TeamGroup T-FORCE VULCAN Z 32GB (2×16GB)', spec: 'DDR4-3200 · CL16 · Kit of 2', capacity: 32, code: 'TLZGD432G3200HC16FDC01', brand: 'TeamGroup' }
  ],
  DDR5: [
    { id: 'kingston-fury-beast-ddr5-32', name: 'Kingston FURY Beast 32GB (2×16GB)', spec: 'DDR5-6000 · CL30 · AMD EXPO', capacity: 32, code: 'KF560C30BBEK2-32', url: 'https://www.kingston.com/en/memory/search?partid=KF560C30BBEK2-32' },
    { id: 'corsair-vengeance-ddr5-32', name: 'CORSAIR VENGEANCE 32GB (2×16GB)', spec: 'DDR5-6000 · CL36', capacity: 32, code: 'CMK32GX5M2E6000C36', url: 'https://www.corsair.com/us/en/p/memory/cmk32gx5m2e6000c36/vengeance-32gb-2x16gb-ddr5-dram-6000mt-s-c36-memory-kit-black-cmk32gx5m2e6000c36' },
    { id: 'kingston-fury-beast-ddr5-64', name: 'Kingston FURY Beast 64GB (2×32GB)', spec: 'DDR5-6000 · CL30 · AMD EXPO', capacity: 64, code: 'KF560C30BBEK2-64', url: 'https://www.kingston.com/en/memory/search?partid=KF560C30BBEK2-64' },
    { id: 'kingston-fury-beast-rgb-ddr5-32', name: 'Kingston FURY Beast RGB 32GB (2×16GB)', spec: 'DDR5-6000 · CL30 · AMD EXPO', capacity: 32, code: 'KF560C30BBEAK2-32', brand: 'Kingston' },
    { id: 'corsair-vengeance-ddr5-64', name: 'CORSAIR VENGEANCE 64GB (2×32GB)', spec: 'DDR5-6000 · CL30 · Kit of 2', capacity: 64, code: 'CMK64GX5M2B6000C30', brand: 'CORSAIR' },
    { id: 'samsung-ddr5-5600-16', name: 'Samsung DDR5 16GB (1×16GB) UDIMM', spec: 'DDR5-5600 · CL46 · UDIMM · tek modül', capacity: 16, code: 'M323R2GA3DB0-CWM', brand: 'Samsung', url: 'https://semiconductor.samsung.com/dram/module/udimm/m323r2ga3db0-cwm/' },
    { id: 'gskill-trident-z5-neo-ddr5-32', name: 'G.SKILL Trident Z5 Neo 32GB (2×16GB)', spec: 'DDR5-6000 · CL30 · AMD EXPO', capacity: 32, code: 'F5-6000J3038F16GX2-TZ5N', brand: 'G.SKILL', url: 'https://www.gskill.com/product/165/393/1662622664/F5-6000J3038F16GX2-TZ5N' },
    { id: 'gskill-trident-z5-neo-ddr5-64', name: 'G.SKILL Trident Z5 Neo 64GB (2×32GB)', spec: 'DDR5-6000 · CL30 · AMD EXPO', capacity: 64, code: 'F5-6000J3040G32GX2-TZ5N', brand: 'G.SKILL', url: 'https://www.gskill.com/product/165/393/1662622664/F5-6000J3040G32GX2-TZ5N' },
    { id: 'corsair-vengeance-ddr5-96', name: 'CORSAIR VENGEANCE 96GB (2×48GB)', spec: 'DDR5-6000 · CL30 · Kit of 2', capacity: 96, code: 'CMK96GX5M2B6000C30', brand: 'CORSAIR' },
    { id: 'kingston-fury-renegade-ddr5-32', name: 'Kingston FURY Renegade 32GB (2×16GB)', spec: 'DDR5-6400 · CL32 · XMP 3.0', capacity: 32, code: 'KF564C32RSK2-32', brand: 'Kingston' },
    { id: 'teamgroup-delta-rgb-ddr5-32', name: 'TeamGroup T-FORCE DELTA RGB 32GB (2×16GB)', spec: 'DDR5-6000 · CL38 · Kit of 2', capacity: 32, code: 'FF3D532G6000HC38ADC01', brand: 'TeamGroup' },
    { id: 'teamgroup-delta-rgb-ddr5-64', name: 'TeamGroup T-FORCE DELTA RGB 64GB (2×32GB)', spec: 'DDR5-6000 · CL38 · Kit of 2', capacity: 64, code: 'FF3D564G6000HC38ADC01', brand: 'TeamGroup' },
    { id: 'adata-xpg-lancer-ddr5-32', name: 'ADATA XPG LANCER 32GB (2×16GB)', spec: 'DDR5-6000 · CL30 · Kit of 2', capacity: 32, code: 'AX5U6000C3016G-DCLABK', brand: 'ADATA' },
    { id: 'crucial-pro-ddr5-32', name: 'Crucial Pro DDR5 32GB (2×16GB)', spec: 'DDR5-5600 · CL46 · Kit of 2', capacity: 32, code: 'CP2K16G56C46U5', brand: 'Crucial' },
    { id: 'crucial-pro-ddr5-64', name: 'Crucial Pro DDR5 64GB (2×32GB)', spec: 'DDR5-5600 · CL46 · Kit of 2', capacity: 64, code: 'CP2K32G56C46U5', brand: 'Crucial' }
  ]
};

const graphicsCards = {
  NVIDIA: [
    { id: 'geforce-rtx-5090', name: 'NVIDIA GeForce RTX 5090', series: 'RTX 50 · Blackwell · 32 GB GDDR7', psuMin: 1000 },
    { id: 'geforce-rtx-5080', name: 'NVIDIA GeForce RTX 5080', series: 'RTX 50 · Blackwell · 16 GB GDDR7', psuMin: 850 },
    { id: 'geforce-rtx-5070-ti', name: 'NVIDIA GeForce RTX 5070 Ti', series: 'RTX 50 · Blackwell · 16 GB GDDR7', psuMin: 750 },
    { id: 'geforce-rtx-5070', name: 'NVIDIA GeForce RTX 5070', series: 'RTX 50 · Blackwell · 12 GB GDDR7', psuMin: 650 },
    { id: 'geforce-rtx-5060-ti', name: 'NVIDIA GeForce RTX 5060 Ti', series: 'RTX 50 · Blackwell · 8 / 16 GB GDDR7', psuMin: 600 },
    { id: 'geforce-rtx-5060', name: 'NVIDIA GeForce RTX 5060', series: 'RTX 50 · Blackwell · 8 GB GDDR7', psuMin: 550 },
    { id: 'geforce-rtx-5050', name: 'NVIDIA GeForce RTX 5050', series: 'RTX 50 · Blackwell · 8 GB GDDR7', psuMin: 550 },
    { id: 'geforce-rtx-4090', name: 'NVIDIA GeForce RTX 4090', series: 'RTX 40 · Ada Lovelace · 24 GB GDDR6X', psuMin: 850 },
    { id: 'geforce-rtx-4080-super', name: 'NVIDIA GeForce RTX 4080 SUPER', series: 'RTX 40 · Ada Lovelace · 16 GB GDDR6X', psuMin: 750 },
    { id: 'geforce-rtx-4080', name: 'NVIDIA GeForce RTX 4080', series: 'RTX 40 · Ada Lovelace · 16 GB GDDR6X', psuMin: 750 },
    { id: 'geforce-rtx-4070-ti-super', name: 'NVIDIA GeForce RTX 4070 Ti SUPER', series: 'RTX 40 · Ada Lovelace · 16 GB GDDR6X', psuMin: 700 },
    { id: 'geforce-rtx-4070-ti', name: 'NVIDIA GeForce RTX 4070 Ti', series: 'RTX 40 · Ada Lovelace · 12 GB GDDR6X', psuMin: 700 },
    { id: 'geforce-rtx-4070-super', name: 'NVIDIA GeForce RTX 4070 SUPER', series: 'RTX 40 · Ada Lovelace · 12 GB GDDR6X', psuMin: 650 },
    { id: 'geforce-rtx-4070', name: 'NVIDIA GeForce RTX 4070', series: 'RTX 40 · Ada Lovelace · 12 GB GDDR6X', psuMin: 650 },
    { id: 'geforce-rtx-4060-ti', name: 'NVIDIA GeForce RTX 4060 Ti', series: 'RTX 40 · Ada Lovelace · 8 / 16 GB GDDR6', psuMin: 550 },
    { id: 'geforce-rtx-4060', name: 'NVIDIA GeForce RTX 4060', series: 'RTX 40 · Ada Lovelace · 8 GB GDDR6', psuMin: 550 },
    { id: 'geforce-rtx-3090', name: 'NVIDIA GeForce RTX 3090', series: 'RTX 30 · Ampere · 24 GB GDDR6X', psuMin: 750 },
    { id: 'geforce-rtx-3080-ti', name: 'NVIDIA GeForce RTX 3080 Ti', series: 'RTX 30 · Ampere · 12 GB GDDR6X', psuMin: 750 },
    { id: 'geforce-rtx-3080', name: 'NVIDIA GeForce RTX 3080', series: 'RTX 30 · Ampere · 10 / 12 GB GDDR6X', psuMin: 750 },
    { id: 'geforce-rtx-3070-ti', name: 'NVIDIA GeForce RTX 3070 Ti', series: 'RTX 30 · Ampere · 8 GB GDDR6X', psuMin: 650 },
    { id: 'geforce-rtx-3070', name: 'NVIDIA GeForce RTX 3070', series: 'RTX 30 · Ampere · 8 GB GDDR6', psuMin: 650 },
    { id: 'geforce-rtx-3060-ti', name: 'NVIDIA GeForce RTX 3060 Ti', series: 'RTX 30 · Ampere · 8 GB GDDR6', psuMin: 600 },
    { id: 'geforce-rtx-3060', name: 'NVIDIA GeForce RTX 3060', series: 'RTX 30 · Ampere · 8 / 12 GB GDDR6', psuMin: 550 },
    { id: 'geforce-rtx-3050', name: 'NVIDIA GeForce RTX 3050', series: 'RTX 30 · Ampere · 6 / 8 GB GDDR6', psuMin: 550 },
    { id: 'geforce-gtx-1660-super', name: 'NVIDIA GeForce GTX 1660 SUPER', series: 'GTX 16 · Turing · 6 GB GDDR6', psuMin: 450 },
    { id: 'asus-tuf-rtx-4060-ti-8gb', name: 'ASUS TUF Gaming GeForce RTX 4060 Ti OC 8GB', series: 'RTX 4060 Ti · GDDR6 · 8 GB · 650 W öneri', psuMin: 650, brand: 'ASUS' },
    { id: 'msi-rtx-4060-ti-ventus-8gb', name: 'MSI GeForce RTX 4060 Ti VENTUS 2X BLACK 8G OC', series: 'RTX 4060 Ti · GDDR6 · 8 GB', psuMin: 550, brand: 'MSI' },
    { id: 'gigabyte-rtx-4060-ti-gaming-oc-8gb', name: 'GIGABYTE GeForce RTX 4060 Ti GAMING OC 8G', series: 'RTX 4060 Ti · GDDR6 · 8 GB', psuMin: 550, brand: 'GIGABYTE' },
    { id: 'asus-tuf-rtx-4070-super-oc', name: 'ASUS TUF Gaming GeForce RTX 4070 SUPER OC', series: 'RTX 4070 SUPER · GDDR6X · 12 GB', psuMin: 750, brand: 'ASUS' },
    { id: 'zotac-rtx-4060-ti-twin-edge-8gb', name: 'ZOTAC GAMING GeForce RTX 4060 Ti Twin Edge 8GB', series: 'RTX 4060 Ti · GDDR6 · 8 GB', psuMin: 550, brand: 'ZOTAC' },
    { id: 'gigabyte-rtx-5070-gaming-oc', name: 'GIGABYTE GeForce RTX 5070 GAMING OC 12G', series: 'RTX 5070 · GDDR7 · 12 GB', psuMin: 750, brand: 'GIGABYTE' },
    { id: 'asus-tuf-rtx-5070-oc', name: 'ASUS TUF Gaming GeForce RTX 5070 OC 12GB', series: 'RTX 5070 · GDDR7 · 12 GB', psuMin: 750, brand: 'ASUS' },
    { id: 'msi-rtx-5070-ventus-3x-oc', name: 'MSI GeForce RTX 5070 12G VENTUS 3X OC', series: 'RTX 5070 · GDDR7 · 12 GB', psuMin: 650, brand: 'MSI' },
    { id: 'gigabyte-rtx-5070-ti-gaming-oc', name: 'GIGABYTE GeForce RTX 5070 Ti GAMING OC 16G', series: 'RTX 5070 Ti · GDDR7 · 16 GB', psuMin: 750, brand: 'GIGABYTE' },
    { id: 'asus-prime-rtx-5070-ti-oc', name: 'ASUS Prime GeForce RTX 5070 Ti OC 16GB', series: 'RTX 5070 Ti · GDDR7 · 16 GB', psuMin: 750, brand: 'ASUS' },
    { id: 'msi-rtx-5060-ti-ventus-2x-oc', name: 'MSI GeForce RTX 5060 Ti 16G VENTUS 2X OC PLUS', series: 'RTX 5060 Ti · GDDR7 · 16 GB', psuMin: 600, brand: 'MSI' }
  ],
  AMD: [
    { id: 'radeon-rx-9070-xt', name: 'AMD Radeon RX 9070 XT', series: 'RX 9000 · RDNA 4 · 16 GB GDDR6', psuMin: 750 },
    { id: 'radeon-rx-9070', name: 'AMD Radeon RX 9070', series: 'RX 9000 · RDNA 4 · 16 GB GDDR6', psuMin: 650 },
    { id: 'radeon-rx-9070-gre', name: 'AMD Radeon RX 9070 GRE', series: 'RX 9000 · RDNA 4 · 12 GB GDDR6', psuMin: 750 },
    { id: 'radeon-rx-9060-xt', name: 'AMD Radeon RX 9060 XT', series: 'RX 9000 · RDNA 4 · 8 / 16 GB GDDR6', psuMin: 650 },
    { id: 'radeon-rx-7900-xtx', name: 'AMD Radeon RX 7900 XTX', series: 'RX 7000 · RDNA 3 · 24 GB GDDR6', psuMin: 800 },
    { id: 'radeon-rx-7900-xt', name: 'AMD Radeon RX 7900 XT', series: 'RX 7000 · RDNA 3 · 20 GB GDDR6', psuMin: 750 },
    { id: 'radeon-rx-7900-gre', name: 'AMD Radeon RX 7900 GRE', series: 'RX 7000 · RDNA 3 · 16 GB GDDR6', psuMin: 700 },
    { id: 'radeon-rx-7800-xt', name: 'AMD Radeon RX 7800 XT', series: 'RX 7000 · RDNA 3 · 16 GB GDDR6', psuMin: 700 },
    { id: 'radeon-rx-7700-xt', name: 'AMD Radeon RX 7700 XT', series: 'RX 7000 · RDNA 3 · 12 GB GDDR6', psuMin: 700 },
    { id: 'radeon-rx-7600-xt', name: 'AMD Radeon RX 7600 XT', series: 'RX 7000 · RDNA 3 · 16 GB GDDR6', psuMin: 650 },
    { id: 'radeon-rx-7600', name: 'AMD Radeon RX 7600', series: 'RX 7000 · RDNA 3 · 8 GB GDDR6', psuMin: 550 },
    { id: 'radeon-rx-6750-xt', name: 'AMD Radeon RX 6750 XT', series: 'RX 6000 · RDNA 2 · 12 GB GDDR6', psuMin: 650 },
    { id: 'radeon-rx-6700-xt', name: 'AMD Radeon RX 6700 XT', series: 'RX 6000 · RDNA 2 · 12 GB GDDR6', psuMin: 650 },
    { id: 'radeon-rx-6650-xt', name: 'AMD Radeon RX 6650 XT', series: 'RX 6000 · RDNA 2 · 8 GB GDDR6', psuMin: 600 },
    { id: 'radeon-rx-6600-xt', name: 'AMD Radeon RX 6600 XT', series: 'RX 6000 · RDNA 2 · 8 GB GDDR6', psuMin: 600 },
    { id: 'radeon-rx-6600', name: 'AMD Radeon RX 6600', series: 'RX 6000 · RDNA 2 · 8 GB GDDR6', psuMin: 550 },
    { id: 'gigabyte-rx-9070-xt-gaming-oc', name: 'GIGABYTE Radeon RX 9070 XT GAMING OC 16G', series: 'RX 9070 XT · GDDR6 · 16 GB', psuMin: 850, brand: 'GIGABYTE' },
    { id: 'asus-tuf-rx-9070-xt-oc', name: 'ASUS TUF Gaming Radeon RX 9070 XT OC 16GB', series: 'RX 9070 XT · GDDR6 · 16 GB', psuMin: 850, brand: 'ASUS' },
    { id: 'asus-prime-rx-9070-xt-oc', name: 'ASUS Prime Radeon RX 9070 XT OC 16GB', series: 'RX 9070 XT · GDDR6 · 16 GB', psuMin: 850, brand: 'ASUS' },
    { id: 'sapphire-pulse-rx-7800-xt', name: 'SAPPHIRE PULSE Radeon RX 7800 XT 16GB', series: 'RX 7800 XT · GDDR6 · 16 GB', psuMin: 700, brand: 'Sapphire' },
    { id: 'powercolor-hellhound-rx-7800-xt', name: 'PowerColor Hellhound Radeon RX 7800 XT 16GB', series: 'RX 7800 XT · GDDR6 · 16 GB', psuMin: 700, brand: 'PowerColor' },
    { id: 'xfx-qick-rx-7800-xt', name: 'XFX SPEEDSTER QICK 319 Radeon RX 7800 XT', series: 'RX 7800 XT · GDDR6 · 16 GB', psuMin: 700, brand: 'XFX' },
    { id: 'gigabyte-rx-7600-xt-gaming-oc', name: 'GIGABYTE Radeon RX 7600 XT GAMING OC 16G', series: 'RX 7600 XT · GDDR6 · 16 GB', psuMin: 650, brand: 'GIGABYTE' }
  ]
};

const storageProducts = {
  nvme: [
    { id: 'samsung-990-evo-plus-1tb', name: 'Samsung 990 EVO Plus 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4 / 5.0 x2', capacity: '1 TB', code: 'MZ-V9S1T0BW', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/990-evo-plus/' },
    { id: 'samsung-990-evo-plus-2tb', name: 'Samsung 990 EVO Plus 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4 / 5.0 x2', capacity: '2 TB', code: 'MZ-V9S2T0BW', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/990-evo-plus/' },
    { id: 'kingston-nv3-1tb', name: 'Kingston NV3 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'SNV3S/1000G', url: 'https://www.kingston.com/en/ssd/nv3-nvme-pcie-ssd' },
    { id: 'kingston-nv3-2tb', name: 'Kingston NV3 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '2 TB', code: 'SNV3S/2000G', url: 'https://www.kingston.com/en/ssd/nv3-nvme-pcie-ssd' },
    { id: 'crucial-p3-plus-1tb', name: 'Crucial P3 Plus 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'CT1000P3PSSD8' },
    { id: 'crucial-p3-plus-2tb', name: 'Crucial P3 Plus 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '2 TB', code: 'CT2000P3PSSD8' },
    { id: 'wd-black-sn850x-1tb', name: 'WD_BLACK SN850X 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'WDS100T2X0E' },
    { id: 'wd-black-sn850x-2tb', name: 'WD_BLACK SN850X 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '2 TB', code: 'WDS200T2X0E' },
    { id: 'samsung-990-pro-1tb', name: 'Samsung 990 PRO 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'MZ-V9P1T0BW', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/990-pro/' },
    { id: 'samsung-990-pro-2tb', name: 'Samsung 990 PRO 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '2 TB', code: 'MZ-V9P2T0BW', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/990-pro/' },
    { id: 'kingston-kc3000-1tb', name: 'Kingston KC3000 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4 · 3D TLC NAND', capacity: '1 TB', code: 'SKC3000S/1024G', url: 'https://www.kingston.com/en/ssd/kc3000-nvme-m2-solid-state-drive' },
    { id: 'kingston-kc3000-2tb', name: 'Kingston KC3000 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4 · 3D TLC NAND', capacity: '2 TB', code: 'SKC3000D/2048G', url: 'https://www.kingston.com/en/ssd/kc3000-nvme-m2-solid-state-drive' },
    { id: 'wd-black-sn770-1tb', name: 'WD_BLACK SN770 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'WDS100T3X0E', url: 'https://www.westerndigital.com/products/internal-drives/wd-black-sn770-nvme-ssd' },
    { id: 'lexar-nm790-1tb', name: 'Lexar NM790 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'LNM790X001T-RNNNG', url: 'https://www.lexar.com/product/lexar-nm790-m-2-2280-pcie-gen-4x4-nvme-ssd/' },
    { id: 'lexar-nm790-2tb', name: 'Lexar NM790 2TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '2 TB', code: 'LNM790X002T-RNNNG', url: 'https://www.lexar.com/product/lexar-nm790-m-2-2280-pcie-gen-4x4-nvme-ssd/' },
    { id: 'corsair-mp600-core-xt-1tb', name: 'CORSAIR MP600 CORE XT 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'CSSD-F1000GBMP600CXT', url: 'https://www.corsair.com/us/en/p/data-storage/cssd-f1000gbmp600cxt/mp600-core-xt-1tb-pcie-gen-4-x4-nvme-m-2-ssd-cssd-f1000gbmp600cxt' },
    { id: 'crucial-t500-1tb', name: 'Crucial T500 1TB', spec: 'NVMe M.2 2280 · PCIe 4.0 x4', capacity: '1 TB', code: 'CT1000T500SSD8', url: 'https://www.crucial.com/ssd/t500/ct1000t500ssd8' }
  ],
  sata: [
    { id: 'crucial-mx500-1tb', name: 'Crucial MX500 1TB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '1 TB', code: 'CT1000MX500SSD1', url: 'https://www.crucial.com/ssd/mx500/ct1000mx500ssd1' },
    { id: 'samsung-870-evo-1tb', name: 'Samsung 870 EVO 1TB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '1 TB', code: 'MZ-77E1T0', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/870-evo/' },
    { id: 'samsung-870-evo-2tb', name: 'Samsung 870 EVO 2TB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '2 TB', code: 'MZ-77E2T0' },
    { id: 'crucial-mx500-2tb', name: 'Crucial MX500 2TB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '2 TB', code: 'CT2000MX500SSD1' },
    { id: 'samsung-870-evo-500gb', name: 'Samsung 870 EVO 500GB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '500 GB', code: 'MZ-77E500', url: 'https://semiconductor.samsung.com/consumer-storage/internal-ssd/870-evo/' },
    { id: 'kingston-kc600-1tb', name: 'Kingston KC600 1TB', spec: '2.5 inç · SATA 6Gb/s · 3D TLC NAND', capacity: '1 TB', code: 'SKC600/1024G', url: 'https://www.kingston.com/en/ssd/kc600-sata-solid-state-drive' },
    { id: 'wd-blue-sa510-1tb', name: 'WD Blue SA510 1TB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '1 TB', code: 'WDS100T3B0A', url: 'https://www.westerndigital.com/products/internal-drives/wd-blue-sa510-sata-2-5-ssd' },
    { id: 'sandisk-ultra-3d-1tb', name: 'SanDisk Ultra 3D 1TB', spec: '2.5 inç · SATA 6Gb/s · SSD', capacity: '1 TB', code: 'SDSSDH3-1T00-G26', url: 'https://www.westerndigital.com/products/internal-drives/sandisk-ultra-3d-sata-ssd' }
  ],
  hdd: [
    { id: 'wd-blue-1tb', name: 'WD Blue 1TB Desktop HDD', spec: '3.5 inç · SATA · 7200 RPM · 64 MB önbellek', capacity: '1 TB', code: 'WD10EZEX', url: 'https://www.wd.com/content/store/en-in/products/internal-drives/wd-blue-desktop-sata-hdd.html' },
    { id: 'wd-blue-2tb', name: 'WD Blue 2TB Desktop HDD', spec: '3.5 inç · SATA · 7200 RPM · 256 MB önbellek', capacity: '2 TB', code: 'WD20EZBX', url: 'https://www.wd.com/content/store/en-in/products/internal-drives/wd-blue-desktop-sata-hdd.html' },
    { id: 'seagate-barracuda-4tb', name: 'Seagate BarraCuda 4TB', spec: '3.5 inç · SATA 6Gb/s · 5400 RPM · 256 MB önbellek', capacity: '4 TB', code: 'ST4000DM004', url: 'https://www.seagate.com/as/en/support/internal-hard-drives/desktop-hard-drives/barracuda-3-5/' },
    { id: 'seagate-barracuda-2tb', name: 'Seagate BarraCuda 2TB', spec: '3.5 inç · SATA 6Gb/s · 7200 RPM · 256 MB önbellek', capacity: '2 TB', code: 'ST2000DM008', url: 'https://www.seagate.com/as/en/support/internal-hard-drives/desktop-hard-drives/barracuda-3-5/' },
    { id: 'seagate-barracuda-8tb', name: 'Seagate BarraCuda 8TB', spec: '3.5 inç · SATA 6Gb/s · 5400 RPM', capacity: '8 TB', code: 'ST8000DM004', url: 'https://www.seagate.com/as/en/support/internal-hard-drives/desktop-hard-drives/barracuda-3-5/' },
    { id: 'wd-blue-4tb', name: 'WD Blue 4TB Desktop HDD', spec: '3.5 inç · SATA · 5400 RPM · 256 MB önbellek', capacity: '4 TB', code: 'WD40EZAX', url: 'https://www.wd.com/content/store/en-in/products/internal-drives/wd-blue-desktop-sata-hdd.html' }
  ]
};

const pcCases = [
  { id: 'nzxt-h5-flow', name: 'NZXT H5 Flow', supports: ['ATX', 'Micro-ATX'], gpu: 410, cooler: 170, psu: 200, radiators: [120, 140, 240, 280, 360], note: 'Mid-tower · hava akışlı ön panel', url: 'https://nzxt.com/products/h5-flow' },
  { id: 'corsair-4000d-airflow', name: 'CORSAIR 4000D Airflow', supports: ['ATX', 'Micro-ATX'], gpu: 360, cooler: 170, psu: 220, radiators: [120, 140, 240, 280, 360], note: 'Mid-tower · mesh ön panel', url: 'https://www.corsair.com/us/en/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww' },
  { id: 'asus-prime-ap201', name: 'ASUS Prime AP201', supports: ['Micro-ATX'], gpu: 338, cooler: 170, psu: 180, radiators: [120, 140, 240, 280], note: 'Kompakt kasa · Micro-ATX / Mini-ITX', url: 'https://www.asus.com/us/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/' },
  { id: 'cooler-master-q300l', name: 'Cooler Master MasterBox Q300L', supports: ['Micro-ATX'], gpu: 360, cooler: 159, psu: 160, radiators: [120, 240], note: 'Mini tower · Micro-ATX / Mini-ITX', url: 'https://www.coolermaster.com/en-us/products/masterbox-q300l.html' },
  { id: 'corsair-3000d-airflow', name: 'CORSAIR 3000D AIRFLOW', supports: ['ATX', 'Micro-ATX'], gpu: 360, cooler: 170, psu: 220, radiators: [120, 240, 280, 360], note: 'Mid-tower · hava akışı odaklı ön panel', url: 'https://www.corsair.com/ww/en/p/pc-cases/CC-9011251-WW/3000d-tempered-glass-mid-tower-black-cc-9011251-ww' },
  { id: 'corsair-5000d-airflow', name: 'CORSAIR 5000D AIRFLOW', supports: ['ATX', 'Micro-ATX'], gpu: 400, cooler: 170, psu: 250, radiators: [120, 240, 280, 360], note: 'Mid-tower · geniş iç hacim ve hava akışı', url: 'https://www.corsair.com/us/en/c/pc-cases/mid-tower' },
  { id: 'nzxt-h6-flow', name: 'NZXT H6 Flow', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 365, cooler: 163, psu: 200, radiators: [120, 240, 280, 360], note: 'Çift bölmeli mid-tower · panoramik cam', url: 'https://nzxt.com/products/h6-flow' },
  { id: 'fractal-pop-air', name: 'Fractal Design Pop Air', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 405, cooler: 170, psu: 170, radiators: [120, 240, 280], note: 'Mid-tower · mesh ön panel', url: 'https://www.fractal-design.com/products/cases/pop/pop-air/' },
  { id: 'lian-li-lancool-216', name: 'Lian Li LANCOOL 216', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 392, cooler: 180, psu: 220, radiators: [120, 240, 280, 360], note: 'Mid-tower · yüksek hava akışlı ön panel', url: 'https://lian-li.com/product/lancool-216/' },
  { id: 'corsair-3500x', name: 'CORSAIR 3500X', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 410, cooler: 170, psu: 180, radiators: [120, 240, 280, 360], note: 'Mid-tower · panoramik cam tasarım', url: 'https://www.corsair.com/us/en/p/pc-cases/cc-9011276-ww/3500x-mid-tower-pc-case-cc-9011276-ww' },
  { id: 'nzxt-h7-flow', name: 'NZXT H7 Flow', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 410, cooler: 185, psu: 200, radiators: [120, 140, 240, 280, 360, 420], note: 'Mid-tower · geniş hava akışı', url: 'https://nzxt.com/products/h7-flow' },
  { id: 'fractal-north', name: 'Fractal Design North', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 355, cooler: 170, psu: 155, radiators: [120, 240, 280, 360], note: 'Mid-tower · ahşap ön panel detayları', url: 'https://www.fractal-design.com/products/cases/north/north/charcoal-black-tg-dark/' },
  { id: 'lian-li-o11-dynamic-evo', name: 'Lian Li O11 Dynamic EVO', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 426, cooler: 167, psu: 220, radiators: [120, 240, 280, 360], note: 'Çift bölmeli mid-tower · çoklu radyatör desteği', url: 'https://lian-li.com/product/o11-dynamic-evo/' },
  { id: 'montech-air-903-max', name: 'MONTECH AIR 903 MAX', supports: ['ATX', 'Micro-ATX', 'Mini-ITX'], gpu: 400, cooler: 180, psu: 240, radiators: [120, 240, 280, 360], note: 'Mid-tower · mesh ön panel ve dört fan', url: 'https://www.montechpc.com/en/products_detail.php?nid=355' }
];

const cpuCoolers = [
  { id: 'bequiet-pure-rock-3-black', name: 'be quiet! PURE ROCK 3 Black', type: 'Hava soğutma', height: 154, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '154 mm · 190 W TDP · 120 mm fan', url: 'https://www.bequiet.com/en/cpucooler/5591' },
  { id: 'arctic-liquid-freezer-iii-pro-240', name: 'ARCTIC Liquid Freezer III Pro 240', type: 'Sıvı soğutma', radiator: 240, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '240 mm radyatör · 38 mm radyatör kalınlığı', url: 'https://www.arctic.de/en/Liquid-Freezer-III-Pro-240/ACFRE00178A' },
  { id: 'nzxt-kraken-plus-240', name: 'NZXT Kraken Plus 240', type: 'Sıvı soğutma', radiator: 240, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '240 mm radyatör · LCD ekran', url: 'https://nzxt.com/products/kraken-plus-240' },
  { id: 'arctic-liquid-freezer-iii-360', name: 'ARCTIC Liquid Freezer III 360', type: 'Sıvı soğutma', radiator: 360, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '360 mm radyatör · PWM fanlar', url: 'https://www.arctic.de/en/Liquid-Freezer-III-360' },
  { id: 'arctic-freezer-36', name: 'ARCTIC Freezer 36', type: 'Hava soğutma', height: 159, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '159 mm · çift kule fan düzeni', url: 'https://www.arctic.de/en/Freezer-36/ACFRE00121A' },
  { id: 'cooler-master-hyper-212-halo', name: 'Cooler Master Hyper 212 Halo Black', type: 'Hava soğutma', height: 154, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '154 mm · 120 mm Halo fan', url: 'https://www.coolermaster.com/en-global/products/hyper-212-halo-black/' },
  { id: 'deepcool-ak620', name: 'DeepCool AK620', type: 'Hava soğutma', height: 160, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '160 mm · çift kule · çift 120 mm fan', url: 'https://www.deepcool.com/products/Cooling/cpuaircoolers/AK620High-PerformanceDualTowerCPU-Cooler/2021/13067.shtml' },
  { id: 'nzxt-kraken-plus-360', name: 'NZXT Kraken Plus 360', type: 'Sıvı soğutma', radiator: 360, sockets: ['LGA1700', 'LGA1851', 'AM5'], spec: '360 mm radyatör · LCD ekran', url: 'https://nzxt.com/products/kraken-plus-360' },
  { id: 'noctua-nh-d15-g2', name: 'Noctua NH-D15 G2', type: 'Hava soğutma', height: 168, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'], spec: '168 mm · çift kule · 2×140 mm fan', url: 'https://noctua.at/en/nh-d15-g2' },
  { id: 'deepcool-ak400', name: 'DeepCool AK400', type: 'Hava soğutma', height: 155, sockets: ['LGA1200', 'LGA1700', 'LGA1851', 'AM4', 'AM5'], spec: '155 mm · tek kule · 120 mm fan', url: 'https://www.deepcool.com/products/Cooling/cpuaircoolers/AK400-ZERO-DARK-PLUS/2022/15946.shtml' },
  { id: 'thermalright-peerless-assassin-120-se', name: 'Thermalright Peerless Assassin 120 SE', type: 'Hava soğutma', height: 155, sockets: ['LGA1200', 'LGA1700', 'LGA1851', 'AM4', 'AM5'], spec: '155 mm · çift kule · çift 120 mm fan', url: 'https://www.thermalright.com/product/peerless-assassin-120-se/' },
  { id: 'corsair-nautilus-360-rs', name: 'CORSAIR NAUTILUS 360 RS', type: 'Sıvı soğutma', radiator: 360, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'], spec: '360 mm radyatör · üç adet 120 mm fan', url: 'https://www.corsair.com/us/en/p/cpu-coolers/cw-9060095-ww/nautilus-360-rs-liquid-cpu-cooler-cw-9060095-ww' },
  { id: 'arctic-liquid-freezer-iii-280', name: 'ARCTIC Liquid Freezer III 280', type: 'Sıvı soğutma', radiator: 280, sockets: ['LGA1700', 'LGA1851', 'AM4', 'AM5'], spec: '280 mm radyatör · çift 140 mm fan', url: 'https://www.arctic.de/en/Liquid-Freezer-III-280/ACFRE00135A' },
  { id: 'thermalright-phantom-spirit-120-se', name: 'Thermalright Phantom Spirit 120 SE', type: 'Hava soğutma', height: 154, sockets: ['LGA1200', 'LGA1700', 'LGA1851', 'AM4', 'AM5'], spec: '154 mm · çift kule · çift 120 mm fan', url: 'https://www.thermalright.com/product/phantom-spirit-120-se/' }
];

const powerSupplies = [
  { id: 'corsair-rm650e', name: 'CORSAIR RM650e (2025)', watts: 650, length: 140, spec: '80 PLUS Gold · ATX 3.1 · 12V-2x6', url: 'https://www.corsair.com/us/en/p/psu/cp-9020302-na/rme-series-rm650e-fully-modular-low-noise-atx-power-supply-cp-9020302-na' },
  { id: 'seasonic-focus-gx-750', name: 'Seasonic FOCUS GX-750', watts: 750, length: 140, spec: '80 PLUS Gold · tam modüler', url: 'https://seasonic.com/focus-gx/' },
  { id: 'corsair-rm750e', name: 'CORSAIR RM750e (2025)', watts: 750, length: 140, spec: '80 PLUS Gold · ATX 3.1 · 12V-2x6', url: 'https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/' },
  { id: 'msi-mag-a850gl', name: 'MSI MAG A850GL PCIE5', watts: 850, length: 140, spec: '80 PLUS Gold · PCIe 5.0 · tam modüler', url: 'https://www.msi.com/Power-Supply/MAG-A850GL-PCIE5/Specification' },
  { id: 'corsair-rm850e', name: 'CORSAIR RM850e (2025)', watts: 850, length: 140, spec: '80 PLUS Gold · ATX 3.1 · 12V-2x6', url: 'https://www.corsair.com/us/en/p/psu/cp-9020336-na/rm850e-atx-3-1-low-noise-atx-power-supply-with-thermalprotect-12v-2x6-cable-cp-9020336-na' },
  { id: 'corsair-rm1000e', name: 'CORSAIR RM1000e (2025)', watts: 1000, length: 140, spec: '80 PLUS Gold · ATX 3.1 · 12V-2x6', url: 'https://www.corsair.com/us/en/p/psu/cp-9020337-na/rm1000e-atx-3-1-low-noise-atx-power-supply-with-thermalprotect-12v-2x6-cable-cp-9020337-na' },
  { id: 'seasonic-focus-gx-850', name: 'Seasonic FOCUS GX-850', watts: 850, length: 140, spec: '80 PLUS Gold · tam modüler · ATX', url: 'https://seasonic.com/focus-gx-atx-3/' },
  { id: 'seasonic-focus-gx-1000', name: 'Seasonic FOCUS GX-1000', watts: 1000, length: 140, spec: '80 PLUS Gold · tam modüler · ATX', url: 'https://seasonic.com/focus-gx-atx-3/' },
  { id: 'msi-mag-a750gl-pcie5', name: 'MSI MAG A750GL PCIE5', watts: 750, length: 140, spec: '80 PLUS Gold · tam modüler · PCIe 5.0', url: 'https://www.msi.com/Power-Supply/MAG-A750GL-PCIE5' },
  { id: 'corsair-rm750x', name: 'CORSAIR RM750x', watts: 750, length: 160, spec: '80 PLUS Gold · tam modüler · ATX', url: 'https://www.corsair.com/us/en/c/psu' },
  { id: 'bequiet-pure-power-12-m-850w', name: 'be quiet! Pure Power 12 M 850W', watts: 850, length: 160, spec: '80 PLUS Gold · tam modüler · ATX 3.1', url: 'https://www.bequiet.com/en/powersupply/4073' },
  { id: 'bequiet-pure-power-12-m-650w', name: 'be quiet! Pure Power 12 M 650W', watts: 650, length: 160, spec: '80 PLUS Gold · ATX 3.1 · PCIe 5.1', url: 'https://www.bequiet.com/en/powersupply/4071' },
  { id: 'seasonic-vertex-gx-850', name: 'Seasonic VERTEX GX-850', watts: 850, length: 160, spec: '80 PLUS Gold · tam modüler · ATX 3.0', url: 'https://seasonic.com/vertex-gx/' },
  { id: 'msi-mag-a1000gl-pcie5', name: 'MSI MAG A1000GL PCIE5', watts: 1000, length: 150, spec: '80 PLUS Gold · tam modüler · PCIe 5.0', url: 'https://www.msi.com/Power-Supply/MAG-A1000GL-PCIE5' },
  { id: 'fsp-hydro-g-pro-850', name: 'FSP Hydro G PRO 850W', watts: 850, length: 150, spec: '80 PLUS Gold · tam modüler · ATX', url: 'https://www.fsplifestyle.com/en/product/HYDROGPRO850W.html' },
  { id: 'thermaltake-toughpower-gf-a3-850', name: 'Thermaltake Toughpower GF A3 850W', watts: 850, length: 140, spec: '80 PLUS Gold · tam modüler · PCIe 5.0', url: 'https://www.thermaltake.com/toughpower-gf-a3-850w-gold-tt-premium-edition.html' },
  { id: 'corsair-rm1200x-shift', name: 'CORSAIR RM1200x SHIFT', watts: 1200, length: 180, spec: '80 PLUS Gold · ATX 3.1 · yandan bağlantılar', url: 'https://www.corsair.com/us/en/p/psu/cp-9020254-na/rm1200x-shift-fully-modular-atx-power-supply-cp-9020254-na' }
];

// The builder's selectable parts are hydrated from the same catalog used by the store/admin.
// The legacy arrays below are retained only as a migration map for saved selections and as an offline fallback.
const legacyBuilderData = {
  families: Object.values(processorFamilies).flat(),
  motherboards: Object.values(motherboardsBySocket).flat(),
  ram: Object.values(ramKitsByType).flat(),
  gpu: Object.values(graphicsCards).flat(),
  storage: Object.values(storageProducts).flat(),
  cases: [...pcCases], coolers: [...cpuCoolers], psus: [...powerSupplies]
};
let builderCatalogProducts = [];
let builderCatalogSource = 'fallback';
const normalizeBuilderText = value => String(value ?? '').trim().toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, ' ').trim();
const slugBuilderValue = value => normalizeBuilderText(value).replace(/\s+/g, '-');
const canonicalSocket = value => String(value || '').toUpperCase().replace(/\s+/g, '');
function findLegacyItem(items, product, keys = ['name']) {
  const targetValues = [product.name, product.model, product.sku].filter(Boolean).map(normalizeBuilderText);
  return items.find(item => keys.some(key => targetValues.includes(normalizeBuilderText(item[key])))) || null;
}
function preserveLegacyId(items, product, keys = ['name']) {
  return findLegacyItem(items, product, keys)?.id || product.id;
}
function catalogProductImage(product) {
  const value = String(product?.image || '').trim();
  if (/^assets\/products\/[A-Za-z0-9._/-]+$/.test(value) && !value.includes('..')) return value;
  if (/^https:\/\/[A-Za-z0-9.-]+\/storage\/v1\/object\/public\/product-images\/[A-Za-z0-9._/-]+$/.test(value)) return value;
  return '';
}
function productVisual(product, compact = false) {
  const visual = document.createElement('span');
  visual.className = `builder-product-visual${compact ? ' is-compact' : ''}${catalogProductImage(product) ? '' : ' is-fallback'}`;
  visual.setAttribute('aria-hidden', 'true');
  const brand = document.createElement('span'); brand.className = 'builder-product-brand';
  const rawBrand = String(product?.brand || '').trim();
  brand.textContent = (rawBrand.length < 3 || rawBrand.toLocaleLowerCase('tr-TR') === 'cooler' ? String(product?.name || 'TEZCAN').split(/\s+/).slice(0, 2).join(' ') : rawBrand || product?.name || 'TEZCAN').slice(0, 22);
  const model = document.createElement('small'); model.className = 'builder-product-model';
  model.textContent = String(product?.model || product?.name || 'Ürün görseli').slice(0, 52);
  const imagePath = catalogProductImage(product);
  if (imagePath) {
    const image = document.createElement('img');
    image.src = imagePath; image.alt = ''; image.loading = 'lazy'; image.decoding = 'async';
    image.addEventListener('error', () => { image.remove(); visual.classList.add('is-fallback'); visual.append(brand, model); }, { once: true });
    visual.append(image);
  } else visual.append(brand, model);
  return visual;
}
function appendProductPrice(parent, product) {
  if (product?.price !== null && product?.price !== undefined && product.price !== '' && Number.isFinite(Number(product.price))) {
    const price = document.createElement('span'); price.className = 'builder-product-price';
    const currency = /^[A-Z]{3}$/.test(product.currency || '') ? product.currency : 'TRY';
    price.textContent = new Intl.NumberFormat('tr-TR', { style: 'currency', currency }).format(Number(product.price));
    parent.append(price);
  }
  if (Number.isInteger(product?.stock)) {
    const stock = document.createElement('span'); stock.className = `builder-product-stock${product.stock === 0 ? ' is-out' : ''}`;
    stock.textContent = product.stock === 0 ? 'Stokta yok' : `Stok: ${product.stock}`;
    parent.append(stock);
  }
}
function setSummaryVisual(slot, product) {
  const target = document.querySelector(`[data-summary-visual="${slot}"]`);
  if (!target) return;
  target.replaceChildren();
  if (product) target.append(productVisual(product, true));
  else { const icon = document.createElement('span'); icon.className = 'summary-part-icon-glyph'; icon.textContent = ({cpu:'▦',motherboard:'▤',ram:'▥',gpu:'▧',storage:'▰',case:'▣',cooler:'❄',psu:'ϟ'})[slot] || '•'; target.append(icon); }
}
function mapCatalogToBuilder(products) {
  const active = (products || []).filter(product => product && product.status === 'active' && product.categoryId);
  builderCatalogProducts = active;
  const category = id => active.filter(product => product.categoryId === id);
  const oldFamilyList = legacyBuilderData.families;
  Object.keys(processorFamilies).forEach(key => delete processorFamilies[key]);
  const cpuGroups = new Map();
  category('cpu').forEach(product => {
    const brandKey = normalizeBuilderText(product.brand).includes('intel') ? 'intel' : normalizeBuilderText(product.brand).includes('amd') ? 'amd' : '';
    const familyName = product.attributes?.family || (() => {
      const text = `${product.name || ''} ${product.model || ''}`;
      return text.match(/Core\s+Ultra\s+[3579]/i)?.[0] || text.match(/Core\s+i[3579]/i)?.[0] || text.match(/Ryzen\s+[3579]/i)?.[0] || '';
    })();
    const socket = canonicalSocket(product.attributes?.socket);
    if (!brandKey || !familyName || !socket) return;
    const groupKey = `${brandKey}|${familyName}|${socket}`;
    if (!cpuGroups.has(groupKey)) cpuGroups.set(groupKey, { brandKey, familyName, socket, products: [] });
    cpuGroups.get(groupKey).products.push(product);
  });
  cpuGroups.forEach(group => {
    const groupModels = group.products.map(product => normalizeBuilderText(product.model || product.name));
    const old = oldFamilyList.find(item => item.socket === group.socket && (normalizeBuilderText(item.name) === normalizeBuilderText(group.familyName) || item.models?.some(model => groupModels.includes(normalizeBuilderText(model)))));
    const id = old?.id || slugBuilderValue(`${group.familyName}-${group.socket}`);
    const family = { id, name: group.familyName, note: group.brandKey === 'intel' ? 'Intel masaüstü işlemciler' : 'AMD masaüstü işlemciler', generation: `${group.familyName} · ${group.socket}`, socket: group.socket, models: group.products.map(product => product.model || product.name), products: group.products };
    processorFamilies[group.brandKey] ||= [];
    processorFamilies[group.brandKey].push(family);
  });

  Object.keys(motherboardsBySocket).forEach(key => delete motherboardsBySocket[key]);
  category('motherboard').forEach(product => {
    const a = product.attributes || {}; const socket = canonicalSocket(a.socket); if (!socket) return;
    const legacy = findLegacyItem(legacyBuilderData.motherboards, product);
    const item = { id: legacy?.id || product.id, name: product.name, chipset: a.chipset || 'Yonga seti bilgisi yok', memory: a.memory_type || '', form: a.form_factor || '', socket, url: product.source_url || legacy?.url || '', _catalogProduct: product };
    motherboardsBySocket[socket] ||= []; motherboardsBySocket[socket].push(item);
  });

  Object.keys(ramKitsByType).forEach(key => delete ramKitsByType[key]);
  category('ram').forEach(product => {
    const a = product.attributes || {}; if (!a.memory_type) return;
    const capacity = Number(a.capacity_gb) || 0;
    const spec = [a.memory_type, a.speed_mts ? `${a.speed_mts} MT/s` : '', a.cas_latency || ''].filter(Boolean).join(' · ') || 'Bellek özellikleri katalogda';
    const legacy = findLegacyItem(legacyBuilderData.ram, product, ['name', 'code']);
    const item = { id: legacy?.id || product.id, name: product.name, capacity, spec, code: a.model_code || product.sku || product.model || '', brand: product.brand || '', memory: a.memory_type, url: product.source_url || legacy?.url || '', _catalogProduct: product };
    ramKitsByType[a.memory_type] ||= []; ramKitsByType[a.memory_type].push(item);
  });

  Object.keys(graphicsCards).forEach(key => delete graphicsCards[key]);
  category('gpu').forEach(product => {
    const a = product.attributes || {}; const chip = String(a.gpu_chip || product.name || '').toLocaleLowerCase('tr-TR');
    const brandKey = chip.includes('nvidia') || chip.includes('geforce') ? 'NVIDIA' : chip.includes('amd') || chip.includes('radeon') ? 'AMD' : '';
    if (!brandKey) return;
    const legacy = findLegacyItem(legacyBuilderData.gpu, product);
    const item = { id: legacy?.id || product.id, name: product.name, series: a.series || product.model || '', psuMin: Number(a.recommended_psu_w) || legacy?.psuMin || 0, brand: product.brand || '', _catalogProduct: product };
    graphicsCards[brandKey] ||= []; graphicsCards[brandKey].push(item);
  });

  Object.keys(storageProducts).forEach(key => delete storageProducts[key]);
  category('disk').forEach(product => {
    const a = product.attributes || {}; const type = String(a.drive_type || '').toLocaleLowerCase('tr-TR');
    const key = type.includes('nvme') || String(a.interface || '').toLowerCase().includes('nvme') ? 'nvme' : type.includes('hdd') ? 'hdd' : 'sata';
    const capacity = Number(a.capacity_gb) ? (Number(a.capacity_gb) >= 1000 ? `${Number(a.capacity_gb) / 1000} TB` : `${a.capacity_gb} GB`) : '';
    const spec = [a.drive_type || '', a.interface || ''].filter(Boolean).join(' · ') || 'Depolama özellikleri katalogda';
    const legacy = findLegacyItem(legacyBuilderData.storage, product, ['name', 'code']);
    const item = { id: legacy?.id || product.id, name: product.name, spec, capacity, code: a.model_code || product.sku || product.model || '', url: product.source_url || legacy?.url || '', _catalogProduct: product };
    storageProducts[key] ||= []; storageProducts[key].push(item);
  });

  pcCases.splice(0, pcCases.length, ...category('case').map(product => {
    const a = product.attributes || {};
    const legacy = findLegacyItem(legacyBuilderData.cases, product);
    return { id: legacy?.id || product.id, name: product.name, supports: String(a.board_support || '').split(/[,;|/]+/).map(value => value.trim()).filter(Boolean), gpu: Number(a.gpu_clearance_mm) || 0, cooler: Number(a.cpu_cooler_clearance_mm) || 0, psu: Number(a.psu_clearance_mm) || 0, radiators: String(a.radiator_support || '').split(/[,;|/]+/).map(Number).filter(Number.isFinite).length ? String(a.radiator_support).split(/[,;|/]+/).map(Number).filter(Number.isFinite) : (legacy?.radiators || []), note: a.form_factor || legacy?.note || 'Kasa', url: product.source_url || legacy?.url || '', _catalogProduct: product };
  }));
  cpuCoolers.splice(0, cpuCoolers.length, ...category('cooling').map(product => {
    const a = product.attributes || {};
    const legacy = findLegacyItem(legacyBuilderData.coolers, product);
    return { id: legacy?.id || product.id, name: product.name, type: a.cooler_type || 'Soğutucu', height: Number(a.height_mm) || legacy?.height || 0, radiator: Number(a.radiator_mm) || legacy?.radiator || 0, sockets: String(a.socket_support || '').split(/[,;|/]+/).map(canonicalSocket).filter(Boolean), spec: [a.height_mm ? `${a.height_mm} mm` : '', a.radiator_mm ? `${a.radiator_mm} mm radyatör` : ''].filter(Boolean).join(' · ') || legacy?.spec || product.description || '', url: product.source_url || legacy?.url || '', _catalogProduct: product };
  }));
  powerSupplies.splice(0, powerSupplies.length, ...category('psu').map(product => {
    const a = product.attributes || {};
    const legacy = findLegacyItem(legacyBuilderData.psus, product);
    return { id: legacy?.id || product.id, name: product.name, watts: Number(a.power_w) || 0, length: Number(a.length_mm) || legacy?.length || 0, spec: a.efficiency || legacy?.spec || product.description || 'Güç kaynağı', url: product.source_url || legacy?.url || '', _catalogProduct: product };
  }));
}
async function loadBuilderCatalog() {
  let products = null;
  if (syncClient) {
    try {
      const { data, error } = await syncClient.from('catalog_products').select('id,slug,category_id,name,description,brand,model,sku,image_path,price,currency,stock,status,sort_order,search_terms,attributes').eq('status', 'active').order('sort_order');
      if (!error && Array.isArray(data)) {
        products = data.map(row => ({ id: row.id, slug: row.slug, categoryId: row.category_id, name: row.name, description: row.description, brand: row.brand, model: row.model, sku: row.sku, image: row.image_path || '', price: row.price === null ? null : Number(row.price), currency: row.currency || 'TRY', stock: row.stock, status: row.status, sortOrder: row.sort_order, searchTerms: row.search_terms || [], attributes: row.attributes || {} }));
        builderCatalogSource = 'supabase';
      }
    } catch (error) { console.warn('Canlı ürün kataloğu yüklenemedi; yerel katalog kullanılacak.', error); }
  }
  if (products === null) {
    try {
      const response = await fetch('assets/data/builder-products.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Yerel bileşen kataloğu yüklenemedi.');
      const data = await response.json(); products = Array.isArray(data.products) ? data.products : [];
      builderCatalogSource = 'local';
    } catch (error) { console.error('Sistem toplama kataloğu yüklenemedi:', error); products = []; }
  }
  mapCatalogToBuilder(products);
  if (typeof updateStage === 'function') updateStage();
  const sourceNote = document.getElementById('builderMessage');
  if (sourceNote) sourceNote.textContent = builderCatalogSource === 'supabase' ? `${builderCatalogProducts.length} aktif ürün yönetim panelindeki canlı katalogdan yüklendi.` : `${builderCatalogProducts.length} ürün yerel yedek katalogdan yüklendi; canlı yönetim kataloğu bağlantısı kurulamadı.`;
  if (syncClient && builderCatalogSource === 'supabase' && !window.__tezcanBuilderCatalogRealtime) {
    try {
      syncClient.channel('builder-catalog-live').on('postgres_changes', { event: '*', schema: 'public', table: 'catalog_products' }, () => loadBuilderCatalog()).subscribe();
      window.__tezcanBuilderCatalogRealtime = true;
    } catch (error) { console.warn('Katalog canlı güncelleme kanalı başlatılamadı:', error); }
  }
}

// Tri-state compatibility engine: only proven conflicts are marked incompatible.
// Missing catalog attributes stay "unknown" and never silently exclude a component.
function evaluateBuilderCompatibility(parts = {}) {
  const { family, board, ram, gpu, storage, pcCase, cooler, psu } = parts;
  const attr = product => product?._catalogProduct?.attributes || {};
  const numeric = value => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value)) ? Number(value) : null;
  const make = (status, title, detail) => ({ status, title, detail });
  const unknown = (title, detail = 'Gerekli parçalar veya teknik katalog bilgisi henüz mevcut değil.') => make('unknown', title, detail);
  const compatible = (title, detail) => make('compatible', title, detail);
  const incompatible = (title, detail) => make('incompatible', title, detail);
  const warning = (title, detail) => make('warning', title, detail);
  const checks = [];

  if (!family || !board) checks.push(unknown('İşlemci ve anakart soketi', 'İşlemci ve anakart seçildiğinde soket eşleşmesi kontrol edilir.'));
  else if (!family.socket || !board.socket) checks.push(unknown('İşlemci ve anakart soketi', 'Soket bilgisi katalogda eksik; üretici teknik sayfasından doğrula.'));
  else if (canonicalSocket(family.socket) !== canonicalSocket(board.socket)) checks.push(incompatible('İşlemci ve anakart soketi', `${family.socket} işlemci soketi, ${board.socket} anakart soketiyle eşleşmiyor.`));
  else checks.push(compatible('İşlemci ve anakart soketi', `${family.socket} soketleri eşleşiyor.`));

  if (!family || !board) checks.push(unknown('BIOS / işlemci desteği', 'İşlemci ve anakart seçildiğinde üreticinin CPU destek listesi kontrol edilmelidir.'));
  else if (attr(board).cpu_support_list || attr(board).bios_support) checks.push(warning('BIOS / işlemci desteği', 'Katalogda destek bilgisi mevcut; anakartın CPU destek listesi ve BIOS sürümünü satın almadan önce doğrula.'));
  else checks.push(unknown('BIOS / işlemci desteği', 'Anakartın BIOS sürümü ve işlemci destek listesi katalogda bulunmuyor.'));

  const ramType = attr(ram).memory_type || ram?.memory || '';
  if (!board || !ram) checks.push(unknown('Anakart ve RAM nesli', 'Anakart ve RAM seçildiğinde DDR türü kontrol edilir.'));
  else if (!board.memory || !ramType) checks.push(unknown('Anakart ve RAM nesli', 'DDR türü bilgilerinden biri eksik; ürün özelliklerini doğrula.'));
  else if (String(board.memory).toUpperCase() !== String(ramType).toUpperCase()) checks.push(incompatible('Anakart ve RAM nesli', `${board.memory} anakart, ${ramType} bellek kitini desteklemez.`));
  else checks.push(compatible('Anakart ve RAM nesli', `${board.memory} bellek türü eşleşiyor.`));

  const memorySlots = numeric(attr(board).memory_slots);
  const moduleCount = numeric(attr(ram).module_count);
  if (!board || !ram) checks.push(unknown('RAM modül yuvası', 'Anakart ve RAM seçildiğinde modül sayısı kontrol edilir.'));
  else if (memorySlots === null || moduleCount === null) checks.push(unknown('RAM modül yuvası', 'Anakartın DIMM yuva sayısı veya kit modül sayısı katalogda eksik.'));
  else if (moduleCount > memorySlots) checks.push(incompatible('RAM modül yuvası', `${moduleCount} RAM modülü, anakartın ${memorySlots} yuvasına sığmıyor.`));
  else checks.push(compatible('RAM modül yuvası', `${moduleCount} modül, ${memorySlots} bellek yuvasına uyuyor.`));

  const ramCapacity = numeric(attr(ram).capacity_gb || ram?.capacity);
  const boardMaxMemory = numeric(attr(board).max_memory_gb);
  if (!board || !ram) checks.push(unknown('Azami RAM kapasitesi', 'Anakart ve RAM seçildiğinde toplam bellek kapasitesi kontrol edilir.'));
  else if (boardMaxMemory === null || ramCapacity === null) checks.push(unknown('Azami RAM kapasitesi', 'Anakartın azami RAM kapasitesi veya kit kapasitesi katalogda eksik.'));
  else if (ramCapacity > boardMaxMemory) checks.push(incompatible('Azami RAM kapasitesi', `${ramCapacity} GB kit, anakartın ${boardMaxMemory} GB azami kapasitesini aşıyor.`));
  else checks.push(compatible('Azami RAM kapasitesi', `${ramCapacity} GB kit, ${boardMaxMemory} GB anakart sınırının altında.`));

  const ramSpeed = numeric(attr(ram).speed_mts);
  const boardMaxSpeed = numeric(attr(board).max_memory_speed_mts);
  if (!board || !ram) checks.push(unknown('RAM çalışma hızı', 'Anakart ve RAM seçildiğinde bellek hızları karşılaştırılır.'));
  else if (ramSpeed === null || boardMaxSpeed === null) checks.push(unknown('RAM çalışma hızı', 'RAM hızı veya anakartın bellek desteği katalogda eksik; XMP/EXPO ve CPU sınırını da doğrula.'));
  else if (ramSpeed > boardMaxSpeed) checks.push(warning('RAM çalışma hızı', `${ramSpeed} MT/s kit, katalogdaki ${boardMaxSpeed} MT/s anakart değerini aşıyor; profil ve işlemci desteğini doğrula.`));
  else checks.push(compatible('RAM çalışma hızı', `${ramSpeed} MT/s, katalogdaki ${boardMaxSpeed} MT/s değerini aşmıyor.`));

  const boardForm = board?.form || '';
  const caseSupports = pcCase?.supports || [];
  if (!board || !pcCase) checks.push(unknown('Anakart ve kasa boyutu', 'Anakart ve kasa seçildiğinde form faktörü kontrol edilir.'));
  else if (!boardForm || !caseSupports.length) checks.push(unknown('Anakart ve kasa boyutu', 'Anakart veya kasanın desteklediği form faktörü katalogda eksik.'));
  else if (caseSupports.includes(boardForm)) checks.push(compatible('Anakart ve kasa boyutu', `${boardForm} anakart kasa tarafından destekleniyor.`));
  else checks.push(incompatible('Anakart ve kasa boyutu', `${boardForm} anakart, bu kasanın destek listesinde bulunmuyor.`));

  const gpuLength = numeric(attr(gpu).length_mm);
  const caseGpuLimit = numeric(pcCase?.gpu);
  if (!gpu || !pcCase) checks.push(unknown('Ekran kartı ve kasa uzunluğu', 'Ekran kartı ve kasa seçildiğinde fiziksel ölçü kontrol edilir.'));
  else if (gpuLength === null || caseGpuLimit === null || caseGpuLimit === 0) checks.push(unknown('Ekran kartı ve kasa uzunluğu', 'Ekran kartının tam model uzunluğu veya kasanın ekran kartı boşluğu katalogda eksik.'));
  else if (gpuLength > caseGpuLimit) checks.push(incompatible('Ekran kartı ve kasa uzunluğu', `${gpuLength} mm ekran kartı, kasanın ${caseGpuLimit} mm sınırını aşıyor.`));
  else checks.push(compatible('Ekran kartı ve kasa uzunluğu', `${gpuLength} mm kart, ${caseGpuLimit} mm kasa sınırına uyuyor.`));

  const coolerSockets = cooler?.sockets || [];
  if (!family || !cooler) checks.push(unknown('İşlemci ve soğutucu soketi', 'İşlemci ve soğutucu seçildiğinde montaj soketi kontrol edilir.'));
  else if (!coolerSockets.length) checks.push(unknown('İşlemci ve soğutucu soketi', 'Soğutucunun desteklediği soketler katalogda belirtilmemiş.'));
  else if (!coolerSockets.includes(family.socket)) checks.push(incompatible('İşlemci ve soğutucu soketi', `${cooler.name} ${family.socket} soketini desteklemiyor.`));
  else checks.push(compatible('İşlemci ve soğutucu soketi', `${family.socket} montaj desteği mevcut.`));

  if (!pcCase || !cooler) checks.push(unknown('Soğutucu ve kasa boşluğu', 'Kasa ve soğutucu seçildiğinde ölçüler kontrol edilir.'));
  else if (cooler.radiator) {
    if (!pcCase.radiators?.length) checks.push(unknown('Soğutucu ve kasa boşluğu', 'Kasanın radyatör desteği katalogda eksik.'));
    else if (!pcCase.radiators.includes(cooler.radiator)) checks.push(incompatible('Soğutucu ve kasa boşluğu', `${cooler.radiator} mm radyatör bu kasanın listelenen desteğinde yok.`));
    else checks.push(compatible('Soğutucu ve kasa boşluğu', `${cooler.radiator} mm radyatör kasa desteğiyle eşleşiyor.`));
  } else {
    const maxHeight = numeric(pcCase.cooler);
    const coolerHeight = numeric(cooler.height);
    if (maxHeight === null || maxHeight === 0 || coolerHeight === null || coolerHeight === 0) checks.push(unknown('Soğutucu ve kasa boşluğu', 'Soğutucu yüksekliği veya kasa sınırı katalogda eksik.'));
    else if (coolerHeight > maxHeight) checks.push(incompatible('Soğutucu ve kasa boşluğu', `${coolerHeight} mm soğutucu, kasanın ${maxHeight} mm sınırını aşıyor.`));
    else checks.push(compatible('Soğutucu ve kasa boşluğu', `${coolerHeight} mm soğutucu, ${maxHeight} mm kasa sınırına uyuyor.`));
  }

  const recommendedPsu = numeric(gpu?.psuMin);
  const psuWatts = numeric(psu?.watts);
  if (!gpu || !psu) checks.push(unknown('Ekran kartı ve PSU gücü', 'Ekran kartı ve güç kaynağı seçildiğinde watt önerisi kontrol edilir.'));
  else if (recommendedPsu === null || recommendedPsu === 0 || psuWatts === null || psuWatts === 0) checks.push(unknown('Ekran kartı ve PSU gücü', 'Ekran kartının önerilen PSU değeri veya PSU kapasitesi katalogda eksik.'));
  else if (psuWatts < recommendedPsu) checks.push(warning('Ekran kartı ve PSU gücü', `${psuWatts} W PSU, ekran kartı üreticisinin ${recommendedPsu} W sistem önerisinin altında.`));
  else checks.push(compatible('Ekran kartı ve PSU gücü', `${psuWatts} W PSU, üreticinin ${recommendedPsu} W önerisini karşılıyor.`));

  const psuLength = numeric(psu?.length);
  const psuLimit = numeric(pcCase?.psu);
  if (!psu || !pcCase) checks.push(unknown('PSU ve kasa uzunluğu', 'PSU ve kasa seçildiğinde fiziksel ölçü kontrol edilir.'));
  else if (psuLength === null || psuLimit === null || psuLimit === 0) checks.push(unknown('PSU ve kasa uzunluğu', 'PSU uzunluğu veya kasa PSU boşluğu katalogda eksik.'));
  else if (psuLength > psuLimit) checks.push(incompatible('PSU ve kasa uzunluğu', `${psuLength} mm PSU, kasanın ${psuLimit} mm sınırını aşıyor.`));
  else checks.push(compatible('PSU ve kasa uzunluğu', `${psuLength} mm PSU, ${psuLimit} mm kasa sınırına uyuyor.`));

  if (!board || !storage) checks.push(unknown('Depolama bağlantısı', 'Anakart ve depolama seçildiğinde bağlantı türü kontrol edilir.'));
  else {
    const driveInterface = String(attr(storage).interface || storage.spec || '').toLocaleLowerCase('tr-TR');
    const m2Slots = numeric(attr(board).m2_slots);
    const isNvme = /nvme|m\.2/.test(driveInterface) || String(storage.spec || '').toLocaleLowerCase('tr-TR').includes('nvme');
    const isSata = /sata/.test(driveInterface) || String(storage.spec || '').toLocaleLowerCase('tr-TR').includes('sata');
    if (isNvme && m2Slots !== null) {
      if (m2Slots < 1) checks.push(incompatible('Depolama bağlantısı', 'NVMe M.2 SSD için anakartta M.2 yuvası bulunmuyor.'));
      else checks.push(compatible('Depolama bağlantısı', `Anakartta ${m2Slots} adet M.2 yuvası tanımlı.`));
    } else if (isSata) {
      const sataPorts = numeric(attr(board).sata_ports);
      if (sataPorts === null) checks.push(unknown('Depolama bağlantısı', 'SATA bağlantı/port sayısı anakart kataloğunda bulunmuyor; anakart teknik sayfasından doğrula.'));
      else if (sataPorts < 1) checks.push(incompatible('Depolama bağlantısı', 'Seçilen SATA sürücü için anakartta boş SATA bağlantısı tanımlanmamış.'));
      else checks.push(compatible('Depolama bağlantısı', `Anakartta ${sataPorts} SATA bağlantısı tanımlı; boş port sayısını doğrula.`));
    } else checks.push(unknown('Depolama bağlantısı', 'Depolama arayüzü veya anakart yuva bilgisi katalogda eksik.'));
  }

  const gpuConnector = attr(gpu).power_connector;
  const psuConnectors = attr(psu).pcie_power_connectors || attr(psu).power_connectors;
  if (!gpu || !psu) checks.push(unknown('Ekran kartı güç konektörü', 'Ekran kartı ve PSU seçildiğinde güç kablosu kontrol edilir.'));
  else if (!gpuConnector || !psuConnectors) checks.push(unknown('Ekran kartı güç konektörü', 'GPU ve PSU güç konektörü bilgileri ürün kataloğunda henüz yok.'));
  else if (String(psuConnectors).toLowerCase().includes(String(gpuConnector).toLowerCase())) checks.push(compatible('Ekran kartı güç konektörü', `${gpuConnector} bağlantısı PSU özelliklerinde mevcut görünüyor.`));
  else checks.push(warning('Ekran kartı güç konektörü', `${gpuConnector} için PSU kablo/adapter desteğini üretici belgelerinden doğrula.`));

  return checks;
}

const storageKey = 'tezcan-system-builder-cpu-v1';
const brandStep = document.getElementById('brandStep');
const familyStep = document.getElementById('familyStep');
const modelStep = document.getElementById('modelStep');
const motherboardStep = document.getElementById('motherboardStep');
const ramStep = document.getElementById('ramStep');
const gpuStep = document.getElementById('gpuStep');
const storageStep = document.getElementById('storageStep');
const caseStep = document.getElementById('caseStep');
const coolerStep = document.getElementById('coolerStep');
const psuStep = document.getElementById('psuStep');
const systemSummaryStep = document.getElementById('systemSummaryStep');
const familyChoices = document.getElementById('familyChoices');
const modelChoices = document.getElementById('modelChoices');
const motherboardChoices = document.getElementById('motherboardChoices');
const ramChoices = document.getElementById('ramChoices');
const gpuChoices = document.getElementById('gpuChoices');
const storageChoices = document.getElementById('storageChoices');
const caseChoices = document.getElementById('caseChoices');
const coolerChoices = document.getElementById('coolerChoices');
const coolerSearch = document.getElementById('coolerSearch');
const psuChoices = document.getElementById('psuChoices');
const modelSearch = document.getElementById('modelSearch');
const motherboardSearch = document.getElementById('motherboardSearch');
const ramSearch = document.getElementById('ramSearch');
const gpuSearch = document.getElementById('gpuSearch');
const storageSearch = document.getElementById('storageSearch');
const caseSearch = document.getElementById('caseSearch');
const psuSearch = document.getElementById('psuSearch');
const message = document.getElementById('builderMessage');
const systemIds = ['system-1', 'system-2', 'system-3'];
const requestedSystemId = `system-${new URLSearchParams(location.search).get('system')}`;
const systemTabs = document.getElementById('systemTabs');
function emptySelection() {
  return { brand: '', family: '', model: '', motherboard: '', ram: '', ramCapacity: 32, gpuBrand: '', gpu: '', storageType: '', storage: '', pcCase: '', cooler: '', psu: '' };
}
function normalizeSelection(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? { ...emptySelection(), ...value } : emptySelection();
}
let activeSystemId = 'system-1';
let savedSystems = { 'system-1': null, 'system-2': null, 'system-3': null };
let selection = emptySelection();

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  if ((saved?.version === 2 || saved?.version === 3) && saved.systems && typeof saved.systems === 'object') {
    activeSystemId = systemIds.includes(saved.activeSystemId) ? saved.activeSystemId : 'system-1';
    savedSystems = Object.fromEntries(systemIds.map(id => [id, saved.systems[id] ? normalizeSelection(saved.systems[id]) : null]));
    selection = normalizeSelection(savedSystems[activeSystemId]);
  } else if (saved && typeof saved === 'object' && Object.keys(saved).length) {
    selection = normalizeSelection(saved);
    savedSystems['system-1'] = { ...selection };
  }
} catch { /* Continue with an empty build if local storage is unavailable. */ }

let currentStorageKey = storageKey;
let syncUserId = '';
let syncClient = null;
let syncReady = false;
let syncLoading = false;
let syncTimer = 0;
let slotUpdatedAt = { 'system-1': 0, 'system-2': 0, 'system-3': 0 };
let cloudSyncStatus = document.getElementById('cloudSyncStatus');
function readLocalState(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    if ((saved?.version === 2 || saved?.version === 3) && saved.systems && typeof saved.systems === 'object') {
      return { activeSystemId: systemIds.includes(saved.activeSystemId) ? saved.activeSystemId : 'system-1', systems: Object.fromEntries(systemIds.map(id => [id, saved.systems[id] ? normalizeSelection(saved.systems[id]) : null])), timestamps: saved.timestamps || {} };
    }
  } catch { /* Ignore invalid local data. */ }
  return key === storageKey
    ? { activeSystemId, systems: { ...savedSystems }, timestamps: {} }
    : { activeSystemId: 'system-1', systems: { 'system-1': null, 'system-2': null, 'system-3': null }, timestamps: {} };
}
function setCloudStatus(text, kind = '') {
  if (!cloudSyncStatus) return;
  cloudSyncStatus.textContent = text;
  cloudSyncStatus.dataset.kind = kind;
}
function persistLocal() {
  try { localStorage.setItem(currentStorageKey, JSON.stringify({ version: 3, activeSystemId, systems: savedSystems, timestamps: slotUpdatedAt })); } catch { /* Keep current session usable. */ }
}
async function flushCloud() {
  if (!syncReady || !syncClient || !syncUserId) return;
  setCloudStatus('Hesabına otomatik kaydediliyor…');
  try {
    for (const id of systemIds) {
      const slot = Number(id.slice(-1));
      const payload = savedSystems[id];
      if (!payload) {
        const { error } = await syncClient.from('customer_system_builds').delete().eq('slot', slot);
        if (error) throw error;
        continue;
      }
      const { error } = await syncClient.from('customer_system_builds').upsert({ user_id: syncUserId, slot, payload, updated_at: new Date(slotUpdatedAt[id] || Date.now()).toISOString() }, { onConflict: 'user_id,slot' });
      if (error) throw error;
    }
    setCloudStatus('Taslakların hesabına otomatik kaydedildi.', 'success');
  } catch (error) {
    console.warn('Sistem taslakları buluta eşitlenemedi:', error);
    setCloudStatus('Şimdilik bu tarayıcıya kaydediliyor. Bulut eşitlemesi için veritabanı güncellemesi gerekli.', 'error');
  }
}
function queueCloudSave() {
  if (!syncReady) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(flushCloud, 700);
}
async function activateAccountSync(session) {
  const userId = session?.user?.id || '';
  if (!userId) {
    const loginLink = document.getElementById('builderLoginLink'); if (loginLink) loginLink.hidden = false;
    syncReady = false; syncLoading = false; syncUserId = ''; syncClient = null; currentStorageKey = storageKey;
    const guestState = readLocalState(storageKey);
    savedSystems = guestState.systems; slotUpdatedAt = { 'system-1': 0, 'system-2': 0, 'system-3': 0 };
    activeSystemId = systemIds.includes(requestedSystemId) ? requestedSystemId : guestState.activeSystemId; selection = normalizeSelection(savedSystems[activeSystemId]);
    persistLocal(); updateStage(); setCloudStatus('Giriş yaptığında taslakların bu hesaba otomatik kaydedilir.', 'info');
    return;
  }
  const loginLink = document.getElementById('builderLoginLink'); if (loginLink) loginLink.hidden = true;
  if (syncUserId === userId && (syncReady || syncLoading)) return;
  syncReady = false; syncLoading = true; syncUserId = userId; syncClient = window.supabase.createClient((window.SUPABASE_CONFIG || {}).url, (window.SUPABASE_CONFIG || {}).publishableKey);
  currentStorageKey = `${storageKey}-user-${userId}`;
  const userState = readLocalState(currentStorageKey);
  const guestState = readLocalState(storageKey);
  activeSystemId = systemIds.includes(requestedSystemId) ? requestedSystemId : userState.activeSystemId;
  savedSystems = userState.systems;
  slotUpdatedAt = Object.fromEntries(systemIds.map(id => [id, Number(userState.timestamps[id] || 0)]));
  selection = normalizeSelection(savedSystems[activeSystemId]);
  persistLocal();
  setCloudStatus('Hesap taslakları yükleniyor…');
  try {
    const { data, error } = await syncClient.from('customer_system_builds').select('slot,payload,updated_at').order('slot');
    if (error) throw error;
    for (const row of data || []) {
      const id = `system-${row.slot}`;
      if (!systemIds.includes(id)) continue;
      const remoteTime = Date.parse(row.updated_at) || 0;
      const localTime = slotUpdatedAt[id] || 0;
      if (!savedSystems[id] || remoteTime >= localTime) {
        savedSystems[id] = normalizeSelection(row.payload);
        slotUpdatedAt[id] = remoteTime;
      }
    }
    const guestImportOwner = localStorage.getItem('tezcan-system-builder-guest-owner');
    const canImportGuestDrafts = !guestImportOwner || guestImportOwner === userId;
    let importedGuestDraft = false;
    for (const id of systemIds) {
      if (canImportGuestDrafts && !savedSystems[id] && guestState.systems[id]) {
        savedSystems[id] = normalizeSelection(guestState.systems[id]);
        slotUpdatedAt[id] = Date.now();
        importedGuestDraft = true;
      }
    }
    if (importedGuestDraft) localStorage.setItem('tezcan-system-builder-guest-owner', userId);
    if (!savedSystems[activeSystemId]) activeSystemId = systemIds.find(id => savedSystems[id]) || 'system-1';
    selection = normalizeSelection(savedSystems[activeSystemId]);
    syncReady = true; syncLoading = false; persistLocal(); renderSystemTabs(); updateStage();
    queueCloudSave();
  } catch (error) {
    console.warn('Sistem taslakları buluttan alınamadı:', error);
    syncReady = false; syncLoading = false;
    setCloudStatus('Bulut eşitlemesi henüz hazır değil; taslakların bu tarayıcıda korunuyor.', 'error');
  }
}
const accountConfig = window.SUPABASE_CONFIG || {};
if (window.supabase?.createClient && accountConfig.url && accountConfig.publishableKey) {
  syncClient = window.supabase.createClient(accountConfig.url, accountConfig.publishableKey);
  syncClient.auth.getSession().then(({ data }) => activateAccountSync(data?.session)).catch(() => setCloudStatus('Bu tarayıcıya kaydediliyor. Hesap bağlantısı kurulamadı.', 'info'));
  syncClient.auth.onAuthStateChange((_event, session) => { setTimeout(() => activateAccountSync(session), 0); });
} else setCloudStatus('Bu tarayıcıya kaydediliyor.', 'info');

function getFamily() {
  return (processorFamilies[selection.brand] || []).find(family => family.id === selection.family) || null;
}
function getCpuCatalogProduct() {
  const family = getFamily();
  return family?.products?.find(product => normalizeBuilderText(product.model || product.name) === normalizeBuilderText(selection.model)) || null;
}
function getMotherboard() {
  const family = getFamily();
  const boards = family ? motherboardsBySocket[family.socket] || [] : [];
  const board = boards.find(item => item.id === selection.motherboard) || null;
  if (selection.motherboard && !board) selection.motherboard = '';
  return board ? { ...board, socket: family.socket } : null;
}
function getRamKit() {
  const board = getMotherboard();
  const kits = board ? ramKitsByType[board.memory] || [] : [];
  const kit = kits.find(item => item.id === selection.ram) || null;
  if (selection.ram && !kit) selection.ram = '';
  return kit;
}
function getCase() {
  const board = getMotherboard();
  const compatibleCases = board ? pcCases.filter(item => item.supports.includes(board.form)) : [];
  const selectedCase = compatibleCases.find(item => item.id === selection.pcCase) || null;
  if (selection.pcCase && !selectedCase) selection.pcCase = '';
  return selectedCase;
}
function getGraphicsCard() {
  return (graphicsCards[selection.gpuBrand] || []).find(item => item.id === selection.gpu) || null;
}
function getCpuCooler() {
  const family = getFamily();
  const selectedCase = getCase();
  const cooler = cpuCoolers.find(item => item.id === selection.cooler && family && item.sockets.includes(family.socket) && selectedCase && (item.radiator ? selectedCase.radiators.includes(item.radiator) : item.height <= selectedCase.cooler)) || null;
  if (selection.cooler && !cooler) selection.cooler = '';
  return cooler;
}
function getPowerSupply() {
  const selectedCase = getCase();
  const gpu = getGraphicsCard();
  const validChoices = selectedCase && gpu ? powerSupplies.filter(item => item.watts >= gpu.psuMin && item.length <= selectedCase.psu) : [];
  const psu = validChoices.find(item => item.id === selection.psu) || null;
  if (selection.psu && !psu) selection.psu = '';
  return psu;
}
function modelLabel(family, model) {
  return selection.brand === 'intel'
    ? family.name.toLocaleLowerCase('tr-TR').includes('ultra') ? `Intel ${family.name} ${model}` : `Intel Core ${model}`
    : `AMD ${family.name} ${model}`;
}
function saveSelection() {
  const previous = savedSystems[activeSystemId];
  const hasAnyPart = ['brand', 'family', 'model', 'motherboard', 'ram', 'gpuBrand', 'gpu', 'storageType', 'storage', 'pcCase', 'cooler', 'psu'].some(key => Boolean(selection[key]));
  const next = hasAnyPart ? { ...selection } : null;
  const changed = JSON.stringify(previous || null) !== JSON.stringify(next);
  savedSystems[activeSystemId] = next;
  if (changed) slotUpdatedAt[activeSystemId] = Date.now();
  persistLocal();
  renderSystemTabs();
  if (changed) queueCloudSave();
}
function renderSystemTabs() {
  if (!systemTabs) return;
  systemTabs.replaceChildren(...systemIds.map((id, index) => {
    const system = id === activeSystemId ? selection : savedSystems[id];
    const filled = Boolean(system && (system.brand || system.family || system.model || system.motherboard || system.ram || system.gpu || system.storage || system.pcCase || system.cooler || system.psu));
    const complete = Boolean(system?.psu);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'system-tab';
    button.dataset.systemId = id;
    button.setAttribute('aria-pressed', String(id === activeSystemId));
    const number = document.createElement('span'); number.className = 'system-tab-number'; number.textContent = String(index + 1);
    const copy = document.createElement('span'); copy.className = 'system-tab-copy';
    const name = document.createElement('strong'); name.textContent = `${index + 1}. Sistem`;
    const status = document.createElement('small'); status.textContent = complete ? 'Tamamlandı' : filled ? 'Taslak kaydedildi' : 'Boş · yeni taslak';
    copy.append(name, status); button.append(number, copy);
    return button;
  }));
}
function switchSystem(id) {
  if (!systemIds.includes(id) || id === activeSystemId) return;
  saveSelection();
  activeSystemId = id;
  const url = new URL(location.href); url.searchParams.set('system', String(systemIds.indexOf(id) + 1)); history.replaceState(null, '', url);
  selection = normalizeSelection(savedSystems[id]);
  message.textContent = '';
  updateStage();
}
function showStage(stage) {
  document.getElementById('selectionCard').classList.toggle('is-summary', stage === 'summary');
  document.getElementById('buildLayout').classList.toggle('is-summary', stage === 'summary');
  brandStep.hidden = stage !== 'brand';
  familyStep.hidden = stage !== 'family';
  modelStep.hidden = stage !== 'model';
  motherboardStep.hidden = stage !== 'motherboard';
  ramStep.hidden = stage !== 'ram';
  gpuStep.hidden = stage !== 'gpu';
  storageStep.hidden = stage !== 'storage';
  caseStep.hidden = stage !== 'case';
  coolerStep.hidden = stage !== 'cooler';
  psuStep.hidden = stage !== 'psu';
  systemSummaryStep.hidden = stage !== 'summary';
  document.getElementById('selectionTitle').textContent = stage === 'brand' ? 'İşlemci markanı seç' : stage === 'family' ? 'İşlemci ailesini seç' : stage === 'model' ? 'İşlemci modelini seç' : stage === 'motherboard' ? 'Anakartını seç' : stage === 'ram' ? 'Belleğini seç' : stage === 'gpu' ? 'Ekran kartını seç' : stage === 'storage' ? 'Depolama seç' : stage === 'case' ? 'Kasana karar ver' : stage === 'cooler' ? 'İşlemci soğutucunu seç' : stage === 'psu' ? 'Güç kaynağını seç' : 'Sistem özetin';
  document.getElementById('selectionDescription').textContent = stage === 'brand'
    ? 'AMD ve Intel işlemcileri arasından tercih yap.'
    : stage === 'family'
      ? 'Seçtiğin markanın işlemci ailesini belirle.'
      : stage === 'model'
        ? 'Katalogdaki ürün fotoğrafı, fiyatı ve stok bilgisiyle işlemci modelini seç.'
        : stage === 'motherboard' ? 'Seçtiğin işlemcinin soketine uyan anakart modelleri gösteriliyor.' : stage === 'ram' ? 'Seçtiğin anakartın desteklediği bellek türü ve gerçek kit modelleri listeleniyor.' : stage === 'gpu' ? 'NVIDIA GeForce ve AMD Radeon modelleri arasından seç.' : stage === 'storage' ? 'NVMe SSD, SATA SSD veya HDD türünü ve modelini seç.' : stage === 'case' ? 'Anakart boyutuna uyan kasa seçeneklerini karşılaştır.' : stage === 'cooler' ? 'İşlemci soketin ve kasanın ölçülerine uyan soğutucuları karşılaştır.' : stage === 'psu' ? 'Ekran kartının güç gereksinimini ve kasanın PSU boşluğunu karşılayan ürünleri seç.' : 'Bileşenlerini, ön uyumluluk sonuçlarını ve kontrol edilmesi gereken noktaları incele.';
  document.getElementById('selectionEyebrow').textContent = stage === 'brand' ? 'ADIM 1 · İŞLEMCİ MARKASI' : stage === 'family' ? 'ADIM 1 · İŞLEMCİ AİLESİ' : stage === 'model' ? 'ADIM 1 · İŞLEMCİ MODELİ' : stage === 'motherboard' ? 'ADIM 2 · ANAKART' : stage === 'ram' ? 'ADIM 3 · BELLEK (RAM)' : stage === 'gpu' ? 'ADIM 4 · EKRAN KARTI' : stage === 'storage' ? 'ADIM 5 · DEPOLAMA' : stage === 'case' ? 'ADIM 6 · KASA' : stage === 'cooler' ? 'ADIM 7 · İŞLEMCİ SOĞUTUCU' : stage === 'psu' ? 'ADIM 8 · GÜÇ KAYNAĞI' : 'TAMAMLANDI · SİSTEM ÖZETİ';
  const cpuButton = document.getElementById('cpuStepButton');
  const boardButton = document.getElementById('motherboardStepButton');
  const ramButton = document.getElementById('ramStepButton');
  const gpuButton = document.getElementById('gpuStepButton');
  const storageButton = document.getElementById('storageStepButton');
  const caseButton = document.getElementById('caseStepButton');
  const coolerButton = document.getElementById('coolerStepButton');
  const psuButton = document.getElementById('psuStepButton');
  const cpuCurrent = ['brand', 'family', 'model'].includes(stage);
  const boardCurrent = stage === 'motherboard';
  const ramCurrent = stage === 'ram';
  const gpuCurrent = stage === 'gpu';
  const storageCurrent = stage === 'storage';
  const caseCurrent = stage === 'case';
  const coolerCurrent = stage === 'cooler';
  const psuCurrent = stage === 'psu';
  cpuButton.classList.toggle('is-current', cpuCurrent);
  boardButton.classList.toggle('is-current', boardCurrent);
  ramButton.classList.toggle('is-current', ramCurrent);
  gpuButton.classList.toggle('is-current', gpuCurrent);
  storageButton.classList.toggle('is-current', storageCurrent);
  caseButton.classList.toggle('is-current', caseCurrent);
  coolerButton.classList.toggle('is-current', coolerCurrent);
  psuButton.classList.toggle('is-current', psuCurrent);
  if (cpuCurrent) cpuButton.setAttribute('aria-current', 'step'); else cpuButton.removeAttribute('aria-current');
  if (boardCurrent) boardButton.setAttribute('aria-current', 'step'); else boardButton.removeAttribute('aria-current');
  if (ramCurrent) ramButton.setAttribute('aria-current', 'step'); else ramButton.removeAttribute('aria-current');
  if (gpuCurrent) gpuButton.setAttribute('aria-current', 'step'); else gpuButton.removeAttribute('aria-current');
  if (storageCurrent) storageButton.setAttribute('aria-current', 'step'); else storageButton.removeAttribute('aria-current');
  if (caseCurrent) caseButton.setAttribute('aria-current', 'step'); else caseButton.removeAttribute('aria-current');
  if (coolerCurrent) coolerButton.setAttribute('aria-current', 'step'); else coolerButton.removeAttribute('aria-current');
  if (psuCurrent) psuButton.setAttribute('aria-current', 'step'); else psuButton.removeAttribute('aria-current');
}
function updateSummary() {
  const family = getFamily();
  const hasModel = Boolean(family && family.models.includes(selection.model));
  if (!hasModel) selection.model = '';
  let board = getMotherboard();
  if (board && (!hasModel || board.socket && board.socket !== family.socket)) { selection.motherboard = ''; board = null; }
  const ram = getRamKit();
  const gpu = getGraphicsCard();
  if (selection.gpu && !gpu) selection.gpu = '';
  const storage = (storageProducts[selection.storageType] || []).find(item => item.id === selection.storage) || null;
  if (selection.storage && !storage) selection.storage = '';
  const selectedCase = getCase();
  const psu = getPowerSupply();
  document.getElementById('summaryCpu').textContent = hasModel ? modelLabel(family, selection.model) : 'Henüz seçilmedi';
  document.getElementById('summaryCpuDetail').textContent = hasModel ? family.generation : selection.brand ? `${selection.brand === 'intel' ? 'Intel' : 'AMD'} · model bekleniyor` : 'AMD veya Intel seç';
  document.getElementById('cpuStepStatus').textContent = hasModel ? modelLabel(family, selection.model) : 'Seçim bekliyor';
  document.getElementById('cpuStepCheck').textContent = hasModel ? '✓' : '○';
  document.querySelector('.build-step').classList.toggle('is-complete', hasModel);
  document.getElementById('editCpu').hidden = !hasModel;
  document.getElementById('summaryMotherboard').textContent = board ? board.name : 'Sonraki adım';
  document.getElementById('summaryMotherboardDetail').textContent = board ? `${board.socket} · ${board.memory}` : hasModel ? `${family.socket} · uyumlu modeller` : 'İşlemcini seç';
  document.getElementById('editMotherboard').hidden = !board;
  const cpuStepButton = document.getElementById('cpuStepButton');
  const boardStepButton = document.getElementById('motherboardStepButton');
  cpuStepButton.classList.toggle('is-complete', hasModel);
  boardStepButton.disabled = !hasModel;
  boardStepButton.classList.toggle('is-complete', Boolean(board));
  boardStepButton.classList.toggle('is-next', !hasModel);
  document.getElementById('motherboardStepStatus').textContent = board ? board.name : hasModel ? 'Uyumlu kart seç' : 'İşlemciden sonra';
  document.getElementById('motherboardStepCheck').textContent = board ? '✓' : hasModel ? '○' : '—';
  const ramStepButton = document.getElementById('ramStepButton');
  ramStepButton.disabled = !board;
  ramStepButton.classList.toggle('is-complete', Boolean(ram));
  ramStepButton.classList.toggle('is-next', !board);
  document.getElementById('ramStepStatus').textContent = ram ? `${ram.capacity} GB · ${board.memory}` : board ? `${board.memory} seç` : 'Anakarttan sonra';
  document.getElementById('ramStepCheck').textContent = ram ? '✓' : board ? '○' : '—';
  document.getElementById('summaryRam').textContent = ram ? `${ram.capacity} GB · ${ram.name.split(' ').slice(0, 3).join(' ')}` : 'Sonraki adım';
  document.getElementById('summaryRamDetail').textContent = ram ? `${board.memory} · ${ram.spec}` : board ? `${board.memory} bellek seç` : 'Anakartını seç';
  document.getElementById('editRam').hidden = !ram;
  const gpuStepButton = document.getElementById('gpuStepButton');
  gpuStepButton.disabled = !ram;
  gpuStepButton.classList.toggle('is-complete', Boolean(gpu));
  gpuStepButton.classList.toggle('is-next', !ram);
  document.getElementById('gpuStepStatus').textContent = gpu ? gpu.name.replace(/^NVIDIA GeForce |^AMD Radeon /, '') : ram ? 'Marka ve model seç' : "RAM'den sonra";
  document.getElementById('gpuStepCheck').textContent = gpu ? '✓' : ram ? '○' : '—';
  document.getElementById('summaryGpu').textContent = gpu ? gpu.name : 'Sonraki adım';
  document.getElementById('summaryGpuDetail').textContent = gpu ? gpu.series : 'RAM’ini seç';
  document.getElementById('editGpu').hidden = !gpu;
  const storageStepButton = document.getElementById('storageStepButton');
  storageStepButton.disabled = !gpu;
  storageStepButton.classList.toggle('is-complete', Boolean(storage));
  storageStepButton.classList.toggle('is-next', !gpu);
  document.getElementById('storageStepStatus').textContent = storage ? `${storage.capacity} · ${storage.name.split(' ')[0]}` : gpu ? 'Tür ve model seç' : 'Ekran kartından sonra';
  document.getElementById('storageStepCheck').textContent = storage ? '✓' : gpu ? '○' : '—';
  document.getElementById('summaryStorage').textContent = storage ? storage.name : 'Sonraki adım';
  document.getElementById('summaryStorageDetail').textContent = storage ? `${storage.capacity} · ${storage.spec}` : 'Ekran kartını seç';
  document.getElementById('editStorage').hidden = !storage;
  const caseStepButton = document.getElementById('caseStepButton');
  caseStepButton.disabled = !storage;
  caseStepButton.classList.toggle('is-complete', Boolean(selectedCase));
  caseStepButton.classList.toggle('is-next', !storage);
  document.getElementById('caseStepStatus').textContent = selectedCase ? selectedCase.name : storage && board ? `${board.form} uyumlu kasa seç` : 'Depolamadan sonra';
  document.getElementById('caseStepCheck').textContent = selectedCase ? '✓' : storage && board ? '○' : '—';
  document.getElementById('caseBoardLabel').textContent = board ? `${board.name} · ${board.form}` : 'Anakart seçilmedi';
  document.getElementById('summaryCase').textContent = selectedCase ? selectedCase.name : 'Sonraki adım';
  document.getElementById('summaryCaseDetail').textContent = selectedCase ? `${board.form} · ekran kartı boşluğu ${selectedCase.gpu} mm` : 'Depolamayı seç';
  document.getElementById('editCase').hidden = !selectedCase;
  const cooler = getCpuCooler();
  const coolerStepButton = document.getElementById('coolerStepButton');
  coolerStepButton.disabled = !selectedCase || !hasModel;
  coolerStepButton.classList.toggle('is-complete', Boolean(cooler));
  coolerStepButton.classList.toggle('is-next', !selectedCase);
  document.getElementById('coolerStepStatus').textContent = cooler ? cooler.name : selectedCase && family ? `${family.socket} uyumlu soğutucu seç` : 'Kasadan sonra';
  document.getElementById('coolerStepCheck').textContent = cooler ? '✓' : selectedCase && family ? '○' : '—';
  document.getElementById('coolerCpuLabel').textContent = family && selectedCase ? `${family.socket} · ${selectedCase.name} · ${selectedCase.cooler} mm / ${selectedCase.radiators.join(', ')} mm radyatör` : 'İşlemci ve kasa seçilmedi';
  document.getElementById('coolerCount').textContent = family && selectedCase ? `${family.socket} uyumlu · kasanın ölçülerine göre filtreleniyor` : 'İşlemci ve kasa seçilmelidir';
  document.getElementById('summaryCooler').textContent = cooler ? cooler.name : 'Sonraki adım';
  document.getElementById('summaryCoolerDetail').textContent = cooler ? `${cooler.type} · ${cooler.spec}` : 'Kasayı seç';
  document.getElementById('editCooler').hidden = !cooler;
  const psuStepButton = document.getElementById('psuStepButton');
  psuStepButton.disabled = !selectedCase || !gpu || !cooler;
  psuStepButton.classList.toggle('is-complete', Boolean(psu));
  psuStepButton.classList.toggle('is-next', !selectedCase || !cooler);
  document.getElementById('psuStepStatus').textContent = psu ? `${psu.watts} W · ${psu.name.split(' ')[0]}` : gpu && selectedCase && cooler ? `${gpu.psuMin} W ve üzeri` : 'Soğutucudan sonra';
  document.getElementById('psuStepCheck').textContent = psu ? '✓' : gpu && selectedCase && cooler ? '○' : '—';
  document.getElementById('psuGpuLabel').textContent = gpu ? `${gpu.name} · min. ${gpu.psuMin} W` : 'Ekran kartı seçilmedi';
  document.getElementById('psuCount').textContent = gpu && selectedCase && cooler ? `${gpu.psuMin} W ve üzeri · kasa sınırı ${selectedCase.psu} mm` : 'Ekran kartı ve kasa seçilmelidir';
  document.getElementById('summaryPsu').textContent = psu ? `${psu.name} · ${psu.watts} W` : 'Sonraki adım';
  document.getElementById('summaryPsuDetail').textContent = psu ? `${psu.spec} · ${psu.length} mm` : 'Kasayı seç';
  document.getElementById('editPsu').hidden = !psu;
  const cpuProduct = getCpuCatalogProduct();
  const visualProducts = { cpu: cpuProduct, motherboard: board?._catalogProduct, ram: ram?._catalogProduct, gpu: gpu?._catalogProduct, storage: storage?._catalogProduct, case: selectedCase?._catalogProduct, cooler: cooler?._catalogProduct, psu: psu?._catalogProduct };
  const selectedProducts = Object.values(visualProducts).filter(Boolean);
  Object.entries(visualProducts).forEach(([slot, product]) => setSummaryVisual(slot, product || null));
  const pricedProducts = selectedProducts.filter(product => product.price !== null && product.price !== undefined && Number.isFinite(Number(product.price)));
  const missingPrices = selectedProducts.length - pricedProducts.length;
  const totalPrice = pricedProducts.reduce((sum, product) => sum + Number(product.price), 0);
  const priceText = selectedProducts.length ? new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(totalPrice) + (missingPrices ? ` · ${missingPrices} ürünün fiyatı eksik` : '') : 'Ürün seçilmedi';
  const compactPrice = document.querySelector('.summary-price strong'); if (compactPrice) compactPrice.textContent = priceText;
  const fullPrice = document.querySelector('.summary-total-card strong'); if (fullPrice) fullPrice.textContent = priceText;
  const completed = Number(hasModel) + Number(Boolean(board)) + Number(Boolean(ram)) + Number(Boolean(gpu)) + Number(Boolean(storage)) + Number(Boolean(selectedCase)) + Number(Boolean(cooler)) + Number(Boolean(psu));
  document.getElementById('progressCount').innerHTML = `${completed} <small>/ 8</small>`;
  document.getElementById('stepCount').textContent = `${completed} / 8`;
  document.getElementById('summaryProgress').textContent = `${completed} / 8`;
  document.getElementById('progressCaption').textContent = psu ? 'Temel sistem parçaları seçildi · sistemin hazır' : cooler ? 'Soğutucu seçildi · güç kaynağı sırada' : selectedCase ? 'Kasa seçildi · işlemci soğutucu sırada' : storage ? 'Depolama seçildi · anakartına uygun kasa seç' : gpu ? 'Ekran kartı seçildi · depolama sırada' : ram ? 'İşlemci, anakart ve RAM seçildi · ekran kartı sırada' : board ? 'İşlemci ve anakart seçildi · RAM sırada' : hasModel ? 'İşlemcin seçildi · uyumlu anakart seç' : 'İşlemci seçimi bekleniyor';
  document.getElementById('progressBar').style.width = `${completed / 8 * 100}%`;
  saveSelection();
}

let gpuBenchmarkData = null;
let gpuBenchmarkLoadStarted = false;

const gpuBenchmarkMatchers = [
  [/RTX\s*5090/i, 'rtx5090'],
  [/RTX\s*5080/i, 'rtx5080'],
  [/RTX\s*5070\s*Ti/i, 'rtx5070ti'],
  [/RX\s*7900\s*XTX/i, 'rx7900xtx'],
  [/RX\s*9070\s*XT/i, 'rx9070xt'],
  [/RX\s*7900\s*XT/i, 'rx7900xt'],
  [/RX\s*9070\s*GRE/i, 'rx9070gre'],
  [/RX\s*9070(?!\s*(?:XT|GRE))/i, 'rx9070'],
  [/RTX\s*5070(?!\s*Ti)/i, 'rtx5070'],
  [/RX\s*7800\s*XT/i, 'rx7800xt'],
  [/RTX\s*5060\s*Ti/i, 'rtx5060ti16'],
  [/RX\s*7700\s*XT/i, 'rx7700xt'],
  [/RTX\s*5060(?!\s*Ti)/i, 'rtx5060'],
  [/RTX\s*5050/i, 'rtx5050']
];

function findGpuBenchmark(gpu) {
  if (!gpu || !gpuBenchmarkData?.gpu) return null;
  const label = `${gpu.name || ''} ${gpu.series || ''}`;
  const match = gpuBenchmarkMatchers.find(([pattern]) => pattern.test(label));
  if (!match) return null;
  // The benchmark source tests the 16GB RTX 5060 Ti variant only.
  if (match[1] === 'rtx5060ti16' && !/16\s*G(?:B)?/i.test(label)) return null;
  return gpuBenchmarkData.gpu[match[1]] || null;
}

function loadGpuBenchmarkData() {
  if (gpuBenchmarkData || gpuBenchmarkLoadStarted) return;
  gpuBenchmarkLoadStarted = true;
  fetch('assets/data/gpu-benchmarks-2026.json', { cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error(`GPU test verisi yüklenemedi (${response.status}).`);
      return response.json();
    })
    .then(data => {
      gpuBenchmarkData = data;
      if (!document.getElementById('systemSummaryStep')?.hidden) renderGamingBenchmarkResult();
    })
    .catch(error => {
      console.warn('Oyun benchmark verisi yüklenemedi:', error);
      const target = document.getElementById('gamingBenchmarkResult');
      if (target) target.textContent = 'Oyun test verisi şu anda yüklenemiyor. Sayfayı yenileyerek tekrar deneyebilirsin.';
    });
}

function renderPowerEstimate(family, gpu, psu) {
  const target = document.getElementById('powerEstimateContent');
  if (!target) return;
  const cpuProduct = getCpuCatalogProduct();
  const cpuAttributes = cpuProduct?.attributes || {};
  const gpuAttributes = gpu?._catalogProduct?.attributes || {};
  const cpuPower = Number(cpuAttributes.max_turbo_power_w || cpuAttributes.tdp_w) || null;
  const gpuPower = Number(gpuAttributes.board_power_w || gpuAttributes.tdp_w) || null;
  const cpuLabel = cpuAttributes.max_turbo_power_w ? 'CPU azami güç' : 'CPU TDP';
  const gpuLabel = gpuAttributes.board_power_w ? 'GPU kart gücü' : 'GPU TDP';

  target.replaceChildren();
  if (!family || !gpu) {
    const note = document.createElement('p');
    note.className = 'insight-muted';
    note.textContent = 'İşlemci ve ekran kartı seçildiğinde güç hesabı gösterilir.';
    target.append(note);
    return;
  }

  if (cpuPower && gpuPower) {
    // 75 W is an explicitly disclosed allowance for board, memory, storage and fans.
    const platformAllowance = 75;
    const estimatedLoad = cpuPower + gpuPower + platformAllowance;
    const recommendedPsu = Math.ceil((estimatedLoad * 1.3) / 50) * 50;
    const selectedPsuWatts = Number(psu?.watts) || 0;
    const usage = selectedPsuWatts ? Math.min(100, Math.round((estimatedLoad / selectedPsuWatts) * 100)) : 0;
    const metrics = document.createElement('div');
    metrics.className = 'power-estimate-grid';
    [
      [cpuLabel, `${cpuPower} W`],
      [gpuLabel, `${gpuPower} W`],
      ['Diğer bileşen payı', `${platformAllowance} W`],
      ['Tahmini sistem yükü', `${estimatedLoad} W`],
      ['%30 paylı PSU hedefi', `${recommendedPsu} W`],
      ['Seçili PSU', selectedPsuWatts ? `${selectedPsuWatts} W` : 'Seçilmedi']
    ].forEach(([label, value]) => {
      const metric = document.createElement('div'); metric.className = 'power-estimate-metric';
      const caption = document.createElement('span'); caption.textContent = label;
      const strong = document.createElement('strong'); strong.textContent = value;
      metric.append(caption, strong); metrics.append(metric);
    });
    target.append(metrics);
    if (selectedPsuWatts) {
      const track = document.createElement('div'); track.className = 'power-estimate-track';
      const fill = document.createElement('span');
      fill.style.width = `${usage}%`;
      if (selectedPsuWatts < estimatedLoad) fill.className = 'is-danger';
      else if (selectedPsuWatts < recommendedPsu) fill.className = 'is-warning';
      track.append(fill); target.append(track);
      const status = document.createElement('p');
      status.className = `power-estimate-status${selectedPsuWatts < estimatedLoad ? ' is-danger' : selectedPsuWatts < recommendedPsu ? ' is-warning' : ''}`;
      status.textContent = selectedPsuWatts < estimatedLoad
        ? `Seçili PSU tahmini ${estimatedLoad} W yükün altında. Daha yüksek kapasiteli güç kaynağı seç.`
        : selectedPsuWatts < recommendedPsu
          ? `PSU çalışabilir kapasite aralığında görünse de önerilen ${recommendedPsu} W hedefinin altında; daha fazla pay tercih edilir.`
          : `Seçili PSU, yaklaşık ${recommendedPsu} W tasarım hedefini karşılıyor.`;
      target.append(status);
    }
    const note = document.createElement('p'); note.className = 'power-estimate-missing';
    note.textContent = 'Bu değer gerçek priz ölçümü değildir. CPU için azami turbo güç/TDP, GPU için kart gücü/TDP ve diğer bileşenler için 75 W varsayımı kullanılır; hız aşırtma ve özel ekran kartı modelleri sonucu değiştirebilir.';
    target.append(note);
  } else {
    const missing = [];
    if (!cpuPower) missing.push('İşlemci için TDP veya azami turbo güç (W)');
    if (!gpuPower) missing.push('Ekran kartı için kart toplam gücü (TBP/TGP) veya TDP (W)');
    const note = document.createElement('p'); note.className = 'power-estimate-missing';
    note.textContent = `Hesap için yönetim panelinde şu teknik alanları doldur: ${missing.join(' ve ')}. Eksik değer tahmin edilerek uydurulmaz.`;
    target.append(note);
    if (gpu?.psuMin) {
      const rec = document.createElement('p'); rec.className = 'insight-muted';
      rec.textContent = `Ekran kartı üreticisinin referans sistem için önerdiği PSU kapasitesi: ${gpu.psuMin} W. Bu değer sistemin ölçülmüş tüketimi değildir.`;
      target.append(rec);
    }
  }
}

function renderGamingBenchmarkResult() {
  const target = document.getElementById('gamingBenchmarkResult');
  if (!target) return;
  const gpu = getGraphicsCard();
  target.replaceChildren();
  if (!gpuBenchmarkData) {
    const note = document.createElement('p'); note.className = 'insight-muted'; note.textContent = 'GPU test verisi yükleniyor…';
    target.append(note); loadGpuBenchmarkData(); return;
  }
  const benchmark = findGpuBenchmark(gpu);
  if (!benchmark) {
    const note = document.createElement('p'); note.className = 'insight-muted';
    note.textContent = gpu ? 'Bu ekran kartı modeli için doğrulanmış karşılaştırmalı test kaydı bulunmuyor. Yakın modelden FPS değeri türetilmedi.' : 'Ekran kartı seçildiğinde desteklenen modellerin test sonuçları burada gösterilir.';
    target.append(note); return;
  }
  const mode = document.getElementById('gamingBenchmarkMode')?.value || 'raster';
  const scores = benchmark[mode];
  if (!scores) {
    const note = document.createElement('p'); note.className = 'insight-muted'; note.textContent = 'Bu GPU için seçilen test türünde veri bulunmuyor.';
    target.append(note); return;
  }
  const grid = document.createElement('div'); grid.className = 'benchmark-fps-grid';
  [['1080p','1080p'],['1440p','1440p'],['4K','2160p']].forEach(([label,key]) => {
    const card = document.createElement('div'); card.className = 'benchmark-fps-card';
    const resolution = document.createElement('span'); resolution.textContent = label;
    const value = document.createElement('strong'); value.textContent = `${Number(scores[key]).toFixed(1)}`;
    const unit = document.createElement('small'); unit.textContent = 'FPS · geometrik ortalama';
    card.append(resolution, value, unit); grid.append(card);
  });
  target.append(grid);
  const source = document.createElement('p'); source.className = 'benchmark-source';
  source.textContent = `${benchmark.label} · ${gpuBenchmarkData.sourceName} · güncelleme ${gpuBenchmarkData.updated}. `;
  const link = document.createElement('a'); link.href = gpuBenchmarkData.source; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Test metodolojisi ve tam tablo';
  source.append(link); target.append(source);
}

function renderPerformanceInsights(family, gpu, psu) {
  renderPowerEstimate(family, gpu, psu);
  loadGpuBenchmarkData();
  renderGamingBenchmarkResult();
}

function renderSystemSummary() {
  const family = getFamily();
  const board = getMotherboard();
  const ram = getRamKit();
  const gpu = getGraphicsCard();
  const storage = (storageProducts[selection.storageType] || []).find(item => item.id === selection.storage) || null;
  const selectedCase = getCase();
  const cooler = getCpuCooler();
  const psu = getPowerSupply();
  const rows = [
    ['cpu', 'İşlemci', document.getElementById('summaryCpu').textContent, document.getElementById('summaryCpuDetail').textContent, getCpuCatalogProduct()],
    ['motherboard', 'Anakart', board?.name || 'Seçim gerekli', board ? `${board.chipset} · ${board.socket} · ${board.memory} · ${board.form}` : '', board?._catalogProduct],
    ['ram', 'Bellek (RAM)', ram?.name || 'Seçim gerekli', ram ? `${ram.capacity} GB · ${ram.spec} · ${ram.code}` : '', ram?._catalogProduct],
    ['gpu', 'Ekran kartı', gpu?.name || 'Seçim gerekli', gpu ? `${gpu.series} · sistem güç önerisi ${gpu.psuMin} W` : '', gpu?._catalogProduct],
    ['storage', 'Depolama', storage?.name || 'Seçim gerekli', storage ? `${storage.capacity} · ${storage.spec} · ${storage.code}` : '', storage?._catalogProduct],
    ['case', 'Kasa', selectedCase?.name || 'Seçim gerekli', selectedCase ? `${board.form} · GPU ${selectedCase.gpu} mm · CPU soğutucu ${selectedCase.cooler} mm · PSU ${selectedCase.psu} mm` : '', selectedCase?._catalogProduct],
    ['cooler', 'İşlemci soğutucu', cooler?.name || 'Seçim gerekli', cooler ? `${cooler.type} · ${cooler.spec} · ${family.socket}` : '', cooler?._catalogProduct],
    ['psu', 'Güç kaynağı', psu?.name || 'Seçim gerekli', psu ? `${psu.watts} W · ${psu.spec} · uzunluk ${psu.length} mm` : '', psu?._catalogProduct]
  ];
  const fullSummary = document.getElementById('fullSystemSummary');
  fullSummary.replaceChildren(...rows.map(([id, label, name, detail, product]) => {
    const row = document.createElement('article');
    row.className = 'full-summary-row';
    if (product) row.append(productVisual(product, true));
    const copy = document.createElement('div'); copy.className = 'full-summary-copy';
    const eyebrow = document.createElement('span'); eyebrow.textContent = label;
    const value = document.createElement('strong'); value.textContent = name;
    const specs = document.createElement('small'); specs.textContent = detail;
    copy.append(eyebrow, value, specs);
    const edit = document.createElement('button'); edit.type = 'button'; edit.className = 'summary-edit'; edit.dataset.editPart = id; edit.textContent = 'Değiştir';
    row.append(copy, edit);
    return row;
  }));

  const checks = evaluateBuilderCompatibility({ family, board, ram, gpu, storage, pcCase: selectedCase, cooler, psu });
  const compatibilityList = document.getElementById('fullCompatibilityList');
  const statusPresentation = {
    compatible: { className: 'is-ok', icon: '✓', label: 'Uyumlu' },
    warning: { className: 'is-warning', icon: '!', label: 'Uyarı' },
    incompatible: { className: 'is-error', icon: '×', label: 'Uyumsuz' },
    unknown: { className: 'is-unknown', icon: '?', label: 'Doğrulanamadı' }
  };
  compatibilityList.replaceChildren(...checks.map(check => {
    const presentation = statusPresentation[check.status] || statusPresentation.unknown;
    const item = document.createElement('article');
    item.className = `compatibility-result ${presentation.className}`;
    item.dataset.status = check.status;
    const icon = document.createElement('span'); icon.className = 'compatibility-result-icon'; icon.textContent = presentation.icon; icon.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('div');
    const heading = document.createElement('strong'); heading.textContent = check.title;
    const note = document.createElement('small'); note.textContent = check.detail;
    const status = document.createElement('span'); status.className = 'compatibility-result-status'; status.textContent = presentation.label;
    copy.append(heading, note, status); item.append(icon, copy); return item;
  }));
  const counts = checks.reduce((result, check) => { result[check.status] = (result[check.status] || 0) + 1; return result; }, {});
  const compatibilityHeading = document.querySelector('.compatibility-heading');
  if (compatibilityHeading) {
    let summary = compatibilityHeading.querySelector('.compatibility-summary');
    if (!summary) { summary = document.createElement('p'); summary.className = 'compatibility-summary'; compatibilityHeading.append(summary); }
    summary.textContent = `${counts.compatible || 0} uyumlu · ${counts.warning || 0} uyarı · ${counts.incompatible || 0} uyumsuz · ${counts.unknown || 0} doğrulanamayan kontrol`;
  }
  renderPerformanceInsights(family, gpu, psu);
}
function showFamilies() {
  const list = processorFamilies[selection.brand] || [];
  document.getElementById('selectedBrandLabel').textContent = selection.brand === 'intel' ? 'Intel' : 'AMD';
  familyChoices.replaceChildren(...list.map(family => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'family-choice';
    button.dataset.family = family.id;
    button.setAttribute('aria-pressed', String(selection.family === family.id));
    const copy = document.createElement('strong'); copy.textContent = family.name;
    const note = document.createElement('span'); note.textContent = family.note;
    button.append(copy, note);
    return button;
  }));
  configurePicker(familyChoices, list, {
    brand: null,
    series: family => {
      const id = family.id;
      if (id.startsWith('ultra')) return 'Core Ultra';
      if (id.startsWith('i3')) return 'Core i3';
      if (id.startsWith('i5')) return 'Core i5';
      if (id.startsWith('i7')) return 'Core i7';
      if (id.startsWith('i9')) return 'Core i9';
      return family.name.split(' · ')[0];
    },
    limit: 6,
    seriesLabel: 'İşlemci serisi'
  });
}

// Product groups stay compact and can be narrowed without scrolling through every item.
function configurePicker(container, items, { brand = item => item.brand || item.name.split(/\s+/)[0], series = () => '', limit = 6, brandLabel = 'Marka', seriesLabel = 'Seri' } = {}) {
  const parent = container.parentElement;
  let controls = parent.querySelector(`.picker-controls[data-for="${container.id}"]`);
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'picker-controls';
    controls.dataset.for = container.id;
    controls.innerHTML = `<label><span>${brandLabel}</span><select data-picker-brand aria-label="${brandLabel} filtresi"><option value="">Tüm markalar</option></select></label><label><span>${seriesLabel}</span><select data-picker-series aria-label="${seriesLabel} filtresi"><option value="">Tüm seriler</option></select></label><span class="picker-result" aria-live="polite"></span><button type="button" class="picker-more" hidden></button>`;
    parent.insertBefore(controls, container);
    controls.addEventListener('change', apply);
    controls.querySelector('.picker-more').addEventListener('click', event => {
      controls.dataset.expanded = controls.dataset.expanded === 'true' ? 'false' : 'true';
      event.currentTarget.setAttribute('aria-expanded', String(controls.dataset.expanded === 'true'));
      apply();
    });
  }
  const brandSelect = controls.querySelector('[data-picker-brand]');
  const seriesSelect = controls.querySelector('[data-picker-series]');
  const oldBrand = brandSelect.value;
  const oldSeries = seriesSelect.value;
  const unique = getter => [...new Set(items.map(item => getter ? getter(item) : '').filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), 'tr'));
  const brands = brand ? unique(brand) : [];
  const seriesList = series ? unique(series) : [];
  brandSelect.parentElement.hidden = !brand || brands.length < 2;
  seriesSelect.parentElement.hidden = !series || seriesList.length < 2;
  const fill = (select, values, first, previous) => {
    select.replaceChildren(new Option(first, ''), ...values.map(value => new Option(value, value)));
    select.value = values.includes(previous) ? previous : '';
  };
  if (brand) fill(brandSelect, brands, 'Tüm markalar', oldBrand);
  if (series) fill(seriesSelect, seriesList, seriesLabel === 'Kapasite' ? 'Tüm kapasiteler' : 'Tüm seriler', oldSeries);
  [...container.children].forEach((card, index) => {
    card.dataset.pickerBrand = brand ? String(brand(items[index]) || '') : '';
    card.dataset.pickerSeries = series ? String(series(items[index]) || '') : '';
  });
  function apply() {
    const cards = [...container.children];
    const visible = cards.filter(card => (!brandSelect.value || card.dataset.pickerBrand === brandSelect.value) && (!seriesSelect.value || card.dataset.pickerSeries === seriesSelect.value));
    const expanded = controls.dataset.expanded === 'true';
    cards.forEach(card => { card.hidden = !visible.includes(card) || (!expanded && visible.indexOf(card) >= limit); });
    const more = controls.querySelector('.picker-more');
    more.hidden = visible.length <= limit;
    more.textContent = expanded ? 'Daha az göster' : `Daha fazla göster (${visible.length - limit})`;
    controls.querySelector('.picker-result').textContent = `${visible.length} ürün`;
  }
  apply();
}
function renderModels() {
  const family = getFamily();
  if (!family) return;
  document.getElementById('selectedFamilyLabel').textContent = `${selection.brand === 'intel' ? 'Intel' : 'AMD'} · ${family.name}`;
  document.getElementById('modelCount').textContent = `${family.models.length} model · ${family.generation}`;
  const query = modelSearch.value.trim().toLocaleLowerCase('tr-TR');
  const matches = family.models.filter(model => modelLabel(family, model).toLocaleLowerCase('tr-TR').includes(query));
  modelChoices.replaceChildren(...matches.map(model => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'model-card';
    button.dataset.model = model;
    button.setAttribute('aria-pressed', String(selection.model === model));
    const name = document.createElement('strong'); name.textContent = modelLabel(family, model);
    const detail = document.createElement('span'); detail.textContent = `${family.generation} · Üretici model adı`;
    const chip = document.createElement('span'); chip.className = 'model-chip'; chip.textContent = selection.brand === 'intel' ? family.name.toLocaleLowerCase('tr-TR').includes('ultra') ? 'Intel Core Ultra' : 'Intel Core' : 'AMD Ryzen';
    const catalogProduct = family.products?.find(product => normalizeBuilderText(product.model || product.name) === normalizeBuilderText(model));
    if (catalogProduct) { button.append(productVisual(catalogProduct)); button.disabled = catalogProduct.stock === 0; }
    button.append(name, detail, chip);
    if (catalogProduct) appendProductPrice(button, catalogProduct);
    return button;
  }));
  configurePicker(modelChoices, matches.map(model => ({ name: modelLabel(family, model) })), { brand: null, series: null, limit: 8 });
  document.getElementById('noModels').hidden = matches.length > 0;
}
function renderMotherboards() {
  const family = getFamily();
  if (!family || !selection.model) return;
  const allBoards = (motherboardsBySocket[family.socket] || []).map(board => ({ ...board, socket: family.socket }));
  const query = motherboardSearch.value.trim().toLocaleLowerCase('tr-TR');
  const boards = allBoards.filter(board => `${board.name} ${board.chipset} ${board.memory} ${board.form}`.toLocaleLowerCase('tr-TR').includes(query));
  document.getElementById('motherboardSocketLabel').textContent = `${modelLabel(family, selection.model)} · ${family.socket}`;
  document.getElementById('motherboardCount').textContent = `${boards.length} uyumlu örnek model · ${family.socket}`;
  motherboardChoices.replaceChildren(...boards.map(board => {
    const article = document.createElement('article');
    article.className = 'motherboard-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'motherboard-choice';
    button.dataset.motherboard = board.id;
    button.setAttribute('aria-pressed', String(selection.motherboard === board.id));
    const heading = document.createElement('span'); heading.className = 'motherboard-name'; heading.textContent = board.name;
    const badges = document.createElement('span'); badges.className = 'motherboard-badges';
    [board.memory, board.form].forEach(label => { const badge = document.createElement('span'); badge.textContent = label; badges.append(badge); });
    const specs = document.createElement('span'); specs.className = 'motherboard-specs';
    specs.textContent = `${board.chipset} · ${board.socket}`;
    const note = document.createElement('span'); note.className = 'motherboard-note'; note.textContent = board.note || 'Bu anakart soketi seçtiğin işlemci ailesiyle eşleşiyor.';
    if (board._catalogProduct) { button.append(productVisual(board._catalogProduct)); button.disabled = board._catalogProduct.stock === 0; }
    button.append(heading, badges, specs, note);
    if (board._catalogProduct) appendProductPrice(button, board._catalogProduct);
    article.append(button);
    if (board.url) { const source = document.createElement('a'); source.className = 'board-source'; source.href = board.url; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Üretici özellikleri ↗'; article.append(source); }
    return article;
  }));
  configurePicker(motherboardChoices, boards, { brand: board => board.name.split(/\s+/)[0], series: board => board.chipset, limit: 6 });
  document.getElementById('noMotherboards').hidden = boards.length > 0;
}
function renderRamKits() {
  const board = getMotherboard();
  if (!board) return;
  const allKits = ramKitsByType[board.memory] || [];
  const capacities = [...new Set(allKits.map(kit => kit.capacity))].sort((a, b) => a - b);
  if (!capacities.includes(Number(selection.ramCapacity))) selection.ramCapacity = capacities.includes(32) ? 32 : capacities[0];
  document.getElementById('ramTypeLabel').textContent = `${board.name} · ${board.memory}`;
  document.getElementById('ramCount').textContent = `${allKits.length} örnek kit · anakart bellek türü: ${board.memory}`;
  document.querySelectorAll('[data-ram-capacity]').forEach(button => {
    const capacity = Number(button.dataset.ramCapacity);
    button.hidden = !capacities.includes(capacity);
    button.setAttribute('aria-pressed', String(capacity === Number(selection.ramCapacity)));
  });
  const query = ramSearch.value.trim().toLocaleLowerCase('tr-TR');
  const kits = allKits.filter(kit => kit.capacity === Number(selection.ramCapacity) && `${kit.name} ${kit.spec} ${kit.code}`.toLocaleLowerCase('tr-TR').includes(query));
  ramChoices.replaceChildren(...kits.map(kit => {
    const article = document.createElement('article');
    article.className = 'ram-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ram-choice';
    button.dataset.ram = kit.id;
    button.setAttribute('aria-pressed', String(selection.ram === kit.id));
    const name = document.createElement('strong'); name.textContent = kit.name;
    const spec = document.createElement('span'); spec.className = 'ram-spec'; spec.textContent = kit.spec;
    const code = document.createElement('small'); code.textContent = `Ürün kodu: ${kit.code}`;
    if (kit._catalogProduct) { button.append(productVisual(kit._catalogProduct)); button.disabled = kit._catalogProduct.stock === 0; }
    button.append(name, spec, code);
    if (kit._catalogProduct) appendProductPrice(button, kit._catalogProduct);
    article.append(button);
    if (kit.url) { const source = document.createElement('a'); source.className = 'board-source'; source.href = kit.url; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Üretici ürün sayfası ↗'; article.append(source); }
    return article;
  }));
  configurePicker(ramChoices, kits, { brand: kit => kit.brand || kit.name.split(/\s+/)[0], series: kit => (kit.spec.match(/DDR\d-?\d+/i) || [kit.spec.split(' · ')[0]])[0], limit: 6 });
  document.getElementById('noRam').hidden = kits.length > 0;
}
function renderGraphicsCards() {
  const cards = graphicsCards[selection.gpuBrand] || [];
  document.getElementById('gpuModelArea').hidden = !selection.gpuBrand;
  document.getElementById('gpuBrandLabel').textContent = selection.gpuBrand || 'Marka seçilmedi';
  document.querySelectorAll('[data-gpu-brand]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.gpuBrand === selection.gpuBrand)));
  document.getElementById('gpuCount').textContent = `${cards.length} örnek model · ${selection.gpuBrand === 'NVIDIA' ? 'GeForce RTX' : 'Radeon RX'} ürün ailesi`;
  const query = gpuSearch.value.trim().toLocaleLowerCase('tr-TR');
  const matches = cards.filter(card => `${card.name} ${card.series}`.toLocaleLowerCase('tr-TR').includes(query));
  gpuChoices.replaceChildren(...matches.map(card => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'model-card';
    button.dataset.gpu = card.id;
    button.setAttribute('aria-pressed', String(selection.gpu === card.id));
    const name = document.createElement('strong'); name.textContent = card.name;
    const series = document.createElement('span'); series.textContent = `${card.series} · üretici model ailesi`;
    const chip = document.createElement('span'); chip.className = 'model-chip'; chip.textContent = selection.gpuBrand;
    if (card._catalogProduct) { button.append(productVisual(card._catalogProduct)); button.disabled = card._catalogProduct.stock === 0; }
    if (!Number(card._catalogProduct?.attributes?.length_mm)) { const warning = document.createElement('span'); warning.className = 'model-warning'; warning.textContent = 'Kart uzunluğu eksik · kasa uyumu doğrulanamıyor'; button.append(warning); }
    button.append(name, series, chip);
    if (card._catalogProduct) appendProductPrice(button, card._catalogProduct);
    return button;
  }));
  configurePicker(gpuChoices, matches, { brand: card => card.brand || card.name.split(/\s+/)[0], series: card => (card.name.match(/(?:RTX|RX)\s?\d{4}(?:\s?Ti)?/i) || [card.series.split(' · ')[0]])[0], limit: 6, seriesLabel: 'Ekran kartı serisi' });
  document.getElementById('noGpu').hidden = matches.length > 0 || !selection.gpuBrand;
}
function renderStorageProducts() {
  const products = storageProducts[selection.storageType] || [];
  document.getElementById('storageModelArea').hidden = !selection.storageType;
  document.querySelectorAll('[data-storage-type]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.storageType === selection.storageType)));
  const typeNames = { nvme: 'NVMe M.2 SSD', sata: 'SATA SSD', hdd: 'HDD' };
  document.getElementById('storageTypeLabel').textContent = typeNames[selection.storageType] || 'Depolama';
  document.getElementById('storageCount').textContent = `${products.length} örnek model · ${typeNames[selection.storageType] || 'Önce depolama türü seç'}`;
  const query = storageSearch.value.trim().toLocaleLowerCase('tr-TR');
  const matches = products.filter(product => `${product.name} ${product.spec} ${product.code}`.toLocaleLowerCase('tr-TR').includes(query));
  storageChoices.replaceChildren(...matches.map(product => {
    const article = document.createElement('article');
    article.className = 'storage-product-entry';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'model-card';
    button.dataset.storage = product.id;
    button.setAttribute('aria-pressed', String(selection.storage === product.id));
    const name = document.createElement('strong'); name.textContent = product.name;
    const spec = document.createElement('span'); spec.textContent = product.spec;
    const chip = document.createElement('span'); chip.className = 'model-chip'; chip.textContent = `${product.capacity} · ${product.code}`;
    if (product._catalogProduct) { button.append(productVisual(product._catalogProduct)); button.disabled = product._catalogProduct.stock === 0; }
    button.append(name, spec, chip);
    if (product._catalogProduct) appendProductPrice(button, product._catalogProduct);
    article.append(button);
    if (product.url) { const source = document.createElement('a'); source.className = 'board-source'; source.href = product.url; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Üretici ürün bilgisi ↗'; article.append(source); }
    return article;
  }));
  configurePicker(storageChoices, matches, { brand: product => product.name.split(/\s+/)[0], series: product => product.capacity, limit: 6, seriesLabel: 'Kapasite' });
  document.getElementById('noStorage').hidden = matches.length > 0 || !selection.storageType;
}
function renderCases() {
  const board = getMotherboard();
  if (!board) return;
  const compatible = pcCases.filter(item => !item.supports.length || !board.form || item.supports.includes(board.form));
  document.getElementById('caseBoardLabel').textContent = `${board.name} · ${board.form}`;
  document.getElementById('caseCount').textContent = `${compatible.length} uyumlu örnek kasa · ${board.form} anakart desteği`;
  const query = caseSearch.value.trim().toLocaleLowerCase('tr-TR');
  const matches = compatible.filter(item => `${item.name} ${item.note} ${item.supports.join(' ')}`.toLocaleLowerCase('tr-TR').includes(query));
  caseChoices.replaceChildren(...matches.map(item => {
    const article = document.createElement('article');
    article.className = 'case-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'case-choice';
    button.dataset.case = item.id;
    button.setAttribute('aria-pressed', String(selection.pcCase === item.id));
    const name = document.createElement('strong'); name.className = 'case-name'; name.textContent = item.name;
    const note = document.createElement('span'); note.className = 'case-note'; note.textContent = item.note;
    const tags = document.createElement('span'); tags.className = 'motherboard-badges';
    [`GPU ${item.gpu || 'bilinmiyor'} mm`, `Soğutucu ${item.cooler || 'bilinmiyor'} mm`, `PSU ${item.psu || 'bilinmiyor'} mm`].forEach(label => { const tag = document.createElement('span'); tag.textContent = label; tags.append(tag); });
    const support = document.createElement('span'); support.className = 'case-note'; support.textContent = item.supports.length ? `Anakart desteği: ${item.supports.join(' · ')}` : 'Anakart desteği katalogda eksik · üretici sayfasından doğrula';
    if (item._catalogProduct) { button.append(productVisual(item._catalogProduct)); button.disabled = item._catalogProduct.stock === 0; }
    if (!item.gpu || !item.cooler || !item.psu || !item.supports.length) { const warning = document.createElement('span'); warning.className = 'model-warning'; warning.textContent = 'Bazı kasa ölçüleri eksik; satın almadan önce doğrula'; button.append(warning); }
    button.append(name, note, tags, support);
    if (item._catalogProduct) appendProductPrice(button, item._catalogProduct);
    const source = document.createElement('a'); source.className = 'board-source'; source.href = item.url; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Üretici özellikleri ↗';
    article.append(button, source);
    return article;
  }));
  configurePicker(caseChoices, matches, { brand: item => item.name.split(/\s+/)[0], series: item => item.supports.includes('ATX') ? 'ATX destekli' : 'Kompakt', limit: 6, seriesLabel: 'Boyut' });
  document.getElementById('noCases').hidden = matches.length > 0;
}
function renderCpuCoolers() {
  const family = getFamily(); const selectedCase = getCase();
  const compatible = family && selectedCase ? cpuCoolers.filter(item => (!item.sockets.length || item.sockets.includes(family.socket)) && (item.radiator ? (!selectedCase.radiators.length || selectedCase.radiators.includes(item.radiator)) : (!item.height || !selectedCase.cooler || item.height <= selectedCase.cooler))) : [];
  const query = coolerSearch.value.trim().toLocaleLowerCase('tr-TR');
  const matches = compatible.filter(item => `${item.name} ${item.type} ${item.spec}`.toLocaleLowerCase('tr-TR').includes(query));
  coolerChoices.replaceChildren(...matches.map(item => {
    const card = document.createElement('article'); card.className = 'cooler-card';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'cooler-choice'; button.dataset.cooler = item.id; button.setAttribute('aria-pressed', String(selection.cooler === item.id));
    const name = document.createElement('strong'); name.textContent = item.name;
    const type = document.createElement('span'); type.className = 'cooler-type'; type.textContent = item.type;
    const spec = document.createElement('small'); spec.textContent = `${item.spec} · ${family.socket}`;
    if (item._catalogProduct) { button.append(productVisual(item._catalogProduct)); button.disabled = item._catalogProduct.stock === 0; }
    if (!item.sockets.length || (!item.radiator && !item.height)) { const warning = document.createElement('span'); warning.className = 'model-warning'; warning.textContent = 'Soğutucu uyumluluk verisi eksik · doğrula'; button.append(warning); }
    button.append(name, type, spec);
    if (item._catalogProduct) appendProductPrice(button, item._catalogProduct);
    const source = document.createElement('a'); source.className = 'board-source'; source.href = item.url; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Üretici özellikleri ↗';
    card.append(button, source); return card;
  }));
  configurePicker(coolerChoices, matches, { brand: item => item.name.split(/\s+/)[0], series: item => item.type, limit: 6, seriesLabel: 'Soğutma türü' });
  document.getElementById('noCoolers').hidden = matches.length > 0;
}
function renderPowerSupplies() {
  const gpu = getGraphicsCard();
  const selectedCase = getCase();
  if (!gpu || !selectedCase) return;
  const compatible = powerSupplies.filter(item => (!item.length || !selectedCase.psu || item.length <= selectedCase.psu));
  document.getElementById('psuGpuLabel').textContent = `${gpu.name} · üretici önerisi en az ${gpu.psuMin} W`;
  document.getElementById('psuCount').textContent = `${compatible.length} ürün · ${gpu.psuMin ? `${gpu.psuMin} W üretici önerisi` : 'PSU önerisi doğrulanamadı'} · kasa PSU sınırı ${selectedCase.psu || 'bilinmiyor'} mm`;
  const query = psuSearch.value.trim().toLocaleLowerCase('tr-TR');
  const matches = compatible.filter(item => `${item.name} ${item.spec} ${item.watts} W`.toLocaleLowerCase('tr-TR').includes(query));
  psuChoices.replaceChildren(...matches.map(item => {
    const article = document.createElement('article');
    article.className = 'psu-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'psu-choice';
    button.dataset.psu = item.id;
    button.setAttribute('aria-pressed', String(selection.psu === item.id));
    const name = document.createElement('strong'); name.className = 'psu-name'; name.textContent = item.name;
    const watts = document.createElement('span'); watts.className = 'psu-watts'; watts.textContent = `${item.watts} W · ${item.length} mm uzunluk`;
    const spec = document.createElement('span'); spec.className = 'psu-spec'; spec.textContent = item.spec;
    if (item.watts && gpu.psuMin && item.watts < gpu.psuMin) { const warning = document.createElement('span'); warning.className = 'model-warning'; warning.textContent = `Üretici önerisi ${gpu.psuMin} W; bu PSU ${item.watts} W`; button.append(warning); }
    if (item._catalogProduct) { button.append(productVisual(item._catalogProduct)); button.disabled = item._catalogProduct.stock === 0; }
    button.append(name, watts, spec);
    if (item._catalogProduct) appendProductPrice(button, item._catalogProduct);
    const source = document.createElement('a'); source.className = 'board-source'; source.href = item.url; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Üretici özellikleri ↗';
    article.append(button, source);
    return article;
  }));
  configurePicker(psuChoices, matches, { brand: item => item.name.split(/\s+/)[0], series: item => `${Math.floor(item.watts / 100) * 100} W sınıfı`, limit: 6, seriesLabel: 'Güç' });
  document.getElementById('noPsu').hidden = matches.length > 0;
}
function updateStage() {
  updateSummary();
  if (!selection.brand) { showStage('brand'); return; }
  showFamilies();
  if (!selection.family || !getFamily()) { showStage('family'); return; }
  showStage('model');
  renderModels();
  if (!selection.model) return;
  showStage('motherboard');
  renderMotherboards();
  if (!selection.motherboard) return;
  showStage('ram');
  renderRamKits();
  if (!selection.ram) return;
  showStage('gpu');
  renderGraphicsCards();
  if (!selection.gpu) return;
  showStage('storage');
  renderStorageProducts();
  if (!selection.storage) return;
  showStage('case');
  renderCases();
  if (!selection.pcCase) return;
  showStage('cooler');
  renderCpuCoolers();
  if (!selection.cooler) return;
  showStage('psu');
  renderPowerSupplies();
  if (!selection.psu) return;
  showStage('summary');
  renderSystemSummary();
}

document.querySelectorAll('[data-brand]').forEach(button => button.addEventListener('click', () => {
  selection = { brand: button.dataset.brand, family: '', model: '', motherboard: '', ram: '', ramCapacity: 32 };
  message.textContent = '';
  updateStage();
}));
familyChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-family]');
  if (!button) return;
  const oldSocket = getFamily()?.socket;
  const newSocket = (processorFamilies[selection.brand] || []).find(family => family.id === button.dataset.family)?.socket;
  if (oldSocket && newSocket !== oldSocket) { selection.motherboard = ''; selection.ram = ''; }
  selection.family = button.dataset.family;
  selection.model = '';
  modelSearch.value = '';
  message.textContent = '';
  updateStage();
});
modelChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-model]');
  if (!button) return;
  selection.model = button.dataset.model;
  updateStage();
  message.textContent = 'İşlemcin kaydedildi. Şimdi yalnızca bu soketle uyumlu anakartları seçebilirsin.';
});
modelSearch.addEventListener('input', renderModels);
document.getElementById('backToBrand').addEventListener('click', () => {
  selection = { brand: '', family: '', model: '', motherboard: '', ram: '', ramCapacity: 32 };
  updateStage();
});
document.getElementById('backToFamily').addEventListener('click', () => {
  selection.family = '';
  selection.model = '';
  selection.motherboard = '';
  updateStage();
});
document.getElementById('editCpu').addEventListener('click', () => {
  showStage(selection.family ? 'model' : selection.brand ? 'family' : 'brand');
  if (selection.family) renderModels();
});
document.getElementById('resetBuilder').addEventListener('click', () => {
  selection = { brand: '', family: '', model: '', motherboard: '', ram: '', ramCapacity: 32 };
  modelSearch.value = '';
  message.textContent = '';
  updateStage();
});
document.getElementById('motherboardStepButton').addEventListener('click', () => {
  if (!selection.model) return;
  showStage('motherboard');
  updateSummary();
  renderMotherboards();
});
document.getElementById('ramStepButton').addEventListener('click', () => {
  if (!selection.motherboard) return;
  showStage('ram'); updateSummary(); renderRamKits();
});
document.getElementById('cpuStepButton').addEventListener('click', () => {
  if (!selection.brand) { showStage('brand'); return; }
  if (!selection.family) { showFamilies(); showStage('family'); return; }
  showStage('model'); renderModels();
});
document.getElementById('backToCpuModels').addEventListener('click', () => {
  showStage('model'); renderModels();
});
motherboardSearch.addEventListener('input', renderMotherboards);
motherboardChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-motherboard]');
  if (!button) return;
  const previousBoard = getMotherboard();
  const selectedBoard = (motherboardsBySocket[getFamily()?.socket] || []).find(board => board.id === button.dataset.motherboard);
  if (previousBoard?.memory !== selectedBoard?.memory) selection.ram = '';
  selection.motherboard = button.dataset.motherboard;
  updateStage();
  message.textContent = 'Anakart seçildi. Şimdi uygun bellek türü ve kit kapasitesini seçebilirsin.';
});
document.getElementById('editMotherboard').addEventListener('click', () => {
  showStage('motherboard'); updateSummary(); renderMotherboards();
});
document.getElementById('backToMotherboard').addEventListener('click', () => {
  showStage('motherboard'); renderMotherboards();
});
document.querySelectorAll('[data-ram-capacity]').forEach(button => button.addEventListener('click', () => {
  selection.ramCapacity = Number(button.dataset.ramCapacity);
  message.textContent = '';
  renderRamKits();
}));
ramSearch.addEventListener('input', renderRamKits);
ramChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-ram]');
  if (!button) return;
  selection.ram = button.dataset.ram;
  updateStage();
  message.textContent = 'RAM seçimin kaydedildi ve sistem özetine eklendi.';
});
document.getElementById('editRam').addEventListener('click', () => {
  showStage('ram'); updateSummary(); renderRamKits();
});
document.getElementById('gpuStepButton').addEventListener('click', () => {
  if (!selection.ram) return;
  showStage('gpu'); renderGraphicsCards();
});
document.getElementById('backToRam').addEventListener('click', () => {
  showStage('ram'); renderRamKits();
});
document.querySelectorAll('[data-gpu-brand]').forEach(button => button.addEventListener('click', () => {
  if (selection.gpuBrand !== button.dataset.gpuBrand) selection.gpu = '';
  selection.gpuBrand = button.dataset.gpuBrand;
  gpuSearch.value = '';
  updateSummary(); renderGraphicsCards();
  message.textContent = '';
}));
gpuSearch.addEventListener('input', renderGraphicsCards);
gpuChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-gpu]');
  if (!button) return;
  selection.gpu = button.dataset.gpu;
  updateStage();
  message.textContent = 'Ekran kartı seçimin kaydedildi ve sistem özetine eklendi.';
});
document.getElementById('editGpu').addEventListener('click', () => {
  showStage('gpu'); renderGraphicsCards();
});
document.getElementById('storageStepButton').addEventListener('click', () => {
  if (!selection.gpu) return;
  showStage('storage'); renderStorageProducts();
});
document.getElementById('backToGpu').addEventListener('click', () => {
  showStage('gpu'); renderGraphicsCards();
});
document.querySelectorAll('[data-storage-type]').forEach(button => button.addEventListener('click', () => {
  if (selection.storageType !== button.dataset.storageType) selection.storage = '';
  selection.storageType = button.dataset.storageType;
  storageSearch.value = '';
  updateSummary(); renderStorageProducts();
  message.textContent = '';
}));
storageSearch.addEventListener('input', renderStorageProducts);
storageChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-storage]');
  if (!button) return;
  selection.storage = button.dataset.storage;
  updateStage();
  message.textContent = 'Depolama seçimin kaydedildi ve sistem özetine eklendi.';
});
document.getElementById('editStorage').addEventListener('click', () => {
  showStage('storage'); renderStorageProducts();
});
document.getElementById('caseStepButton').addEventListener('click', () => {
  if (!selection.storage) return;
  showStage('case'); renderCases();
});
document.getElementById('backToStorage').addEventListener('click', () => {
  showStage('storage'); renderStorageProducts();
});
caseSearch.addEventListener('input', renderCases);
caseChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-case]');
  if (!button) return;
  selection.pcCase = button.dataset.case;
  updateStage();
  message.textContent = 'Kasan anakart boyutunla uyumlu ve sistem özetine eklendi.';
});
document.getElementById('editCase').addEventListener('click', () => {
  showStage('case'); renderCases();
});
document.getElementById('coolerStepButton').addEventListener('click', () => {
  if (!selection.pcCase || !selection.model) return;
  showStage('cooler'); renderCpuCoolers();
});
document.getElementById('backToCaseFromCooler').addEventListener('click', () => { showStage('case'); renderCases(); });
coolerSearch.addEventListener('input', renderCpuCoolers);
coolerChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-cooler]'); if (!button) return;
  selection.cooler = button.dataset.cooler; updateStage();
  message.textContent = 'Soğutucun işlemci soketi ve kasa ölçülerine göre seçildi.';
});
document.getElementById('editCooler').addEventListener('click', () => { showStage('cooler'); renderCpuCoolers(); });
document.getElementById('psuStepButton').addEventListener('click', () => {
  if (!selection.pcCase || !selection.gpu || !selection.cooler) return;
  showStage('psu'); renderPowerSupplies();
});
document.getElementById('backToCooler').addEventListener('click', () => { showStage('cooler'); renderCpuCoolers(); });
psuSearch.addEventListener('input', renderPowerSupplies);
psuChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-psu]');
  if (!button) return;
  selection.psu = button.dataset.psu;
  updateStage();
  message.textContent = 'Güç kaynağı seçimin ekran kartı gereksinimine ve kasa uzunluk sınırına uyuyor.';
});
document.getElementById('editPsu').addEventListener('click', () => {
  showStage('psu'); renderPowerSupplies();
});
document.getElementById('printSystemSummary').addEventListener('click', () => window.print());
document.getElementById('gamingBenchmarkMode')?.addEventListener('change', renderGamingBenchmarkResult);
document.getElementById('editBuildFromSummary').addEventListener('click', () => {
  showStage('model'); renderModels();
});
document.getElementById('fullSystemSummary').addEventListener('click', event => {
  const button = event.target.closest('[data-edit-part]');
  if (!button) return;
  const editButtonByPart = {
    cpu: 'editCpu', motherboard: 'editMotherboard', ram: 'editRam', gpu: 'editGpu',
    storage: 'editStorage', case: 'editCase', cooler: 'editCooler', psu: 'editPsu'
  };
  document.getElementById(editButtonByPart[button.dataset.editPart])?.click();
});
systemTabs.addEventListener('click', event => {
  const button = event.target.closest('[data-system-id]');
  if (button) switchSystem(button.dataset.systemId);
});
loadBuilderCatalog();
