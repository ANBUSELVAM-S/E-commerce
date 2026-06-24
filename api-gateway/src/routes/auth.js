const express = require('express');
const jwt = require('jsonwebtoken');
const config = require('../config');

const router = express.Router();

/**
 * @route   POST /api/auth/login
 * @desc    Mock login endpoint to generate a JWT token for testing
 * @access  Public
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username and password are required' 
    });
  }

  // Mock authentication logic: Accept any credentials for testing purposes.
  // If the username is 'admin', assign ADMIN role, otherwise USER role.
  const role = username.toLowerCase() === 'admin' ? 'ADMIN' : 'USER';
  
  // Create a mock user payload
  const payload = {
    userId: `usr_${Math.random().toString(36).substring(2, 10)}`,
    role,
    email: `${username}@example.com`
  };

  // Sign the JWT
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: '1d' });

  res.status(200).json({
    success: true,
    message: 'Mock login successful! Use this token as a Bearer token in your Authorization header.',
    data: {
      token,
      user: payload
    }
  });
});

module.exports = router;
