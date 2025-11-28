const {DataTypes} = require('sequelize');
const sequelize = require('../db');
const Product = require('./Product').default.default;

const Purchase = sequelize.define('Purchase', {
    purchase_amount :{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    oncreate:{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    onupdate:{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
});

Purchase.belongsTo(Product);

module.exports = Purchase