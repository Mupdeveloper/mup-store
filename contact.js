const express = require('express');
const router = express.Router();

// POST /api/contact — save contact form submissions
router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  const errors = [];
  if (!name || name.trim().length < 2)  errors.push('name must be at least 2 characters');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('valid email is required');
  if (!message || message.trim().length < 10) errors.push('message must be at least 10 characters');

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  // In production: send email via SendGrid / Nodemailer / etc.
  console.log(`📬 Contact form: ${name} <${email}> — "${message.substring(0, 60)}..."`);

  res.json({
    success: true,
    message: 'Thanks! We\'ll be in touch within 24 hours.'
  });
});

module.exports = router;
