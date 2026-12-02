const express = require("express");
const productController = require("../controllers/product.controller");

const router = express.Router();

// GET /products - list all products
router.get("/", productController.getAllProducts);

// GET /products/:id - get a single product
router.get("/:id", productController.getProductById);

// POST /products - create a new product
router.post("/", productController.createProduct);

// PUT /products/:id - update an existing product
router.put("/:id", productController.updateProduct);

module.exports = router;
