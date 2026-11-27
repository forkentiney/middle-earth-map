const db = require('./database');

async function getAllLocations() {
	const { rows } = await db.query('SELECT * FROM locations');
	return rows;
};

module.exports = { getAllLocations };
