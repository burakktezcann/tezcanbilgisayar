-- Power attributes for the system-builder estimator.
-- CPU values use manufacturer TDP and, where available, maximum turbo/package power.
-- GPU values use reference/typical board power; partner overclocked cards may differ.
-- Existing JSON attributes are preserved by the JSONB merge.

UPDATE public.catalog_products AS product
SET attributes = COALESCE(product.attributes, '{}'::jsonb)
  || jsonb_build_object('tdp_w', power_data.tdp_w)
  || CASE WHEN power_data.max_turbo_power_w IS NULL
       THEN '{}'::jsonb
       ELSE jsonb_build_object('max_turbo_power_w', power_data.max_turbo_power_w)
     END
FROM (VALUES
  ('Intel Core i3-14100', 60, NULL),
  ('Intel Core i3-14100F', 60, NULL),
  ('Intel Core i3-13100', 60, NULL),
  ('Intel Core i3-13100F', 60, NULL),
  ('Intel Core i3-12100', 60, NULL),
  ('Intel Core i3-12100F', 60, NULL),
  ('Intel Core i5-14600K', 125, 181),
  ('Intel Core i5-14600KF', 125, 181),
  ('Intel Core i5-14500', 65, 154),
  ('Intel Core i5-14400', 65, 148),
  ('Intel Core i5-14400F', 65, 148),
  ('Intel Core i5-13600K', 125, 181),
  ('Intel Core i5-13600KF', 125, 181),
  ('Intel Core i5-13400F', 65, 148),
  ('Intel Core i5-12600K', 125, 150),
  ('Intel Core i5-12400F', 65, 117),
  ('Intel Core i7-14700K', 125, 253),
  ('Intel Core i7-14700KF', 125, 253),
  ('Intel Core i7-14700F', 65, 219),
  ('Intel Core i7-13700K', 125, 253),
  ('Intel Core i7-13700KF', 125, 253),
  ('Intel Core i7-12700K', 125, 190),
  ('Intel Core i7-12700F', 65, 180),
  ('Intel Core i9-14900K', 125, 253),
  ('Intel Core i9-14900KF', 125, 253),
  ('Intel Core i9-14900F', 65, 219),
  ('Intel Core i9-13900K', 125, 253),
  ('Intel Core i9-13900KF', 125, 253),
  ('Intel Core i9-12900K', 125, 241),
  ('Intel Core i9-12900KF', 125, 241),
  ('Intel Core Ultra 5 250K Plus', 125, 159),
  ('Intel Core Ultra 5 250KF Plus', 125, 159),
  ('Intel Core Ultra 5 245K', 125, 159),
  ('Intel Core Ultra 5 245KF', 125, 159),
  ('Intel Core Ultra 5 225', 65, 121),
  ('Intel Core Ultra 5 225F', 65, 121),
  ('Intel Core Ultra 7 270K Plus', 125, 250),
  ('Intel Core Ultra 7 265K', 125, 250),
  ('Intel Core Ultra 7 265KF', 125, 250),
  ('Intel Core Ultra 9 285K', 125, 250),
  ('Intel Core Ultra 9 285', 125, 250),
  ('AMD Ryzen 5 9600X', 65, NULL),
  ('AMD Ryzen 5 9600', 65, NULL),
  ('AMD Ryzen 5 9500F', 65, NULL),
  ('AMD Ryzen 5 8600G', 65, NULL),
  ('AMD Ryzen 5 8500G', 65, NULL),
  ('AMD Ryzen 7 9850X3D', 120, 162),
  ('AMD Ryzen 7 9800X3D', 120, 162),
  ('AMD Ryzen 7 9700X', 65, NULL),
  ('AMD Ryzen 7 9700F', 65, NULL),
  ('AMD Ryzen 7 8700G', 65, NULL),
  ('AMD Ryzen 9 9950X3D2 Dual Edition', 200, 270),
  ('AMD Ryzen 9 9950X3D', 170, 230),
  ('AMD Ryzen 9 9950X', 170, 230),
  ('AMD Ryzen 9 9900X3D', 120, 230),
  ('AMD Ryzen 9 9900X', 120, 162),
  ('AMD Ryzen 5 · 7000 Serisi 7600X', 105, NULL),
  ('AMD Ryzen 5 · 7000 Serisi 7600', 65, NULL),
  ('AMD Ryzen 7 · 7000 Serisi 7800X3D', 120, NULL),
  ('AMD Ryzen 7 · 7000 Serisi 7700X', 105, NULL),
  ('AMD Ryzen 7 · 7000 Serisi 7700', 65, NULL),
  ('AMD Ryzen 9 · 7000 Serisi 7950X3D', 120, NULL),
  ('AMD Ryzen 9 · 7000 Serisi 7950X', 170, NULL),
  ('AMD Ryzen 9 · 7000 Serisi 7900X', 170, NULL),
  ('AMD Ryzen 9 · 7000 Serisi 7900', 65, NULL)
) AS power_data(name, tdp_w, max_turbo_power_w)
WHERE product.name = power_data.name
  AND product.category_id = 'cpu';

UPDATE public.catalog_products AS product
SET attributes = COALESCE(product.attributes, '{}'::jsonb)
  || jsonb_build_object('board_power_w', power_data.board_power_w)
FROM (VALUES
  ('NVIDIA GeForce RTX 5090', 575),
  ('NVIDIA GeForce RTX 5080', 360),
  ('NVIDIA GeForce RTX 5070 Ti', 300),
  ('NVIDIA GeForce RTX 5070', 250),
  ('NVIDIA GeForce RTX 5060 Ti', 180),
  ('NVIDIA GeForce RTX 5060', 145),
  ('NVIDIA GeForce RTX 5050', 130),
  ('GIGABYTE GeForce RTX 5070 GAMING OC 12G', 250),
  ('ASUS TUF Gaming GeForce RTX 5070 OC 12GB', 250),
  ('MSI GeForce RTX 5070 12G VENTUS 3X OC', 250),
  ('GIGABYTE GeForce RTX 5070 Ti GAMING OC 16G', 300),
  ('ASUS Prime GeForce RTX 5070 Ti OC 16GB', 300),
  ('MSI GeForce RTX 5060 Ti 16G VENTUS 2X OC PLUS', 180),
  ('AMD Radeon RX 9070 XT', 304),
  ('AMD Radeon RX 9070', 220),
  ('AMD Radeon RX 9070 GRE', 220),
  ('AMD Radeon RX 9060 XT', 160),
  ('AMD Radeon RX 7900 XTX', 355),
  ('AMD Radeon RX 7900 XT', 315),
  ('AMD Radeon RX 7800 XT', 263),
  ('AMD Radeon RX 7700 XT', 245),
  ('GIGABYTE Radeon RX 9070 XT GAMING OC 16G', 304),
  ('ASUS TUF Gaming Radeon RX 9070 XT OC 16GB', 304),
  ('ASUS Prime Radeon RX 9070 XT OC 16GB', 304)
) AS power_data(name, board_power_w)
WHERE product.name = power_data.name
  AND product.category_id = 'gpu';
