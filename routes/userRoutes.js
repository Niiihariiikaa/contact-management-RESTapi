const express = require('express');
const { registerUser } = require('../controllers/userController');
const { loginUser } = require('../controllers/userController');
const { getCurrentUser } = require('../controllers/userController');
const router =express.Router();
const validateToken  = require('../middleware/ValidateTokenHandler');

router.post('/register', registerUser);

router.post('/login', loginUser);   
router.get('/current',validateToken, getCurrentUser); 

module.exports=router;