const express = require("express");
const productController = require("../controllers/product.controller");

const router = express.Router();

// GET /products - list all products
router.get("/", productController.getAllProducts);

module.exports = router;
