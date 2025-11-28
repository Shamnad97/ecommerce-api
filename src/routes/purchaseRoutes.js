const express = require('express');
const router = express.Router();
const purchaseController = require('../controllers/purchaseController');


router.post('/purchases', purchaseController.createPurchase);
router.post('/purchases', purchaseController.getPurchases);

module.exports = router;
