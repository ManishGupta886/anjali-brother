import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";

import { connectDB, dbState } from "./config/db.js";
import productsRoutes from "./routes/products.routes.js";
import ordersRoutes from "./routes/orders.routes.js";
import reviewsRoutes from "./routes/reviews.routes.js";
import messagesRoutes from "./routes/messages.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/anaji_padmaji_brothers";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

const app = express();
app.use(
  cors({
    origin: CLIENT_ORIGIN === "*" ? true : [CLIENT_ORIGIN, "http://localhost:4173", `http://localhost:${PORT}`],
    credentials: true,
  }),
);
app.use(express.json({ limit: "2mb" }));

/* Static product imagery */
const uploadsDir = path.resolve(__dirname, "../uploads");
if (fs.existsSync(uploadsDir)) app.use("/uploads", express.static(uploadsDir, { maxAge: "30d" }));

/* API routes */
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "anaji-padmaji-brothers-api",
    db: dbState(),
    time: new Date().toISOString(),
  });
});
app.use("/api/products", productsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/reviews", reviewsRoutes);
app.use("/api/messages", messagesRoutes);

app.get("/api", (_req, res) => {
  res.json({
    success: true,
    name: "Anaji Padmaji & Brothers API",
    endpoints: [
      "GET /api/health",
      "GET /api/products?category=raw&q=lathi",
      "GET /api/products/:id",
      "POST /api/orders",
      "GET /api/orders",
      "PATCH /api/orders/:orderNo/status",
      "GET /api/reviews",
      "POST /api/reviews",
      "GET /api/messages",
      "POST /api/messages",
    ],
  });
});

/* Serve the built React app (npm run build → ../../dist) when present */
const distDir = path.resolve(__dirname, "../../dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: "7d" }));
  app.get(/^(?!\/api|\/uploads).*/, (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
  console.log(`📦 Serving built React app from ${distDir}`);
} else {
  app.get("/", (_req, res) => {
    res
      .status(200)
      .send(
        "<h1>Anaji Padmaji &amp; Brothers API is running</h1><p>Build the React frontend with <code>npm run build</code> (project root), then restart this server to serve it.</p>",
      );
  });
}

/* Error handler */
app.use((err, _req, res, _next) => {
  console.error("Server error:", err);
  res.status(500).json({ success: false, message: err.message || "Internal server error" });
});

/* Start HTTP server immediately so /api/health works even before Mongo connects */
app.listen(PORT, () => {
  console.log(`🚀 API server running on http://localhost:${PORT}`);
  connectDB(MONGO_URI).catch((err) => {
    console.warn("⚠️  MongoDB not connected — start mongod or set MONGODB_URI in server/.env");
    console.warn("   Details:", err.message);
  });
});
