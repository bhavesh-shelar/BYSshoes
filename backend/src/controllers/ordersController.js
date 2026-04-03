import { pool } from "../config/db.js";

function validateOrder(payload) {
  if (!payload.customerName || !payload.email) {
    return "customerName and email are required";
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    return "At least one order item is required";
  }

  return null;
}

export async function createOrder(req, res) {
  const validationError = validateOrder(req.body);

  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const items = req.body.items.map((item) => ({
    productId: Number(item.productId),
    quantity: Number(item.quantity || 1),
    price: Number(item.price)
  }));

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const paymentMethod = req.body.paymentMethod || "COD";
  const upiId = req.body.upiId || null;

  try {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const [orderResult] = await connection.query(
        "INSERT INTO orders (customer_name, email, total, payment_method, upi_id) VALUES (?, ?, ?, ?, ?)",
        [req.body.customerName, req.body.email, total, paymentMethod, upiId]
      );

      const orderId = orderResult.insertId;

      for (const item of items) {
        await connection.query(
          "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
          [orderId, item.productId, item.quantity, item.price]
        );
      }

      await connection.commit();

      return res.status(201).json({
        success: true,
        mode: "database",
        orderId,
        total
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    return res.status(201).json({
      success: true,
      mode: "demo",
      orderId: `DEMO-${Date.now()}`,
      total,
      note: "Database unavailable, order simulated for UI testing."
    });
  }
}
