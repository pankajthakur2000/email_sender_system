const { body } = require('express-validator');

// "to" can be multiple (comma-separated) and is required
const toListValidator = body('to')
  .notEmpty()
  .withMessage('Recipient email (To) is required')
  .custom((value) => {
    const emails = String(value)
      .split(',')
      .map((e) => e.trim())
      .filter(Boolean);

    const invalid = emails.filter(
      (email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );

    if (invalid.length > 0) {
      throw new Error(`Invalid to email(s): ${invalid.join(', ')}`);
    }

    return true;
  });

exports.sendEmailValidation = [
  toListValidator,

  // cc and bcc are optional single emails
  body('cc')
    .optional({ nullable: true, checkFalsy: true })
    .isEmail()
    .withMessage('Invalid cc email'),

  body('bcc')
    .optional({ nullable: true, checkFalsy: true })
    .isEmail()
    .withMessage('Invalid bcc email'),

  body('subject')
    .notEmpty()
    .withMessage('Subject is required'),

  body('body')
    .notEmpty()
    .withMessage('Email body cannot be empty'),
];

