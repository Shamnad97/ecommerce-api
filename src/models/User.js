const { DataTypes } = require('sequelize');
const  sequelize = require('../db')

const User = sequelize.define('User', {
    user_name : {
        type : DataTypes.STRING,
        allowNull : false,
    },
    user_email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    oncreate:{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    onupdate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    }
});

module.exports = User;