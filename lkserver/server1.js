import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/userRoutes.js";

// prefer single import — ensure correct path in routes folder
import productRoutes from "./routes/productRoutes.js";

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
// Build mongoose options from environment for safer defaults
const mongooseOptions = {
  // enable TLS when explicitly requested (e.g. when connecting to Atlas)
  tls: process.env.MONGO_TLS === "true",
  // allow invalid certs only in development for convenience
  tlsAllowInvalidCertificates: process.env.NODE_ENV === "development",
};

mongoose.connect(process.env.MONGO_URI, mongooseOptions)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("DB Error:", err));

mongoose.connection.on("error", err => {
  console.error("MongoDB runtime error:", err);
});

// --- Routes ---
app.use("/auth", authRoutes);
app.use("/products", productRoutes);


// --- Server ---
const PORT = process.env.PORT || 3006;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
