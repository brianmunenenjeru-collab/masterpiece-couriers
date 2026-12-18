
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("customerName").value.trim();
            const email = document.getElementById("customerEmail").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const enquiry = document.getElementById("enquiryType").value;
            const message = document.getElementById("customerMessage").value.trim();

            const feedback = document.getElementById("contactMessage");

            if (!name || !email || !phone || !enquiry || !message) {
                feedback.textContent = "Please complete all fields.";
                return;
            }

            const subject = encodeURIComponent("Customer Enquiry - " + enquiry);

            const body = encodeURIComponent(
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Phone: " + phone + "\n" +
                "Enquiry: " + enquiry + "\n\n" +
                "Message:\n" + message
            );

            const emailLink =
                "mailto:info@masterpiececouriers.co.ke" +
                "?subject=" + subject +
                "&body=" + body;

            feedback.textContent =
                "Opening your email application to send your enquiry.";

            window.location.href = emailLink;

        });

    }

});