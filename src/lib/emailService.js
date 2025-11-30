const nodemailer = require("nodemailer");

const sendActivationEmail = (email, activationToken) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: process.env.ETHEREAL_EMAIL_USER,
      pass: process.env.ETHEREAL_EMAIL_PASSWORD,
    },
  });

  const activationUrl = `${process.env.BASE_URL}/api/auth/activation?token=${activationToken}`;

  const mailOptions = {
    from: process.env.ETHEREAL_EMAIL_USER,
    to: email,
    subject: "Active Your Account",
    text: `Please Click the following link to active your account: ${activationUrl}`,
    html: `<b>Please Click the following link to active your account:</b> <a>${activationUrl}</a>`,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = sendActivationEmail;
