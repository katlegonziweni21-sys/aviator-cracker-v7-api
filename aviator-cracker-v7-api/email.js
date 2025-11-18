import nodemailer from "nodemailer";

export async function sendLicenseEmail(to, licenseKey) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    const mail = {
        from: "Aviator Cracker +V7" <${process.env.SMTP_USER}>,
        to,
        subject: "Your AVIATOR CRACKER +V7 License Key",
        html: `
            <h2>AVIATOR CRACKER +V7</h2>
            <p>Your license key:</p>
            <h3>${licenseKey}</h3>
            <p>Thank you for using our system.</p>
        `
    };

    await transporter.sendMail(mail);
}