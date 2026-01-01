// Zena Abu Mifleh - 326226297
// Marsel Khoury - 212232987

const data = require("../data");

// for the url: GET /api/products
//a middleware that checks if the product exists
const checkIfProductExist = (req, res, next) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "You need to enter id!!" });
  }
  if (isNaN(Number(id))) {
    return res.status(400).json({ message: "id must only be numbers!!" });
  }
  const product = data.products.find((item) => item.id === Number(id));

  if (!product) {
    return res
      .status(404)
      .json({ message: `Product with ID: ${id} not found` });
  }

  next();
};

// for the url: POST /api/products
// a middleware that checks the id from the body
// if there is no id then it sends a message to enter an id
// if the id is not a number it sends a message to the user
const checkID = (req, res, next) => {
  const { id } = req.body;
  if (!id) {
    return res.status(400).json({ message: `You need to enter ID!!!` });
  }
  if (isNaN(Number(id))) {
    return res.status(400).json({ message: `ID must be only a number!!!` });
  }
  next();
};

// for the url: POST /api/products
// a middleware that checks if we add a product data
// if there is no product data it sends a message
// if there is no Name or Price it sends a message
// if the product already exist it sends a message
// if the price or the stock are not a numbers it sends a message
// if the price or the stock is not a positive numbers it send a message
const checkAddedProduct = (req, res, next) => {
  const productData = req.body;

  if (!productData) {
    return res.status(400).json({
      message: "You need to enter a product!",
    });
  }

  const { id, name, price, stock } = productData;

  if (!name || !price) {
    return res.status(400).json({
      message: "Product name and price are required!",
    });
  }

  const product = data.products.find((el) => el.id === Number(id));
  data.products.find((el) => el.id === Number(id));

  if (product) {
    return res.status(409).json({
      message: `Product with ID: ${id} already exists!`,
    });
  }

  if (stock && isNaN(Number(stock))) {
    return res.status(400).json({ message: "Stock should be a number!!" });
  }

  if (Number(stock) < 0) {
    return res
      .status(400)
      .json({ message: "Stock should be a POSITIVE only!!" });
  }

  if (isNaN(Number(price))) {
    return res.status(400).json({ message: "price should be a number!!" });
  }

  if (Number(price) <= 0) {
    return res
      .status(400)
      .json({ message: "Price should be a POSITIVE only!!" });
  }

  next();
};

// a middleware that checks if the id entered in params is a number and its not null
const checkIdParam = (req, res, next) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "You need to need to enter id!!" });
  }
  if (isNaN(Number(id))) {
    return res.status(400).json({ message: "id must be only a number!!" });
  }
  next();
};

// for the url: PUT /api/products/:id
// a middleware that checks:
// if there is data
// if the price is a number
// if the stock is a number
// if the price is a positive number (not zero)
// if the stock is a positive number
const updateProductCheck = (req, res, next) => {
  const productData = req.body;
  if (!productData) {
    return res.status(400).json({ message: "You need to enter data!!" });
  }

  const { name, price, stock } = productData;
  if (!name || !price || !stock) {
    return res
      .status(400)
      .json({ message: "You need to enter name, price and stock!!" });
  }

  if (isNaN(Number(price))) {
    return res
      .status(400)
      .json({ message: "price should be a number only!!!" });
  }

  if (Number(price) <= 0) {
    return res
      .status(400)
      .json({ message: "price should be a POSITIVE number!!!" });
  }

  if (isNaN(Number(stock))) {
    return res
      .status(400)
      .json({ message: "stock should be a number only!!!" });
  }

  if (Number(stock) < 0) {
    return res
      .status(400)
      .json({ message: "stock should be a POSITIVE number!!!" });
  }

  next();
};

module.exports = {
  checkAddedProduct,
  checkID,
  checkIfProductExist,
  checkIdParam,
  updateProductCheck,
};
