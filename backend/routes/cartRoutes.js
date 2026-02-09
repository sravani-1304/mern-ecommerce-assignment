const express = require("express");
const router = express.Router();
const { addToCart, getCart } = require("../controllers/cartController");
const validateCart = require("../middleware/validateCart");

router.get("/", getCart);
router.post("/", validateCart, addToCart);

module.exports = router;
