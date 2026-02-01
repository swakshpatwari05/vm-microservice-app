const express = require('express');
const router = express.Router();
const { getAgeGroupData, getDemographicData, createMusicComposer } = require('../controllers/musicComposerController');

// Route to create/insert music composer data (POST)
router.post('/', createMusicComposer);

// Route for View 1: Listeners per age group
router.get('/view1', getAgeGroupData);

// Route for View 2: Listeners per demographic (place)
router.get('/view2', getDemographicData);

module.exports = router;
