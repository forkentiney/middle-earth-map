const { Router } = require('express');
const { getCoordinates } = require('../controllers/getCoordinates');

const indexRouter = Router();

indexRouter.get('/', getCoordinates);

module.exports = indexRouter;
