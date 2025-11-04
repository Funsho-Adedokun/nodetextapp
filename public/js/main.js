const numberInput = document.getElementById("number");
const textInput = document.getElementById("msg");
const button = document.getElementById("button");
const responseEl = document.querySelector(".response");

button.addEventListener("click", send, false);

function send() {
  const number = numberInput.value.trim();
  const text = textInput.value.trim();

  if (!number || !text) {
    responseEl.textContent = "Please enter both number and message.";
    return;
  }

  fetch("/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ number, text }), // ✅ correctly send values
  })
    .then((res) => res.json()) // use .text() temporarily to see what server sends
    .then((data) => {
      console.log("Server response:", data);
      responseEl.textContent = data.message;
    })
    .catch((err) => {
      console.error("Fetch error:", err);
      responseEl.textContent = "Error sending message.";
    });
}
