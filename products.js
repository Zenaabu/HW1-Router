// Zena Abu Mifleh - 326226297
// Marsel Khoury - 212232987

const express = require("express");
const router = express.Router();
const data = require("../data");
const {
  checkAddedProduct,
  checkID,
  checkIfProductExist,
  checkIdParam,
  updateProductCheck,
} = require("../validation/validation"); // import the validation middlewares
const path = require("path");

// GET /api/products
router.get("/", (req, res) => {
  res.status(200).json(data.products);
});

// GET /api/products/:id
router.get("/:id", checkIfProductExist, (req, res) => {
  const { id } = req.params;
  const product = data.products.find((el) => el.id === Number(id));
  res.status(200).json(product);
});

// POST /api/products
//add product (body data)
router.post("/", checkID, checkAddedProduct, (req, res) => {
  const productData = req.body;
  data.products.push(productData);
  res.json({ message: `Product added`, products: data.products });
});

// PUT /api/products/:id
// update product
router.put("/:id", checkIdParam, updateProductCheck, (req, res) => {
  const { id } = req.params;
  const { name, price, stock } = req.body;
  let product = data.products.find((el) => el.id === Number(id));
  if (!product) {
    return res.status(404).send("Product NOT found!!");
  }
  product.name = name;
  product.price = price;
  product.stock = stock;
  res.status(200).json(product);
});

module.exports = router;
