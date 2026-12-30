import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: String,
    name: { type: String, required: true },
    variant: String,
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    orderNo: { type: String, required: true, unique: true, index: true },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
    },
    items: [orderItemSchema],
    subtotal: { type: Number, required: true },
    paymentMethod: String,
    note: String,
    status: { type: String, enum: ["New", "Confirmed", "Delivered"], default: "New", index: true },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
