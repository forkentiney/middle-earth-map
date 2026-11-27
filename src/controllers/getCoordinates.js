const db = require('../models/queries');

async function getCoordinates(req, res) {
	const locations = await db.getAllLocations();
	res.render('index');
};

module.exports = { getCoordinates };
