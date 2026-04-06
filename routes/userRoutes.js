const express = require('express');
const router2 = express.Router();
const controller2 = require('../controllers/userController');

router2.get('/', controller2.getUsers);

module.exports = router2;