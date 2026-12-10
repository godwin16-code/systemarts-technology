import { categoriesData, productCardsData } from "./products.js";

const productIconMarkup = `
    <div class="product-icons">
        <button class="product-action-btn" data-action="love" type="button" aria-label="Add to wishlist">
            <svg class="product-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20.8s-7-4.6-8.8-9.2A5.3 5.3 0 0 1 12 6.4a5.3 5.3 0 0 1 8.8 5.2C19 16.2 12 20.8 12 20.8Z"/>
            </svg>
        </button>
        <button class="product-action-btn active" data-action="compare" type="button" aria-label="Compare product">
            <svg class="product-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 4 4 8l4 4M4 8h10a4 4 0 0 1 0 8h-2"/>
                <path d="M16 20l4-4-4-4M20 16H10a4 4 0 0 0 0-8h2"/>
            </svg>
        </button>
    </div>
`;

let activeTab = "Gadgets";

function addProductActionIcons() {
    document.querySelectorAll(".product-card").forEach((card) => {
        if (!card.querySelector(".product-icons")) {
            card.insertAdjacentHTML("afterbegin", productIconMarkup);
        }
    });
}

function renderStars(rating) {
    return Array.from({ length: 5 }, (_, index) => `
        <svg class="star ${index < rating ? "filled" : ""}" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.54 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
    `).join("");
}

function renderProductCards() {
    const wrapper = document.querySelector(".productSwiper .swiper-wrapper");
    if (!wrapper) return;

    wrapper.innerHTML = (productCardsData[activeTab] || []).map((product, index) => `
        <div class="swiper-slide">
            <div class="product-card">
                ${product.isSoldOut ? '<p class="sold-out">Sold Out</p>' : ""}
                <img src="${product.image}" alt="${product.alt}">
                <h4>${product.brand}</h4>
                <p>${product.title}</p>
                <div class="rating">${renderStars(product.rating)}</div>
                <div class="price">${product.price}</div>
                <button data-index="${index}" ${product.isSoldOut ? "disabled" : ""}>${product.buttonLabel}</button>
            </div>
        </div>
    `).join("");

    addProductActionIcons();
}

function renderCategories() {
    const cards = document.getElementById("categoriesCards");
    if (!cards) return;

    cards.innerHTML = categoriesData.map((category) => `
        <div class="card">
            <img src="${category.image}" alt="${category.alt}">
            <h3>${category.title}</h3>
            <p>(${category.items})</p>
        </div>
    `).join("");
}

function setupTabs() {
    document.querySelectorAll(".tabs button").forEach((button) => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".tabs button").forEach((tab) => tab.classList.remove("active"));
            button.classList.add("active");
            activeTab = button.textContent.trim();
            renderProductCards();
        });
    });
}

function setupProductActions() {
    document.addEventListener("click", (event) => {
        const loveButton = event.target.closest("[data-action=\"love\"]");
        if (loveButton) {
            loveButton.classList.toggle("active");
            return;
        }

        const compareButton = event.target.closest("[data-action=\"compare\"]");
        if (compareButton) {
            compareButton.classList.toggle("active");
        }
    });
}

function setupCategoriesSlider() {
    const slider = document.querySelector(".categories-slider");
    const cards = document.getElementById("categoriesCards");
    const dotsContainer = document.querySelector(".dots");
    if (!slider || !cards || !dotsContainer) return;

    let startX = 0;
    let currentIndex = 0;
    let cardsPerPage = getCardsPerPage();

    function getTotalPages() {
        return Math.ceil(cards.children.length / cardsPerPage);
    }

    function updateSlider() {
        const totalPages = getTotalPages();
        currentIndex = Math.min(currentIndex, Math.max(totalPages - 1, 0));
        cards.style.transform = `translateX(-${currentIndex * 100}%)`;
        dotsContainer.innerHTML = Array.from({ length: totalPages }, (_, index) => `
            <button class="dot ${index === currentIndex ? "active" : ""}" data-page="${index}" type="button" aria-label="Show category page ${index + 1}"></button>
        `).join("");
    }

    function getCardsPerPage() {
        if (window.innerWidth >= 900) return 4;
        if (window.innerWidth >= 600) return 3;
        return 2;
    }

    dotsContainer.addEventListener("click", (event) => {
        const dot = event.target.closest("[data-page]");
        if (!dot) return;
        currentIndex = Number(dot.dataset.page);
        updateSlider();
    });

    slider.addEventListener("touchstart", (event) => {
        startX = event.touches[0].clientX;
    });

    slider.addEventListener("touchend", (event) => {
        const distance = startX - event.changedTouches[0].clientX;
        if (distance > 50 && currentIndex < getTotalPages() - 1) currentIndex++;
        if (distance < -50 && currentIndex > 0) currentIndex--;
        updateSlider();
    });

    window.addEventListener("resize", () => {
        const newCardsPerPage = getCardsPerPage();
        if (newCardsPerPage !== cardsPerPage) {
            cardsPerPage = newCardsPerPage;
            updateSlider();
        }
    });

    updateSlider();
}

function setupSwiper() {
    if (typeof Swiper !== "function" || !document.querySelector(".productSwiper")) return;

    new Swiper(".productSwiper", {
        slidesPerView: 2,
        spaceBetween: 20,
        navigation: { nextEl: ".product-next", prevEl: ".product-prev" },
        breakpoints: { 600: { slidesPerView: 3 }, 768: { slidesPerView: 4 }, 1024: { slidesPerView: 5 }, 1400: { slidesPerView: 6 } }
    });
}

renderProductCards();
renderCategories();
setupTabs();
setupProductActions();
setupCategoriesSlider();
setupSwiper();
