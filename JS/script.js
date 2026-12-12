
// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", function () {
    const isOpen = mobileMenu.classList.toggle("open");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu after clicking navigation link

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});


// ===============================
// LANGUAGE SELECTOR
// ===============================

const languageToggle = document.getElementById("languageToggle");
const languagePanel = document.getElementById("languagePanel");

languageToggle.addEventListener("click", function () {
    languagePanel.classList.toggle("show");
});

// Change language using translation.js

document.querySelectorAll(".lang-option").forEach(button => {
    button.addEventListener("click", function () {

        const language = this.dataset.lang;

        if (typeof applyLanguage === "function") {
            applyLanguage(language);
        }

        languagePanel.classList.remove("show");
    });
});

// Restore saved language

const savedLanguage = localStorage.getItem("websiteLanguage") || "en";

applyLanguage(savedLanguage);

// Close language panel on outside click

document.addEventListener("click", function (event) {
    if (
        !languagePanel.contains(event.target) &&
        !languageToggle.contains(event.target)
    ) {
        languagePanel.classList.remove("show");
    }
});


// ===============================
// PUJA BOOKING FORM
// ===============================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const location = document.getElementById("location").value.trim();
    const puja = document.getElementById("puja").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
    }

    const message =
        "Namaste, I want to book a Puja.%0A%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Location: " + encodeURIComponent(location) + "%0A" +
        "Puja: " + encodeURIComponent(puja);

    const whatsappNumber = "917067205017";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber + "?text=" + message;

    window.open(whatsappURL, "_blank");
});


// ===============================
// FOOTER YEAR
// ===============================

document.getElementById("year").textContent =
    new Date().getFullYear();
