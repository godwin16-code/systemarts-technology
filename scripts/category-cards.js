import { categoriesData } from "./categories.js";

// Render category cards and attach their section-specific behavior.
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

// Control carousel paging, touch swipes, and responsive page counts.
export function setupCategoriesSlider(section, getCardsPerPage = getCategoryCardsPerPage) {
    if (!section) return;
    const slider = section.querySelector(".categories-slider");
    const cards = slider && slider.querySelector(".cards");
    const dotsContainer = section.querySelector(".dots");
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
            <button class="dot ${index === currentIndex ? "active" : ""}" data-page="${index}" type="button" aria-label="Show page ${index + 1}"></button>
        `).join("");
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

function getCategoryCardsPerPage() {
    if (window.innerWidth >= 900) return 4;
    if (window.innerWidth >= 600) return 3;
    return 2;
}

// Reveal the "View All" label while a category card is being interacted with.
function setupCategoryCardHover() {
    document.querySelectorAll(".categories-slider .card").forEach((card) => {
        const text = card.querySelector("p");
        if (!text) return;

        const originalText = text.textContent;

        function showViewAll() {
            text.textContent = "View All";
            text.classList.add("view-all");
        }

        function restoreText() {
            text.textContent = originalText;
            text.classList.remove("view-all");
        }

        card.addEventListener("mouseenter", showViewAll);
        card.addEventListener("mouseleave", restoreText);
        card.addEventListener("touchstart", showViewAll);
        card.addEventListener("touchend", restoreText);
    });
}

renderCategories();
const categoryCards = document.getElementById("categoriesCards");
if (categoryCards) setupCategoriesSlider(categoryCards.closest(".categories"));
setupCategoryCardHover();
