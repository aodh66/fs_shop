/**
 * Point product.image fields at files under /public/product-images.
 * Usage (from repo root): node scripts/set-local-product-images.mjs
 * Reads DB_URL from .env.local — never commit that file.
 * Do not use /products/... paths — pages/products/[slug] owns that route.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(root, ".env.local");

function loadEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line || line.trim().startsWith("#") || !line.includes("=")) continue;
    const i = line.indexOf("=");
    const k = line.slice(0, i).trim();
    const v = line.slice(i + 1).trim().replace(/^['"]|['"]$/g, "");
    out[k] = v;
  }
  return out;
}

const IMAGE_BY_ID = {
  "657c7086967ca2a77ec96243": "/product-images/MLD_Duomid.webp",
  "657c732c967ca2a77ec96245": "/product-images/candle.webp",
  "657c73a6967ca2a77ec96247": "/product-images/gnome.png",
};

const { DB_URL } = loadEnv(envPath);
if (!DB_URL) {
  console.error("DB_URL missing in .env.local");
  process.exit(1);
}

await mongoose.connect(DB_URL, { serverSelectionTimeoutMS: 10000 });
const col = mongoose.connection.collection("products");

for (const [id, image] of Object.entries(IMAGE_BY_ID)) {
  const res = await col.updateOne(
    { _id: new mongoose.Types.ObjectId(id) },
    { $set: { image } }
  );
  console.log(id, { matched: res.matchedCount, modified: res.modifiedCount, image });
}

const docs = await col.find({}, { projection: { title: 1, image: 1 } }).toArray();
console.log("products:", docs);
await mongoose.disconnect();
