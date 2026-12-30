import { Router } from "express";
import Message from "../models/Message.js";

const router = Router();

/* GET /api/messages — owner inbox */
router.get("/", async (_req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: messages.length, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/messages — contact / enquiry form */
router.post("/", async (req, res) => {
  try {
    const { name, phone, subject, message } = req.body;
    if (!name || !phone) return res.status(400).json({ success: false, message: "name and phone are required" });
    const doc = await Message.create({ name, phone, subject, message });
    console.log(`📩 New enquiry from ${name} (${phone}) — ${subject ?? "General"}`);
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
