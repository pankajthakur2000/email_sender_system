const emailService = require('../services/emailService');

exports.sendEmail = async (req, res, next) => {
  try {
    const { to, cc, bcc, subject, body } = req.body;

    const attachments = (req.files || []).map((file) => ({
      filename: file.originalname,
      path: file.path,
      contentType: file.mimetype,
    }));
    console.log('attachments:', attachments);

    await emailService.sendEmail({
      to,
      cc,
      bcc,
      subject,
      body,
      attachments,
    });

    res.status(200).json({
      success: true,
      message: 'Email sent successfully',
    });
  } catch (error) {
    next(error);
  }
};

