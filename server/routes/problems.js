const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// GET all problems
router.get('/', async (req, res) => {
  try {
    const problems = await Problem.find().sort({ topic: 1 });
    res.json(problems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// PUT update progress
router.put('/progress', auth, async (req, res) => {
  try {
    const { problemId, isCompleted } = req.body;
    const user = await User.findById(req.user.id);

    if (isCompleted) {
      // Add if not already present
      if (!user.completedProblems.includes(problemId)) {
        user.completedProblems.push(problemId);
      }
    } else {
      // Remove if present
      user.completedProblems = user.completedProblems.filter(id => id.toString() !== problemId);
    }

    await user.save();
    res.json(user.completedProblems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
