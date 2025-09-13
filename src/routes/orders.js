const express = require("express");
const Order = require("../models/Order");
const User = require("../models/User");
const auth = require("../middlewares/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const order = await Order.create({ items: req.body.items, UserId: 1 }); // Simula user
  res.json(order);
});

router.get("/", auth, async (req, res) => {
  const orders = await Order.findAll({ where: { UserId: 1 } }); // Simula user
  res.json(orders);
});

module.exports = router;
