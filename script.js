
document.getElementById("show-email").addEventListener("click", () => {
  const contact = document.getElementById("contact-info");
  contact.style.display = "block";
  document.getElementById("email").style.display = "block";
  document.getElementById("phone").style.display = "none";
});

document.getElementById("show-phone").addEventListener("click", () => {
  const contact = document.getElementById("contact-info");
  contact.style.display = "block";
  document.getElementById("email").style.display = "none";
  document.getElementById("phone").style.display = "block";
});

document.getElementById("hide-contact").addEventListener("click", () => {
  document.getElementById("contact-info").style.display = "none";
});

document.getElementById("update-status").addEventListener("click", () => {
  const input = document.getElementById("status-input").value.trim();
  const statusSpan = document.getElementById("status");

  if (input !== "") {
    statusSpan.innerHTML = input;
  } else {
    alert("Please enter a valid status.");
  }
});

function greeting() {
    const greetingElement = document.getElementById("greeting");
    greetingElement.textContent = "Welcome, Amina!";
}
greeting();



