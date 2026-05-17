const express = require('express');
const path = require('path');
const dishRoutes = require('./routes/dishRoutes');
const dishService = require('./services/dishService');

const app = express();
const PORT = 3000;

app.use(express.json());

// Раздача статики (фронтенд)
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// Раздача 3D моделей
app.use('/models', express.static(path.join(__dirname, '../../frontend/models')));

// Роуты
dishService.init(path.join(__dirname, './data/dishes.json'));
app.use('/dishes', dishRoutes);

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});