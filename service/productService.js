function getAllProductsService() {
    return "Fetching all products";
}

function getProductByIdService(id) {    
    return "Fetching product with ID: " + id;
}

function addProductService() {
    return "Adding a new product";
}   


module.exports = {
    getAllProductsService,
    getProductByIdService,
    addProductService
};