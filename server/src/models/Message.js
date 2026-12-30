import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    subject: { type: String, default: "General Enquiry" },
    message: String,
    status: { type: String, enum: ["New", "Read", "Replied"], default: "New" },
  },
  { timestamps: true },
);

export default mongoose.model("Message", messageSchema);
