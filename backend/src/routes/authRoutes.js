

const express = require('express');
const { register } = require('../controllers/authController');

const router = express.Router();

    router.post('/registro', register);

    module.exports = router;
