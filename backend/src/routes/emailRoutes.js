const express = require('express');
const router = express.Router();
const multer = require('multer');

const emailController = require('../controllers/emailController');
const validate = require('../middleware/validationMiddleware');
const { sendEmailValidation } = require('../validators/emailValidator');

const storage = multer.diskStorage({
  destination: 'uploads',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg'];

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Invalid file type'));
    }
    cb(null, true);
  },
});

router.post(
  '/send',
  upload.array('attachments'),
  sendEmailValidation,
  validate,
  emailController.sendEmail
);

module.exports = router;

