const express = require('express');
const { getCategories } = require('../controllers/categoryController');

const categoryRouter = express.Router();

categoryRouter.get('/category', getCategories)

module.exports= {categoryRouter}