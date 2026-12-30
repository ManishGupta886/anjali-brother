import "dotenv/config";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";
import Review from "./models/Review.js";
import { seedProducts, seedReviews } from "./data/seedData.js";

const URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/anaji_padmaji_brothers";

async function seed() {
  try {
    await connectDB(URI);
    await Product.deleteMany({});
    await Review.deleteMany({});
    const products = await Product.insertMany(seedProducts);
    const reviews = await Review.insertMany(seedReviews.map((r) => ({ ...r, dateLabel: "Seed review" })));
    console.log(`🌱 Seeded ${products.length} products (incl. Exercise Lathi 4/5/6 ft & Webbing Rolls 1.5×50 / 2×50 ft)`);
    console.log(`⭐ Seeded ${reviews.length} reviews`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed — is MongoDB running?", err.message);
    process.exit(1);
  }
}

seed();
