const dishService = require('../services/dishService');

const getAllDishes = (req, res) => {
    const title = req.query.title;
    const dishes = dishService.findAll(title);
    res.json(dishes);
};

const getDishById = (req, res) => {
    const id = parseInt(req.params.id);
    const dish = dishService.findOne(id);
    if (!dish) return res.status(404).json({ error: 'Услуга не найдена' });
    res.json(dish);
};

const deleteDish = (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = dishService.removeOne(id);
    if (!deleted) return res.status(404).json({ error: 'Блюдо не найдено' });
    res.json(deleted);
};

const updateDish = (req, res) => {
    const id = parseInt(req.params.id);
    const updated = dishService.updateOne(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Блюдо не найдено' });
    res.json(updated);
};

module.exports = { getAllDishes, getDishById, deleteDish, updateDish };