const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ecommerce', 'root', 'password',{
    host:'localhost',
    dialect:'mysql'
})

sequelize.authenticate()
    .then(() => console.log('Database connected Successfully!'))
    .catch(() => console.log('Unable to connect to database:', err));

module.exports = sequelize;