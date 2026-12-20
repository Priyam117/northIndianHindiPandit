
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

// const bookingForm = document.getElementById("bookingForm");

// bookingForm.addEventListener("submit", function (event) {
//     event.preventDefault();

//     const name = document.getElementById("name").value.trim();
//     const phone = document.getElementById("phone").value.trim();
//     const location = document.getElementById("location").value.trim();
//     const puja = document.getElementById("puja").value;

//     if (!/^[0-9]{10}$/.test(phone)) {
//         alert("Please enter a valid 10 digit mobile number.");
//         return;
//     }

//     const message =
//         "Namaste, I want to book a Puja.%0A%0A" +
//         "Name: " + encodeURIComponent(name) + "%0A" +
//         "Phone: " + encodeURIComponent(phone) + "%0A" +
//         "Location: " + encodeURIComponent(location) + "%0A" +
//         "Puja: " + encodeURIComponent(puja);

//     const whatsappNumber = "919713486455";

//     const whatsappURL =
//         "https://wa.me/" + whatsappNumber + "?text=" + message;

//     window.open(whatsappURL, "_blank");
// });


// FAQ ACCORDION

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = bookingForm.querySelector("#name")?.value.trim() || "";
        const phone = bookingForm.querySelector("#phone")?.value.trim() || "";
        const location = bookingForm.querySelector("#location")?.value.trim() || "";
        const rawDate = bookingForm.querySelector("#date")?.value.trim() || "";
        const puja = bookingForm.querySelector("#puja")?.value.trim() || "";

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Please enter a valid 10 digit mobile number.");
            return;
        }

        if (!rawDate) {
            alert("Please select a preferred date.");
            return;
        }

        // 2026-12-25 ko 25-12-2026 format me convert karein
        const dateParts = rawDate.split("-");
        const formattedDate =
            dateParts.length === 3
                ? `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`
                : rawDate;

        const text =
            "Namaste, I want to book a Puja.\n\n" +
            `Name: ${name}\n` +
            `Phone: ${phone}\n` +
            `Location: ${location}\n` +
            `Date: ${formattedDate}\n` +
            `Puja: ${puja}`;

        const whatsappNumber = "917067205017";
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(whatsappURL, "_blank");
    });
}

document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", function () {
        const currentItem = this.closest(".faq-item");
        const isActive = currentItem.classList.contains("active");

        // Close all FAQ items
        document.querySelectorAll(".faq-item").forEach(item => {
            item.classList.remove("active");
            item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });

        // Open clicked item if it was closed
        if (!isActive) {
            currentItem.classList.add("active");
            this.setAttribute("aria-expanded", "true");
        }
    });
});



// ===============================
// FOOTER YEAR
// ===============================

document.getElementById("year").textContent =
    new Date().getFullYear();
