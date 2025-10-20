// Authentication Routes which includes login and register routes 

const express = require('express');
const router = express.Router();
const {
    loginUser,
    createUser,
    currentUser
} = require('../controllers/authControllers')

const validateToken = require('../middlewares/validateHandler');


router.post('/login', loginUser);
router.post('/register', createUser);
router.get('/current', validateToken, currentUser);

module.exports = router;