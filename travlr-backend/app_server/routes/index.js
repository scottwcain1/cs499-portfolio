const express = require('express');
const router = express.Router();

const travelCtrl = require('../controllers/travel');

// HOME PAGE (TRIPS LIST)
router.get('/', travelCtrl.homelist);

// TRIP DETAILS PAGE
router.get('/travel/:tripCode', travelCtrl.tripDetail);

module.exports = router;