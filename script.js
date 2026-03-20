emailjs.init("HwxSJB6VPvRxlmnAD");

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = this;

  // 📧 Prepare EmailJS params (NO file)
  const templateParams = {
    from_name: form.from_name.value,
    from_email: form.from_email.value,
    message: form.message.value
  };

  emailjs.send("premgadekar98@gmail.com", "template_qkjwpi8", templateParams)
    .then(() => {
      document.getElementById("status").innerText = "✅ Sent successfully!";
      form.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      document.getElementById("status").innerText = "❌ Failed to send.";
    });
});