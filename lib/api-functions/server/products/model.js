// ! JSON Schema for inputting into DB
// {
//   "title": "MLD Duomid",
//   "description": "Pyramid Tarp",
//   "price": 400,
//   "quantity": 1,
//   "favourites": 0,
//   "image": "/product-images/MLD_Duomid.webp"  // file lives in /public/product-images
// }

import mongoose from "mongoose";
import db from "@/lib/api-functions/server/db";
const { Schema } = mongoose;

export const productSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  favourites: {
    type: Number,
    default: 0,
  },
  image: {
    type: String,
    // Served from public/ — ships with the Vercel deploy, no third-party host
    default: "/product-images/placeholder.jpg",
  },
});

const Product = mongoose?.models?.Product || mongoose.model("Product", productSchema);
export default Product;