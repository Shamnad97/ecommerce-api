const express = require('express');
const sequelize = require('./db');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const purchaseRoutes = require('./routes/purchaseRoutes');

const app = express();

app.use(express.json());
app.use(userRoutes);
app.use(productRoutes);
app.use(purchaseRoutes);

sequelize.sync({ force: false}).then(() => {
    console.log('Database connected succesfully!');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
