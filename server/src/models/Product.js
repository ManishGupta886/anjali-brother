import mongoose from "mongoose";

const variantSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    detail: String,
    price: { type: Number, required: true },
    mrp: Number,
    sku: { type: String, required: true },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    hindiName: String,
    category: { type: String, enum: ["furniture", "accessories", "bags", "raw"], required: true, index: true },
    tagline: String,
    description: String,
    price: { type: Number, default: 0 },
    mrp: Number,
    rating: { type: Number, default: 5 },
    reviewCount: { type: Number, default: 0 },
    image: String,
    gallery: [String],
    badge: String,
    bestseller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    quoteOnly: { type: Boolean, default: false },
    unit: String,
    variants: [variantSchema],
    features: [String],
    leadTime: String,
  },
  { timestamps: true },
);

productSchema.index({ name: "text", tagline: "text", description: "text" });

export default mongoose.model("Product", productSchema);
