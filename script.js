document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
      name: name.value,
      email: email.value,
      phone: phone.value,
      message: message.value
    };

    try {
      const response = await fetch("https://formspree.io/f/mblnbvkv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        alert("Message sent successfully!");
        form.reset();
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Network error");
    }
  });
});
