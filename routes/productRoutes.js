const express = require('express');
const { route } = require('./userRoutes');

const router = express.Router();

const {
  getAllProducts,
  getProductdById,
  addProduct

} = require("../controllers/productController");


router.get('/',getAllProducts);

router.post('/',addProduct);


router.get('/:id',getProductdById);

module.exports = router;