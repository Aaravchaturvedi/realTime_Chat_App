import nodemailer from "nodemailer";
import dns from "dns";

// FORCE Node.js to prioritize IPv4 over IPv6 globally
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder("ipv4first");
}

const sendEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, 
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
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
