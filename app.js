const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const itemRoutes = require('./routes/itemRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/items', itemRoutes);
app.use('/usuarios', userRoutes);

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});

app.use(express.static('public'));