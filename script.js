
const button = document.getElementById("revealButton");

const message = document.getElementById("message");

button.addEventListener("click", () => {

    const isOpen = message.classList.toggle("show");

    button.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        button.textContent = "Close message 💌";
    } else {
        button.textContent = "Tap to open your wishes ❤️";
    }

});
