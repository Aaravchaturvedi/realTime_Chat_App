import { Resend } from "resend";

// Initialize Resend with your API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (email, otp) => {
  try {
    const { data, error } = await resend.emails.send({
      // While testing on the free tier, you MUST use this "onboarding" email address
      from: "JustChat Support <onboarding@resend.dev>",
      to: email,
      subject: "Your Verification Code",
      html: `<b>Your OTP is ${otp}</b>. It will expire in 5 minutes.`,
    });

    if (error) {
      console.error("Resend Error Details:", error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    return data;
  } catch (err) {
    console.error("Catching Resend Error:", err);
    throw err;
  }
};

export default sendEmail;