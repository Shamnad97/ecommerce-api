const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Product = sequelize.define('Product',{
    product_name : {
        type: DataTypes.STRING,
        allowNull: false,
    },
    product_price : {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
    },
    product_code:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    oncreate:{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    onupdate:{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
});

module.exports = Product;