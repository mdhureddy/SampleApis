const sgMail = require("@sendgrid/mail");
const config = require("config");

sgMail.setApiKey(config.get("sand_grid_email.apiKey"));

async function sendOtpEmail(toEmail, otp) {
  const msg = {
    to: toEmail,
    from: config.get("sand_grid_email.fromEmail"),
    subject: `${config.get("sand_grid_email.projectName")} - OTP Verification`,
    text: `Your OTP is ${otp}`,
    html: `<h2>OTP Verification</h2>
           <p>Your One-Time Password (OTP) is:</p>
           <h3>${otp}</h3>
           <p>This OTP is valid for 30 sec.</p>`
  };
  await sgMail.send(msg);
  console.log(`OTP ${otp} sent to ${toEmail}`);
}

module.exports = sendOtpEmail;
