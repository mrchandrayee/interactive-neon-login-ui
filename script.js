const loginForm = document.getElementById("loginForm");
const statusMessage = document.getElementById("statusMessage");
const statusText = document.getElementById("statusText");
const loginButton = document.getElementById("loginButton");
const forgotLink = document.getElementById("forgotLink");

const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "password123";

function setStatus(type, message) {
  statusMessage.classList.remove("success", "error");
  if (type) statusMessage.classList.add(type);
  statusText.textContent = message;
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!loginForm.reportValidity()) return;

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  loginButton.classList.add("loading");
  loginButton.disabled = true;
  setStatus("", "VERIFYING CREDENTIALS...");

  // Small delay recreates the terminal-style verification feedback.
  window.setTimeout(() => {
    loginButton.classList.remove("loading");
    loginButton.disabled = false;

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setStatus("success", "ACCESS GRANTED. INITIALIZING SESSION...");
    } else {
      setStatus("error", "INVALID CREDENTIALS. ACCESS DENIED.");
    }
  }, 650);
});

forgotLink.addEventListener("click", (event) => {
  event.preventDefault();
  setStatus("error", "RECOVERY UNAVAILABLE. CONTACT SYSTEM ADMIN.");
});
