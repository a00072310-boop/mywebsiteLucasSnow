const container = document.querySelector("#contact-container");

container.innerHTML = `
    <form id="contact-form">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" minlength="2" required>

        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>

        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="5" minlength="10" required></textarea>

        <button type="submit">Send</button>
        <p id="form-status" aria-live="polite"></p>
    </form>
`;

const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const statusMessage = document.querySelector("#form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
        statusMessage.textContent = "Please enter a name with at least 2 characters.";
        nameInput.focus();
        return;
    }

    if (!emailInput.checkValidity()) {
        statusMessage.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
    }

    if (message.length < 10) {
        statusMessage.textContent = "Please enter a message with at least 10 characters.";
        messageInput.focus();
        return;
    }

    statusMessage.textContent = "Thank you! Your message is ready to be sent.";
    form.reset();
});
