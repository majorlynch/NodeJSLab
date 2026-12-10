const cors = require('cors');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({

    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    }
});

async function submitContact(req, res) {
    try {
        await processContact(req.body);
        res.status(200).json({ message: 'Contact form submitted successfully.' });

    } catch(err) {
        console.error(err);
        res.status(500).json({ error: 'An error occurred while processing the contact form.' });
    }
}


async function processContact(contact) {
console.log("Processing contact:", contact);
    if (!contact.email) {
        throw new Error("Email required");
    }

    await sendContactEmail(contact);
}

async function sendContactEmail(contact) {
    console.log("sendContactEmail contact:", contact);
    try {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: contact.email,
        subject: "mabebyconor.com Email Contact Form",
        text: `
            Name: ${contact.name}
            Company: ${contact.company}
            Email: ${contact.email}
            Subject: ${contact.subject}
            Message: ${contact.message}
            `
    });
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: err });
    }     
}

module.exports = { submitContact, processContact, sendContactEmail };