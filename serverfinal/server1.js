import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/userRoutes.js";

import productRoutes from "./routes/Products.js";
import productUpload from "./routes/productUpload.js";

dotenv.config();

// Validate environment variable
if (!process.env.MONGO_URI) {
  console.error("MONGO_URI missing in .env file");
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

// --- MongoDB Connect (Node 22 + Mongoose 8 compatible) ---
mongoose.connect(process.env.MONGO_URI, {
  tls: true,
  tlsAllowInvalidCertificates: true
})
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("DB Error:", err));

mongoose.connection.on("error", err => {
  console.error("MongoDB runtime error:", err);
});

// --- Routes ---
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/admin", productUpload);

// --- Server ---
app.listen(4001, "0.0.0.0", () => {
  console.log("Server running on port 4001");
});
