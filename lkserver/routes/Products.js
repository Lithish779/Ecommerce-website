import express from "express";
import multer from "multer";
import csv from "csv-parser";
import fs from "fs";
import Product from "../models/Product.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/bulk-upload", upload.single("file"), async (req, res) => {
  try {
    const items = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (row) => items.push(row))
      .on("end", async () => {
        await Product.insertMany(items);
        fs.unlinkSync(req.file.path);
        res.json({ message: "Uploaded", count: items.length });
      });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
