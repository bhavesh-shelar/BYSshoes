import { query } from "./db.js";
import { mockProducts } from "../data/mockProducts.js";

export async function ensureDatabaseSchema() {
  await query(`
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
    )
  `);

  await query("ALTER TABLE products ADD COLUMN IF NOT EXISTS audience VARCHAR(40) NOT NULL DEFAULT 'men'");
  await query("ALTER TABLE products ADD COLUMN IF NOT EXISTS nav_key VARCHAR(60) NOT NULL DEFAULT 'new-featured'");
  await query("ALTER TABLE products ADD COLUMN IF NOT EXISTS image TEXT NULL");
  await query("ALTER TABLE products ADD COLUMN IF NOT EXISTS image_alt VARCHAR(255) NULL");
  await query("ALTER TABLE products ADD COLUMN IF NOT EXISTS featured TINYINT(1) DEFAULT 1");

  await query(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL,
      total DECIMAL(10, 2) NOT NULL,
      payment_method VARCHAR(40) NOT NULL DEFAULT 'COD',
      upi_id VARCHAR(120) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await query("ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method VARCHAR(40) NOT NULL DEFAULT 'COD'");
  await query("ALTER TABLE orders ADD COLUMN IF NOT EXISTS upi_id VARCHAR(120) NULL");

  await query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      product_id INT NOT NULL,
      quantity INT NOT NULL DEFAULT 1,
      price DECIMAL(10, 2) NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    )
  `);

  for (const product of mockProducts) {
    await query(
      `
        INSERT INTO products
          (name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured)
        SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = ?)
      `,
      [
        product.name,
        product.category,
        product.description,
        product.price,
        product.badge,
        product.accent,
        product.audience,
        product.nav_key,
        product.image,
        product.image_alt,
        product.featured ?? 1,
        product.name
      ]
    );

    await query(
      `
        UPDATE products
        SET
          category = ?,
          description = ?,
          price = ?,
          badge = ?,
          accent = ?,
          audience = ?,
          nav_key = ?,
          image = ?,
          image_alt = ?,
          featured = ?
        WHERE name = ?
      `,
      [
        product.category,
        product.description,
        product.price,
        product.badge,
        product.accent,
        product.audience,
        product.nav_key,
        product.image,
        product.image_alt,
        product.featured ?? 1,
        product.name
      ]
    );
  }
}
