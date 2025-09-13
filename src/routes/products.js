const express = require("express");
const Product = require("../models/Product");
const auth = require("../middlewares/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});

router.post("/", auth, async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

router.put("/:id", auth, async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  await product.update(req.body);
  res.json(product);
});

router.delete("/:id", auth, async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  await product.destroy();
  res.json({ success: true });
});

module.exports = router;
