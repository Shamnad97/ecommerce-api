const Product = require('../models/Product').default.default;

exports.createProduct = async (req, res) => {
    try{
        const product = await Product.create(req.body);
        res.status(201).json(product);
    }
    catch(err){
        res.status(400).json({ error: err.message});
    }
}

exports.getProducts = async (req, res) => {
    try{
        const products = await Product.findAll();
        res.status(200).json(products);
    }
    catch(err){
        res.status(400).json({ error: err.message});
    }
}