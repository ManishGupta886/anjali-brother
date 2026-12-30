import { Router } from "express";
import Review from "../models/Review.js";

const router = Router();

/* GET /api/reviews */
router.get("/", async (_req, res) => {
  try {
    const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/reviews — customer review from the website form */
router.post("/", async (req, res) => {
  try {
    const { name, area, rating, text, source } = req.body;
    if (!name || !text || !rating) {
      return res.status(400).json({ success: false, message: "name, rating and text are required" });
    }
    const review = await Review.create({
      name,
      area,
      rating: Number(rating),
      text,
      source: source === "Google" ? "Google" : "Store",
      dateLabel: "Just now",
      hue: Math.floor(Math.random() * 360),
    });
    res.status(201).json({ success: true, data: review });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
