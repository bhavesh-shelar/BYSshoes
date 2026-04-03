import { query } from "../config/db.js";
import { mockProducts } from "../data/mockProducts.js";

function normalizeProduct(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    description: product.description,
    price: Number(product.price),
    badge: product.badge,
    accent: product.accent,
    audience: product.audience,
    navKey: product.nav_key,
    image: product.image,
    imageAlt: product.image_alt
  };
}

export async function getProducts(req, res) {
  try {
    const products = await query(
      "SELECT id, name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured FROM products ORDER BY featured DESC, created_at DESC"
    );

    if (!products.length) {
      return res.json({ source: "mock", products: mockProducts });
    }

    return res.json({
      source: "database",
      products: products.map(normalizeProduct)
    });
  } catch (error) {
    return res.json({
      source: "mock",
      products: mockProducts,
      note: "Database unavailable, demo data returned."
    });
  }
}

export async function getFeaturedProducts(req, res) {
  try {
    const products = await query(
      "SELECT id, name, category, description, price, badge, accent, audience, nav_key, image, image_alt, featured FROM products WHERE featured = 1 ORDER BY created_at DESC LIMIT 8"
    );

    if (!products.length) {
      return res.json({ source: "mock", products: mockProducts });
    }

    return res.json({
      source: "database",
      products: products.map(normalizeProduct)
    });
  } catch (error) {
    return res.json({
      source: "mock",
      products: mockProducts,
      note: "Database unavailable, demo data returned."
    });
  }
}
