CREATE DATABASE IF NOT EXISTS bys_shoes;
USE bys_shoes;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  badge VARCHAR(40) NOT NULL,
  accent VARCHAR(255) NOT NULL,
  audience VARCHAR(40) NOT NULL DEFAULT 'men',
  nav_key VARCHAR(60) NOT NULL DEFAULT 'new-featured',
  image TEXT NULL,
  image_alt VARCHAR(255) NULL,
  featured TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(40) NOT NULL DEFAULT 'COD',
  upi_id VARCHAR(120) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

INSERT INTO products (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
SELECT 'Flux Runner Elite', 'Running', 'Featherweight distance shoe with sculpted heel support and rebound foam.', 5890, 'New', 'linear-gradient(135deg, #ff6b2c 0%, #ffb36b 100%)', 'men', 'new-featured', 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto%2Cu_9ddf04c7-2a9a-4d76-add1-d15af8f0263d%2Cc_scale%2Cfl_relative%2Cw_1.0%2Ch_1.0%2Cfl_layer_apply/6785ad85-33be-4269-bac1-fa769af96cb4/W%2BAIR%2BZOOM%2BPEGASUS%2B41.png', 'Black Nike running shoe with a white swoosh and white midsole.', 1
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Flux Runner Elite');

INSERT INTO products (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
SELECT 'Arc Court Elevate', 'Basketball', 'High-traction outsole and locked-in midfoot wrap for explosive cuts.', 6290, 'Hot', 'linear-gradient(135deg, #111111 0%, #595959 100%)', 'men', 'men', 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/c45625a8-d550-48b7-bab4-1de1a54ecb88/W%2BNIKE%2BVOMERO%2B18.png', 'Black Nike road running shoe with a white swoosh and cream midsole.', 1
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Arc Court Elevate');

INSERT INTO products (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
SELECT 'Form Studio X', 'Training', 'Wide platform trainer with zoned stability and quick-react forefoot flex.', 5190, 'Best Seller', 'linear-gradient(135deg, #0f766e 0%, #69d4c7 100%)', 'women', 'women', 'https://static.nike.com/a/images/t_PDP_144_v1/f_auto%2Cq_auto%3Aeco/ade0910d-74a2-4a74-8c4f-785ec0fa129e/W%2BNIKE%2BJOURNEY%2BRUN.png', 'White Nike running shoe with peach and silver accents.', 1
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Form Studio X');

INSERT INTO products (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
SELECT 'Metro Glide 02', 'Lifestyle', 'Soft streetwear cushioning and layered materials for all-day wear.', 5490, 'Limited', 'linear-gradient(135deg, #6d28d9 0%, #d8b4fe 100%)', 'kids', 'kids', 'https://static.nike.com/a/images/t_default/b7a3bd94-156c-4132-bc5f-0b62d323f714/W%2BAIR%2BZOOM%2BPEGASUS%2B41.png', 'White Nike running shoe on a light background.', 1
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Metro Glide 02');

INSERT INTO products (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
SELECT 'Echo Street P-6000', 'Lifestyle', 'Retro runner lines with layered comfort for women''s everyday rotation.', 6790, 'Trending', 'linear-gradient(135deg, #bfc8d6 0%, #f5f5f5 100%)', 'women', 'new-featured', 'https://static.nike.com/a/images/t_default/7a3d7ab7-6252-44a3-a176-db7c1eddd54f/W+NIKE+P-6000.png', 'Silver and white Nike lifestyle shoe with layered retro upper.', 1
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Echo Street P-6000');

INSERT INTO products (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
SELECT 'Jordan Spizike Low', 'Basketball', 'Icon-led Jordan design with street-ready comfort and bold heritage details.', 8990, 'Jordan', 'linear-gradient(135deg, #2b2b2b 0%, #c1121f 100%)', 'men', 'jordan', 'https://static.nike.com/a/images/t_default/35a12e63-6ecb-4621-83d6-f8b33dcb1626/JORDAN+SPIZIKE+LOW.png', 'Black and red Jordan shoe on a clean product background.', 1
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Jordan Spizike Low');
