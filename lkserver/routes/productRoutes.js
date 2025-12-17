import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// SEARCH PRODUCTS
router.get("/search/:query", async (req, res) => {
  const query = req.params.query;

  try {
    const results = await Product.find({
      name: { $regex: query, $options: "i" }
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET A PRODUCT BY ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
