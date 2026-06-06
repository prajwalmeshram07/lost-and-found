import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  // Create a testing account for Ethereal Email
  let testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user, // generated ethereal user
      pass: testAccount.pass, // generated ethereal password
    },
  });

  const message = {
    from: '"Smart Lost & Found" <noreply@smartlf.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html, // html body if provided
  };

  const info = await transporter.sendMail(message);

  console.log("Message sent: %s", info.messageId);
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

export default sendEmail;
