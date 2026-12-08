// 1. Mobile menu: the Menu button shows and hides the links
const menuButton = document.querySelector("#menu-button");
const navLinks = document.querySelector("#nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// 2. Product filter (only runs on the Products page)
const filterBar = document.querySelector("#filter-bar");
const productCards = document.querySelectorAll("#product-grid .product-card");

if (filterBar !== null) {
    filterBar.addEventListener("click", function (e) {
        const clicked = e.target;

        // Ignore clicks that are not on a filter button
        if (!clicked.classList.contains("filter-button")) {
            return;
        }

        const category = clicked.getAttribute("id");

        // Move the highlight to the clicked button
        const allButtons = document.querySelectorAll(".filter-button");
        for (const button of allButtons) {
            button.classList.remove("active");
        }
        clicked.classList.add("active");

        // Show matching cards and hide the others
        for (const card of productCards) {
            if (category === "all" || card.classList.contains(category)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}

// 3. Quote buttons: write a quote request for the product into the message box
const productGrid = document.querySelector("#product-grid");
const quoteMessage = document.querySelector("#quote-message");

if (productGrid !== null) {
    productGrid.addEventListener("click", function (e) {
        if (e.target.classList.contains("quote-button")) {
            // The product name is the h3 heading inside the clicked card
            const card = e.target.parentElement;
            const product = card.querySelector("h3").textContent;
            quoteMessage.setAttribute("value", `Please send me a quote for ${product}.`);
        }
    });
}
