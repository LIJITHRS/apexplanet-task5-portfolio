const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  msg.textContent = "Thank you! Your message has been sent.";
  msg.style.color = "green";
  form.reset();
});
