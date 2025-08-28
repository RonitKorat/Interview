import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    product_code: { type: String, require: true },
    qty: { type: Number, default: 0 },
    volume: { type: Number, default: 0 },
    location_code: { type: String },
  },
  { timestamps: true }
);

const product = mongoose.model("Product", productSchema);

export default product;
