const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);


app.use((req, res) => {
  res.status(404).send("Page Not Found");
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});