
// WAIT UNTIL THE PAGE IS FULLY LOADED
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            mainNav.classList.toggle("open");

            const isOpen = mainNav.classList.contains("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.innerHTML = isOpen ? "&times;" : "☰";

        });

        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = "☰";

            });

        });
    }

    // AUTOMATIC FOOTER YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // SHIPMENT TRACKING
    const trackingForm = document.getElementById("trackingForm");

    if (trackingForm) {

        trackingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const trackingInput = document.getElementById("trackingNumber");
            const message = document.getElementById("trackingMessage");

            const trackingNumber = trackingInput.value.trim();

            if (!trackingNumber) {

                message.textContent = "Please enter your tracking number.";
                trackingInput.focus();

                return;
            }

            message.textContent =
                "Tracking number received: " + trackingNumber +
                ". Our automated tracking system is not yet connected. " +
                "Please contact Masterpiece Couriers for your shipment update.";

        });

    }

});