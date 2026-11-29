function choose(plan) {
  const planField = document.getElementById("plan");
  if (planField) planField.value = plan;

  document.getElementById("request")?.scrollIntoView({
    behavior: "smooth"
  });
}

function copyNumber() {
  const number = "+256783567748";

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(number)
      .then(() => alert("MTN number copied!"))
      .catch(() => alert("MTN number: " + number));
  } else {
    alert("MTN number: " + number);
  }
}

function sendWhatsApp() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const plan = document.getElementById("plan").value;

  if (!name || !email) {
    alert("Please enter your name and email.");
    return;
  }

  const message =
    "Hello PIPTRON AI, I want to request activation.\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Plan: " + plan +
    "\nI will attach my payment screenshot.";

  window.open(
    "https://wa.me/256783567748?text=" +
    encodeURIComponent(message),
    "_blank"
  );
}
