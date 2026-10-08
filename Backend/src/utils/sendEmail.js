export const sendEmail = async (to, subject, message) => {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Shopnest", email: process.env.EMAIL_FROM },
      to: [{ email: to }],
      subject,
      textContent: message,
    }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(`Brevo error ${res.status}: ${JSON.stringify(data)}`);
  }

  return data;
};

export default sendEmail;