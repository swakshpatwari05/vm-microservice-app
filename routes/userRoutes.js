// const express = require('express');
// const router = express.Router();
// const { saveUserData } = require('../controllers/userController');

// router.post('/', saveUserData);

// module.exports = router;

const express = require('express');
const router = express.Router();
const { createUser } = require('../controllers/userController');

// POST - Create User
router.post('/', createUser);

module.exports = router;
