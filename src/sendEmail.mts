import nodemailer from "nodemailer";

async function sendTestEmail() {
  // Step 1: Create a transporter using Ethereal credentials
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false, // Use STARTTLS
    auth: {
      user: "edwardo.bergnaum@ethereal.email",
      pass: "wXVxZxHskym4DGYW4u",
    },
  });

  // Step 2: Define email details
  const info = await transporter.sendMail({
    from: '"Jinni Test" <edwardo.bergnaum@ethereal.email>',
    to: "patrick@delvechiodesigns.com", // Replace with recipient's email
    subject: "Test Email from Jinni",
    text: "This is a test email sent using Nodemailer!",
    html: "<p>This is a test email sent using <strong>Nodemailer</strong>!</p>",
  });

  console.log("✅ Email sent with Message ID:", info.messageId);
  console.log("📩 Preview URL:", nodemailer.getTestMessageUrl(info));
}

// Run the function
sendTestEmail().catch(console.error);
