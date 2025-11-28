const Purchase = require('../models/Purchase');
const Product = require('../models/Product').default.default;

exports.createPurchase = async (req, res) => {
    try{
        const purchase = await Purchase.create(req.body);
        res.status(201).json(purchase);
    }
    catch(err){
        res.status(400).json({ error: err.message});
    }
}

exports.getPurchases = async (req, res) => {
    try{
        const purchases = await Purchase.findAll({ include: Product});
        res.status(200).json(purchases);
    }
    catch(err){
        res.status(400).json({ error: err.message});
    }
}