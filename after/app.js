const form = document.getElementById("contact-form");
const statusBox = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

const validators = {
  "full-name": (v) => (v.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters)."),
  "email-address": (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Please enter a valid email address."),
  "project-notes": (v) => (v.trim().length >= 15 ? "" : "Please include at least 15 characters describing your project.")
};

function validateField(id) {
  const input = document.getElementById(id);
  const errorEl = document.getElementById(id + "-error");
  const message = validators[id](input.value);
  input.setAttribute("aria-invalid", message ? "true" : "false");
  errorEl.textContent = message;
  return !message;
}

Object.keys(validators).forEach((id) => {
  const input = document.getElementById(id);
  input.addEventListener("blur", () => validateField(id));
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validateField(id);
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusBox.hidden = true;
  statusBox.className = "status";

  const invalidIds = Object.keys(validators).filter((id) => !validateField(id));
  if (invalidIds.length > 0) {
    statusBox.textContent = "Please fix the " + invalidIds.length + " highlighted field" + (invalidIds.length > 1 ? "s" : "") + " below.";
    statusBox.className = "status error";
    statusBox.hidden = false;
    document.getElementById(invalidIds[0]).focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  await new Promise((r) => setTimeout(r, 250));

  statusBox.textContent = "Thanks! Your enquiry has been received. We will reply within one working day.";
  statusBox.className = "status success";
  statusBox.hidden = false;
  form.reset();
  Object.keys(validators).forEach((id) => document.getElementById(id).setAttribute("aria-invalid", "false"));
  submitBtn.disabled = false;
  submitBtn.textContent = "Send Enquiry";
});
