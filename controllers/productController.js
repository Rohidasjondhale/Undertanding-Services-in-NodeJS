const {
    getAllProductsService,
    getProductByIdService,
    addProductService           
} = require('../service/productService.js');


function getAllProducts(req, res) {
    res.send(getAllProductsService());
}

function getProductdById(req, res) {    
    const id = req.params.id;
    res.send(getProductByIdService(id));
}

function addProduct(req, res) {
    res.send(addProductService());
}


module.exports = {
    getAllProducts,
    getProductdById,
    addProduct
};