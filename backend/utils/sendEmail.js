import nodemailer from 'nodemailer';

const sendEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Use App Password, not regular password
    },
  });

  await transporter.sendMail({
    from: `"JustChat Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Verification Code",
    html: `<b>Your OTP is ${otp}</b>. It will expire in 5 minutes.`,
  });
};

export default sendEmail;