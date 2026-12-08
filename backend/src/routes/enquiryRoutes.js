const express = require('express');
const { body, validationResult } = require('express-validator');

const Enquiry = require('../models/Enquiry');
const rateLimiter = require('../middleware/rateLimiter');
const sendEnquiryEmail = require('../services/emailService');

const router = express.Router();

const clean = (v) => v.replace(/[<>]/g, '').trim();

router.post(
  '/',
  rateLimiter,
  [
    body('name').isString().trim().notEmpty().withMessage('Name is required.').isLength({ max: 120 }),
    body('email').isEmail().withMessage('Valid email is required.').normalizeEmail(),
    body('phone').isString().trim().notEmpty().withMessage('Phone is required.').isLength({ max: 30 }),
    body('message').isString().trim().notEmpty().withMessage('Message is required.').isLength({ max: 4000 }),
    body('companyName').optional({ values: 'falsy' }).isString().trim().isLength({ max: 160 }),
    body('projectType').optional({ values: 'falsy' }).isString().trim().isLength({ max: 120 }),
    body('projectLocation').optional({ values: 'falsy' }).isString().trim().isLength({ max: 160 }),
  ],
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ ok: false, errors: errors.array().map((e) => e.msg) });
    }

    try {
      const enquiry = await Enquiry.create({
        name: clean(req.body.name),
        companyName: clean(req.body.companyName || ''),
        email: req.body.email,
        phone: clean(req.body.phone),
        projectType: clean(req.body.projectType || ''),
        projectLocation: clean(req.body.projectLocation || ''),
        message: clean(req.body.message),
      });

      try {
        await sendEnquiryEmail(enquiry);
      } catch (emailErr) {
        console.error('Email notification failed:', emailErr.message);
      }

      res.status(201).json({ ok: true, id: enquiry._id });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
