import nodemailer from "nodemailer";

const sendEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    // Hardcoding Google's SMTP IPv4 address bypasses Render's IPv6 DNS bug entirely
    host: "74.125.195.108", 
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    // Adding tls options helps handle certificate matching for the hardcoded IP
    tls: {
      servername: "smtp.gmail.com",
      rejectUnauthorized: false
    }
  });

  await transporter.sendMail({
    from: `"JustChat Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Verification Code",
    html: `<b>Your OTP is ${otp}</b>. It will expire in 5 minutes.`,
  });
};

export default sendEmail;
