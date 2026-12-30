const form = document.getElementById("contactForm");
const statusMessage = document.getElementById("formStatus");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Your Formspree Form ID
    const formId = "xgayrzjz";

    const button = form.querySelector("button");

    button.disabled = true;
    statusMessage.textContent = "Sending...";

    try {

        const response = await fetch(
            "https://formspree.io/f/" + formId,
            {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.ok) {

            statusMessage.textContent =
                "Message sent successfully!";

            form.reset();

        } else {

            statusMessage.textContent =
                "Unable to send. Please try again.";

        }

    } catch (error) {

        statusMessage.textContent =
            "Network error. Please try again.";

    } finally {

        button.disabled = false;

    }

});