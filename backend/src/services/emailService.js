const transporter = require('../config/mailConfig');

exports.sendEmail = async ({ to, cc, bcc, subject, body, attachments }) => {
  console.log('attachments in service:', attachments);

  const mailOptions = {
    from: "thakurpankaj9540@gmail.com",
    to,
    cc,
    bcc,
    subject,
    html: body,
    text: body,
    attachments,
  };

  try {
    return await transporter.sendMail(mailOptions);
  } catch (err) {
    const error = new Error('Failed to send email');
    error.status = 502;
    error.cause = err;
    throw error;
  }
};

