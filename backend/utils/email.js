const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

/**
 * Send an email
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject
 * @param {string} html - HTML body
 */
async function sendEmail(to, subject, html) {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to,
            subject,
            html,
        });
        console.log(`Email sent to ${to}: ${subject}`);
    } catch (err) {
        console.error(`Failed to send email to ${to}:`, err.message);
    }
}

/**
 * Welcome / Registration email
 */
async function sendRegistrationEmail(user) {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 2px solid #222; border-radius: 12px; padding: 24px; background: #fff;">
            <h1 style="color: #eab308; font-size: 28px;">🎓 Welcome to CampusCart!</h1>
            <p style="font-size: 16px; color: #333;">Hi <strong>${user.name}</strong>,</p>
            <p style="font-size: 16px; color: #333;">Your account has been created successfully. You can now buy and sell products on campus!</p>
            <div style="background: #f8fafc; border-radius: 8px; padding: 16px; margin: 16px 0;">
                <p style="margin: 4px 0;"><strong>📧 Email:</strong> ${user.email}</p>
                <p style="margin: 4px 0;"><strong>📱 Mobile:</strong> ${user.mobile}</p>
            </div>
            <p style="font-size: 14px; color: #64748b;">Happy shopping! 🛍️</p>
            <p style="font-size: 14px; color: #64748b;">— Team CampusCart</p>
        </div>
    `;
    await sendEmail(user.email, "Welcome to CampusCart – Registration Successful 🎉", html);
}

/**
 * Login notification email
 */
async function sendLoginNotificationEmail(user) {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 2px solid #222; border-radius: 12px; padding: 24px; background: #fff;">
            <h1 style="color: #3b82f6; font-size: 28px;">🔓 New Login to Your Account</h1>
            <p style="font-size: 16px; color: #333;">Hi <strong>${user.name}</strong>,</p>
            <p style="font-size: 16px; color: #333;">You have successfully logged in to your CampusCart account.</p>
            <p style="font-size: 14px; color: #64748b;">If this was you, no action needed. If you didn't log in, please change your password immediately.</p>
            <p style="font-size: 14px; color: #64748b;">— Team CampusCart</p>
        </div>
    `;
    await sendEmail(user.email, "Login Notification – CampusCart 🔐", html);
}

/**
 * Product published email
 */
async function sendProductPublishedEmail(user, product) {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 2px solid #222; border-radius: 12px; padding: 24px; background: #fff;">
            <h1 style="color: #22c55e; font-size: 28px;">📦 Product Published!</h1>
            <p style="font-size: 16px; color: #333;">Hi <strong>${user.name}</strong>,</p>
            <p style="font-size: 16px; color: #333;">Your product has been published successfully on CampusCart 🎉</p>
            <div style="background: #f8fafc; border-radius: 8px; padding: 16px; margin: 16px 0;">
                <p style="margin: 4px 0;"><strong>📛 Name:</strong> ${product.name}</p>
                <p style="margin: 4px 0;"><strong>💰 Price:</strong> ₹${product.price}</p>
                <p style="margin: 4px 0;"><strong>📂 Category:</strong> ${product.category}</p>
                <p style="margin: 4px 0;"><strong>📝 Description:</strong> ${product.description || "N/A"}</p>
            </div>
            <p style="font-size: 14px; color: #64748b;">It is now visible to all students on the marketplace. 📢</p>
            <p style="font-size: 14px; color: #64748b;">— Team CampusCart</p>
        </div>
    `;
    await sendEmail(user.email, `Product Published – ${product.name} 🎉`, html);
}

module.exports = {
    sendEmail,
    sendRegistrationEmail,
    sendLoginNotificationEmail,
    sendProductPublishedEmail,
};
