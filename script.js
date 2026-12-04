/* Kanha Nursery - Interactive Scripts (Strictly Modules 6 & 7) */

document.addEventListener("DOMContentLoaded", function () {
    /* 1. Mobile Navigation Menu Toggle (runs on every page) */
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");

            if (navMenu.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    /* 2. Plants Catalogue Search & Category Filter (runs on plants.html) */
    const searchInput = document.getElementById("plant-search");
    const searchBtn = document.getElementById("search-btn");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const plantCards = document.querySelectorAll("#catalogue-grid .plant-card");
    const plantCount = document.getElementById("plant-count");
    const noResults = document.getElementById("no-results");

    if (plantCards.length > 0) {
        let activeCategory = "all";

        function filterPlants() {
            const searchText = searchInput.value.toLowerCase().trim();
            let visibleCount = 0;

            for (let i = 0; i < plantCards.length; i++) {
                const card = plantCards[i];
                const cardCategory = card.getAttribute("data-category");
                const cardTitle = card.querySelector("h3").textContent.toLowerCase();

                const matchesCategory = (activeCategory === "all") || (cardCategory === activeCategory);
                const matchesSearch = (searchText === "") || (cardTitle.indexOf(searchText) !== -1);

                if (matchesCategory && matchesSearch) {
                    card.classList.remove("hidden");
                    visibleCount++;
                } else {
                    card.classList.add("hidden");
                }
            }

            if (plantCount) {
                if (visibleCount === 1) {
                    plantCount.textContent = "Showing 1 plant";
                } else {
                    plantCount.textContent = `Showing ${visibleCount} plants`;
                }
            }

            if (noResults) {
                if (visibleCount === 0) {
                    noResults.classList.remove("hidden");
                } else {
                    noResults.classList.add("hidden");
                }
            }
        }

        /* Filter button click listeners */
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }

                e.currentTarget.classList.add("active");
                activeCategory = e.currentTarget.getAttribute("data-category");
                filterPlants();
            });
        }

        /* Search button click listener */
        if (searchBtn) {
            searchBtn.addEventListener("click", function () {
                filterPlants();
            });
        }

        /* Live search on keydown using setTimeout so the typed key is read */
        if (searchInput) {
            searchInput.addEventListener("keydown", function () {
                setTimeout(filterPlants, 50);
            });
        }
    }

    /* 3. Contact Form Validation & Confirmation (runs on contact.html) */
    const submitBtn = document.getElementById("submit-enquiry-btn");
    const nameInput = document.getElementById("customer-name");
    const phoneInput = document.getElementById("customer-phone");
    const messageInput = document.getElementById("customer-message");
    const formStatus = document.getElementById("form-status");

    if (submitBtn && nameInput && phoneInput && messageInput && formStatus) {
        submitBtn.addEventListener("click", function () {
            const nameVal = nameInput.value.trim();
            const phoneVal = phoneInput.value.trim();
            const messageVal = messageInput.value.trim();

            formStatus.classList.remove("hidden");
            formStatus.classList.remove("success");
            formStatus.classList.remove("error");

            if (nameVal.length < 2) {
                formStatus.textContent = "Please enter your name (at least 2 characters).";
                formStatus.classList.add("error");
                return;
            }

            if (phoneVal.length < 10) {
                formStatus.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
                formStatus.classList.add("error");
                return;
            }

            if (messageVal.length < 5) {
                formStatus.textContent = "Please enter a short message about the plant you want.";
                formStatus.classList.add("error");
                return;
            }

            /* Show confirmation message on the page without reloading */
            formStatus.textContent = "Thank you, we will contact you soon";
            formStatus.classList.add("success");

            /* Clear fields after successful submission */
            nameInput.value = "";
            phoneInput.value = "";
            messageInput.value = "";
        });
    }
});
