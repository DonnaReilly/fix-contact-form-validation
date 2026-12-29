// BUGS:
// 1. Wrong element ID ('contactForm' instead of 'contact-form') -> throws TypeError on load
// 2. Missing preventDefault() -> reloads the page on submit
// 3. No validation or accessible error feedback
const form = document.getElementById("contactForm");
form.addEventListener("submit", function () {
  const email = document.getElementById("email").value;
  alert("Sent: " + email);
});
