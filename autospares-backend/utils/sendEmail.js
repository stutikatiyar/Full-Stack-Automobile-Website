import nodemailer from "nodemailer";

export const sendBookingEmail = async (to, name, date, time, service) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,   // 🔥 Correct format
      to: to,
      subject: "Booking Confirmation",
      html: `
        <h2>Your Service Booking is Confirmed</h2>
        <p>Hi ${name},</p>
        <p>Your booking has been successfully recorded.</p>

        <h3>Booking Details</h3>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>

        <br/>
        <p>Thank you for choosing Advance Auto Spares 🚗</p>
      `,
    });

    console.log(" Email sent successfully to:", to);
    return true;

  } catch (error) {
    console.error(" Email sending failed:", error);
    return false;
  }
};