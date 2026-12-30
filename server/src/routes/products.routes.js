import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

/* GET /api/products?category=raw&q=lathi */
router.get("/", async (req, res) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category && category !== "all") filter.category = category;
    if (q) filter.$text = { $search: String(q) };
    const products = await Product.find(filter).sort({ featured: -1, reviewCount: -1, createdAt: 1 }).lean();
    res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/products/:id  (catalog id or Mongo _id) */
router.get("/:id", async (req, res) => {
  try {
    const product =
      (await Product.findOne({ id: req.params.id }).lean()) ||
      (await Product.findById(req.params.id).lean());
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/products — add a product (owner tooling / seed) */
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* PATCH /api/products/:id — update price / stock flags */
router.patch("/:id", async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true }).lean();
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

export default router;
