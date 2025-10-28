const button = document.getElementById("sorryBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
    message.classList.add("show"); // Fade-in + move-up animation
    button.textContent = "💖 Sent!";
    button.disabled = true;
});
