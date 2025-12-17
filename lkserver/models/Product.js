import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true }, // "Skin", "Hair", etc.
    brand: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);

