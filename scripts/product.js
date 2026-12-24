import {
    dealsProductCardsData,
    featuredProductCardsData,
    latestProductCardsData,
    productCardsData,
    topBrandsCardsData,
    bottomBrandsCardsData
} from "./products.js";
import { renderCountdown, setupCountdownTimers } from "./countdown.js";

// Product-card state and shared action-button markup.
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

// Add shared wishlist and compare controls to rendered product cards.
function addProductActionIcons(container) {
    container.querySelectorAll(".product-card").forEach((card) => {
        if (!card.querySelector(".product-icons")) {
            card.insertAdjacentHTML("afterbegin", productIconMarkup);
        }
    });
}

// Build the product rating icons for each card.
function renderStars(rating) {
    return Array.from({ length: 5 }, (_, index) => `
        <svg class="star ${index < rating ? "filled" : ""}" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.54 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
    `).join("");
}

// Render one carousel, limiting countdown markup to the Deals Of The Week section.
function renderProductCards(wrapper, products) {
    if (!wrapper) return;

    const showCountdowns = Boolean(wrapper.closest(".p-deals"));
    wrapper.innerHTML = products.map((product, index) => `
            <div class="swiper-slide">
                <div class="product-card">
                    ${product.isSoldOut ? '<p class="sold-out">Sold Out</p>' : ""}
                    <div class="p-deals-img">
                        <img src="${product.image}" alt="${product.alt}">
                    </div>    
                    <div class="p-deals-text">
                        <h4>${product.brand}</h4>
                        <p>${product.title}</p>
                        <div class="rating">${renderStars(product.rating)}</div>
                        <div class="price">${product.price}</div>
                        ${showCountdowns ? renderCountdown(product) : ""}
                        <button data-index="${index}" ${product.isSoldOut ? "disabled" : ""}>${product.buttonLabel}</button>
                    </div>
                </div>
            </div>
    `).join("");

    addProductActionIcons(wrapper);
}

// Render the category carousel using only the currently selected tab.
function renderCategoryProducts() {
    const wrapper = document.querySelector(".category-products .swiper-wrapper");
    renderProductCards(wrapper, productCardsData[activeTab] || []);
}

// Render the featured, deals, and latest product carousels.
function renderProductCarousels() {
    const featuredWrapper = document.querySelector(".featured-product-section .swiper-wrapper");
    const dealsWrapper = document.querySelector(".pro-deals-week .swiper-wrapper");
    const latestWrapper = document.querySelector(".latest-products .swiper-wrapper");
    renderProductCards(featuredWrapper, featuredProductCardsData);
    renderProductCards(dealsWrapper, dealsProductCardsData);
    renderProductCards(latestWrapper, latestProductCardsData);
}

// Filter product cards when a category tab is selected.
function setupTabs() {
    document.querySelectorAll(".category-products .tabs button").forEach((button) => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".category-products .tabs button").forEach((tab) => tab.classList.remove("active"));
            button.classList.add("active");
            activeTab = button.textContent.trim();
            renderCategoryProducts();
        });
    });
}

// Handle wishlist and compare actions on product cards.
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

// Initialize each product carousel with its own controls and responsive layout.
function setupSwiper() {
    if (typeof Swiper !== "function") return;

    document.querySelectorAll(".productSwiper").forEach((swiperElement) => {
        const isDealsCarousel = swiperElement.classList.contains("p-deals");

        new Swiper(swiperElement, {
            slidesPerView: 2,
            spaceBetween: 20,
            grabCursor: true,
            navigation: {
                nextEl: swiperElement.querySelector(".product-next"),
                prevEl: swiperElement.querySelector(".product-prev")
            },
            breakpoints: isDealsCarousel
                ? { 300: { slidesPerView: 1 }, 850: { slidesPerView: 2 } }
                : {
                    300: { slidesPerView: 2.09 },
                    600: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    1024: { slidesPerView: 5.06 },
                    1400: { slidesPerView: 6 }
                }
        });
    });
}

function populateMarquee(elementId, brandList) {
    const track = document.getElementById(elementId);

    const duplicatedList = [...brandList, ...brandList];

    track.innerHTML = duplicatedList.map((brand) => `
        <div class="brand-card" title="${brand.name}">
            <img src="${brand.logo}" alt="${brand.name}"/>
        </div>
    `)
    .join("");
}

// Initialize product rendering and behavior.
renderCategoryProducts();
renderProductCarousels();
setupTabs();
setupProductActions();
setupSwiper();
setupCountdownTimers();
populateMarquee("top-row", topBrandsCardsData);
populateMarquee("bottom-row", bottomBrandsCardsData);
