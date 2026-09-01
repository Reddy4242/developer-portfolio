

const yearElement = document.querySelector("#current-year");
yearElement.textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formStatus.textContent = "Thank you! The form was submitted successfully.";

    contactForm.reset();

});
