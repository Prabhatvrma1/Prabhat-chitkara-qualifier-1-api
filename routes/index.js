const express = require('express');
const router = express.Router();
const { OFFICIAL_EMAIL } = require('../config');
const mathController = require('../controllers/mathController');
const aiController = require('../controllers/aiController');
const healthController = require('../controllers/healthController');

router.get('/health', healthController.health);

router.post('/bfhl', async (req, res) => {
	try {
		const body = req.body || {};
		const validKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
		const presentKeys = validKeys.filter(key => body[key] !== undefined);

		if (presentKeys.length !== 1) {
			return res.status(400).json({
				is_success: false,
				official_email: OFFICIAL_EMAIL,
				message: 'Invalid request. Request must contain exactly one of: fibonacci, prime, lcm, hcf, AI'
			});
		}

		const key = presentKeys[0];
		let data = null;

		if (key === 'fibonacci') {
			data = mathController.handleFibonacci(body.fibonacci);
		} else if (key === 'prime') {
			data = mathController.handlePrime(body.prime);
		} else if (key === 'lcm') {
			data = mathController.handleLCM(body.lcm);
		} else if (key === 'hcf') {
			data = mathController.handleHCF(body.hcf);
		} else if (key === 'AI') {
			data = await aiController.getAIResponse(body.AI);
		}

		return res.status(200).json({
			is_success: true,
			official_email: OFFICIAL_EMAIL,
			data
		});
	} catch (error) {
		console.error('Route Error:', error.message || error);
		return res.status(error.statusCode || 500).json({
			is_success: false,
			official_email: OFFICIAL_EMAIL,
			message: error.message || 'Internal Server Error'
		});
	}
});

module.exports = router;
