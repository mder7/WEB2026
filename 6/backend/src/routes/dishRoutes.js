const express = require('express');
const router = express.Router();
const dishController = require('../controllers/dishController');

router.get('/', dishController.getAllDishes);
router.get('/:id', dishController.getDishById);
router.delete('/:id', dishController.deleteDish);
router.patch('/:id', dishController.updateDish);

module.exports = router;