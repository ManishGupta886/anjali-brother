import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    area: String,
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true },
    source: { type: String, enum: ["Google", "Store"], default: "Store" },
    dateLabel: String,
    hue: { type: Number, default: 32 },
    approved: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model("Review", reviewSchema);
