//with assistance of AI

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields.");
    return;
  }

  alert(`Message sent!\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`);


  document.getElementById("contact-form").reset();
});
