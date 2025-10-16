const express = require('express');
const router = express.Router();

// Import controller
const buyersController = require('../Controllers/buyers.controller');

// Create new buyer
router.post('/', buyersController.create);

// Get all buyers
router.get('/', buyersController.findAll);

// Get single buyer by ID
router.get('/:id', buyersController.findOne);

// Update buyer by ID
router.put('/:id', buyersController.update);

// Delete buyer by ID
router.delete('/:id', buyersController.remove);

module.exports = router;
