import { Router } from "express";
import Order from "../models/Order.js";

const router = Router();

/* GET /api/orders — owner dashboard */
router.get("/", async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/orders — place an order from the React checkout */
router.post("/", async (req, res) => {
  try {
    const { orderNo, customer, items, subtotal, paymentMethod, note } = req.body;
    if (!orderNo || !customer?.name || !customer?.phone || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Missing required order fields" });
    }
    const order = await Order.create({ orderNo, customer, items, subtotal, paymentMethod, note });
    console.log(`🛒 New order ${order.orderNo} — ${customer.name} (${items.length} items, ₹${subtotal})`);
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* PATCH /api/orders/:orderNo/status — owner updates order status */
router.patch("/:orderNo/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["New", "Confirmed", "Delivered"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const order = await Order.findOneAndUpdate({ orderNo: req.params.orderNo }, { status }, { new: true }).lean();
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
