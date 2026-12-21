// EmailJS initialization and contact form handling
const EMAILJS_PUBLIC_KEY = "EZ3-cZ5ak49wjbliT";
const EMAILJS_SERVICE_ID = "service_x0xvyoe";
const EMAILJS_TEMPLATE_ID = "template_yvya028";

(function () {
    if (typeof emailjs !== "undefined") {
        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY,
        });
    }
})();

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const form = this;
        const loading = form.querySelector(".loading");
        const errorMessage = form.querySelector(".error-message");
        const sentMessage = form.querySelector(".sent-message");
        const submitBtn = form.querySelector('button[type="submit"]');

        if (typeof emailjs === "undefined") {
            errorMessage.style.display = "block";
            errorMessage.textContent =
                "Email service failed to load. Please check your internet connection and try again.";
            return;
        }

        loading.style.display = "block";
        errorMessage.style.display = "none";
        sentMessage.style.display = "none";
        if (submitBtn) submitBtn.disabled = true;

        emailjs
            .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, {
                publicKey: EMAILJS_PUBLIC_KEY,
            })
            .then(
                function () {
                    loading.style.display = "none";
                    sentMessage.style.display = "block";
                    form.reset();
                },
                function (error) {
                    console.error("EmailJS error:", error);
                    loading.style.display = "none";
                    errorMessage.style.display = "block";

                    const detail = error && (error.text || error.message);
                    errorMessage.textContent = detail
                        ? `Failed to send message: ${detail}`
                        : "Failed to send message. Please try again.";
                }
            )
            .finally(function () {
                if (submitBtn) submitBtn.disabled = false;
            });
    });
});
