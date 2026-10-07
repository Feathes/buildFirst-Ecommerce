import nodemailer from "nodemailer"

const sendEmail = async (to,subject,text) => {
    const transporter = nodemailer.createTransport({
       service: "gmail",
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
        },
    }); 

    const mailOptions = {
        from: process.env.SMTP_USER,
        to,
        subject,
        text,
    };  

   return await transporter.sendMail(mailOptions);
};

export default sendEmail;