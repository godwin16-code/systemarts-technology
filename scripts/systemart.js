// -----Get Menu Navigation -----///
const hamburgerIcon = document.getElementById("hamburger");
const navPanel = document.getElementById("script");
const closeButton = document.querySelectorAll(".navigationX button");
const overlay = document.getElementById("overlay");

// ------Get Categories Navigation ------- //
const hamburgerIconCat = document.getElementById("hamburgerCat");
const hamburgerDeskCat = document.getElementById("hamburgerDeskCat");
const navPanelCat = document.getElementById("scriptCat");
const closeButtonCat = document.querySelector(".navigationXCat button");
const overlayCat = document.getElementById("overlayCat");

// Create and display an open toggle menu function //
function togglePanel(icon, panel, overlay) {
    icon.classList.toggle("open");
    panel.classList.toggle("open");
    overlay.classList.toggle("open");
}

if (hamburgerIcon && navPanel && overlay) {
    hamburgerIcon.addEventListener("click", () => togglePanel(hamburgerIcon, navPanel, overlay));
}

if (hamburgerIconCat && navPanelCat && overlayCat) {
    hamburgerIconCat.addEventListener("click", () => togglePanel(hamburgerIconCat, navPanelCat, overlayCat));
}

if (hamburgerDeskCat && navPanelCat && overlayCat) {
    hamburgerDeskCat.addEventListener("click", () => togglePanel(hamburgerDeskCat, navPanelCat, overlayCat));
}

// Close Button Display //
function closeButtonDisplay(panel, icon, overlay, secondaryIcon = null) {
    panel.classList.remove("open");
    icon.classList.remove("open");
    if (secondaryIcon) {
        secondaryIcon.classList.remove("open");
    }
    overlay.classList.remove("open");
}

if (closeButtonCat && navPanelCat && hamburgerIconCat && overlayCat) {
    closeButtonCat.addEventListener("click", () => closeButtonDisplay(navPanelCat, hamburgerIconCat, overlayCat, hamburgerDeskCat));
}

if (closeButton && navPanel && hamburgerIcon && overlay) {
    // closeButton.addEventListener("click", () => closeButtonDisplay(navPanel, hamburgerIcon, overlay));
    closeButton.forEach(button => {
        button.addEventListener("click", () => closeButtonDisplay(navPanel, hamburgerIcon, overlay));
    });
}

// Overlay Display //
function closePanel(panel, icon, overlay, secondaryIcon = null) {
    panel.classList.remove("open");
    icon.classList.remove("open");
    if (secondaryIcon) {
        secondaryIcon.classList.remove("open");
    }
    overlay.classList.remove("open");
}

if (overlay && navPanel && hamburgerIcon) {
    overlay.addEventListener("click", () => closePanel(navPanel, hamburgerIcon, overlay));
}

if (overlayCat && navPanelCat && hamburgerIconCat) {
    overlayCat.addEventListener("click", () => closePanel(navPanelCat, hamburgerIconCat, overlayCat, hamburgerDeskCat));
}

// -----Product action icons ----- //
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

function addProductActionIcons() {
    document.querySelectorAll('.product-card').forEach((card) => {
        if (card.querySelector('.product-icons')) {
            return;
        }

        card.insertAdjacentHTML('afterbegin', productIconMarkup);
    });
}

document.addEventListener('click', (event) => {
    const loveButton = event.target.closest('.product-action-btn[data-action="love"]');

    if (loveButton) {
        loveButton.classList.toggle('active');
    }
});

addProductActionIcons();

const productCardsData = {
    Gadgets: [
        {
            brand: "LG",
            title: "Smart LED TV 4A PRO 80 CM (32) HD Android",
            image: "systemart-asssets/images/productCard/samsung-smart-tv.webp",
            alt: "TV",
            price: "$267.95",
            rating: 5,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "Dell",
            title: "4K Full HDR Samsung Smart TV",
            image: "systemart-asssets/images/productCard/smart-led-tv.webp",
            alt: "TV",
            price: "$214.95",
            rating: 3,
            buttonLabel: "SOLD OUT",
            isSoldOut: true
        },
        {
            brand: "Apple",
            title: "Apple Ipad Pro 12.9-inch, Wifi +...",
            image: "systemart-asssets/images/productCard/apple-ipad-pro.webp",
            alt: "ipad",
            price: "$133.95",
            rating: 4,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "Dell",
            title: "DELL Inspiron Core i5 11th Gen Inspiro...",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "dell",
            price: "$178.85",
            rating: 1,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
         {
            brand: "Dell",
            title: "DELL Inspiron Core i5 11th Gen Inspiro...",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "dell",
            price: "$178.85",
            rating: 1,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
         {
            brand: "Dell",
            title: "DELL Inspiron Core i5 11th Gen Inspiro...",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "dell",
            price: "$178.85",
            rating: 1,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
         {
            brand: "Dell",
            title: "DELL Inspiron Core i5 11th Gen Inspiro...",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "dell",
            price: "$178.85",
            rating: 1,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
         {
            brand: "Dell",
            title: "DELL Inspiron Core i5 11th Gen Inspiro...",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "dell",
            price: "$178.85",
            rating: 1,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        }
        
    ],
    Accessories: [
        {
            brand: "Oraimo",
            title: "Google Pixel Buds, Pixelbook Go, Nes...",
            image: "systemart-asssets/images/productCard/google-pixels-buds.webp",
            alt: "BUDS",
            price: "$80.95",
            rating: 3,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "HP",
            title: "HP Spectre x360 2-in-1 Laptop 16-...",
            image: "systemart-asssets/images/productCard/hp-spectre-x360.webp",
            alt: "HP",
            price: "$196.95",
            rating: 0,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "Samsung",
            title: "Longitech M187 Wireless Blue Mini...",
            image: "systemart-asssets/images/productCard/longitech-m187-mouse.webp",
            alt: "Mouse",
            price: "$214.95",
            rating: 5,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "Apple",
            title: "Macbook Air M1 Apple 13\" Retina...",
            image: "systemart-asssets/images/productCard/mackbook-air.webp",
            alt: "macbook",
            price: "$160.95",
            rating: 4,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        }
    ],
    "Smart Phones": [
        {
            brand: "Apple",
            title: "iPhone 15 Pro Max 256GB",
            image: "systemart-asssets/images/productCard/apple-ipad-pro.webp",
            alt: "iphone",
            price: "$1,199.00",
            rating: 5,
            buttonLabel: "BUY NOW",
            isSoldOut: false
        },
        {
            brand: "Samsung",
            title: "Galaxy S24 Ultra 512GB",
            image: "systemart-asssets/images/productCard/samsung-smart-tv.webp",
            alt: "samsung phone",
            price: "$1,049.00",
            rating: 4,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "Google",
            title: "Pixel 8 Pro 128GB",
            image: "systemart-asssets/images/productCard/google-pixels-buds.webp",
            alt: "google phone",
            price: "$799.00",
            rating: 4,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        },
        {
            brand: "OnePlus",
            title: "OnePlus 12R 256GB",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "oneplus phone",
            price: "$649.00",
            rating: 3,
            buttonLabel: "OPTIONS",
            isSoldOut: false
        }
    ]
};

let activeTab = "Gadgets";

function renderProductCards() {
    const wrapper = document.querySelector('.productSwiper .swiper-wrapper');

    if (!wrapper) return;

    wrapper.innerHTML = (productCardsData[activeTab] || []).map((product) => `
        <div class="swiper-slide">
            <div class="product-card">
                ${product.isSoldOut ? '<p class="sold-out">Sold Out</p>' : ''}
                <img src="${product.image}" alt="${product.alt}">
                <h4>${product.brand}</h4>
                <p>${product.title}</p>
                <div class="rating">
                    ${Array.from({ length: 5 }, (_, index) => `
                        <svg class="star ${index < product.rating ? 'filled' : ''}" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.54 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                    `).join('')}
                </div>
                <div class="price">${product.price}</div>
                <button>${product.buttonLabel}</button>
            </div>
        </div>
    `).join('');

    addProductActionIcons();
}

const tabButtons = document.querySelectorAll('.tabs button');

tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
        tabButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        activeTab = button.textContent.trim();
        renderProductCards();
    });
});

renderProductCards();

// -----Hero Slider ----- //

const track = document.querySelector(".hero-track");
const slides = track ? Array.from(track.querySelectorAll(".slide")) : [];

let current = 0;

function showSlides(index) {
    if (!track || slides.length === 0) return;

    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;

    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === current);
    });
}

if (slides.length > 1) {
    setInterval(() => {
        showSlides(current + 1);
    }, 6000);
}

showSlides(0);

// Categories Product //

const slider = document.querySelector(".categories-slider");
const cards = document.getElementById("categoriesCards");
const dotsContainer = document.querySelector(".dots");

const categoriesData = [
    { image: "systemart-asssets/images/cat-1.avif", alt: "Apple-Ipad", title: "Apple Ipad", items: "5 Items" },
    { image: "systemart-asssets/images/cat-2.avif", alt: "Smart Speaker", title: "Smart Speaker", items: "7 Items" },
    { image: "systemart-asssets/images/cat-3.avif", alt: "Game Console", title: "Game Console", items: "5 Items" },
    { image: "systemart-asssets/images/cat-4.webp", alt: "Pro Air pods", title: "Pro Air Pods", items: "9 Items" },
    { image: "systemart-asssets/images/cat-5.avif", alt: "Smart Watch", title: "Smart Watch", items: "12 Items" },
    { image: "systemart-asssets/images/cat-6.webp", alt: "Gear Camera", title: "Gear 360 Camera", items: "8 Items" },
    { image: "systemart-asssets/images/cat-7.avif", alt: "Headphone", title: "Headphone", items: "3 Items" },
    { image: "systemart-asssets/images/cat-8.avif", alt: "Gaming Mouse", title: "Gaming Mouse", items: "4 Items" }
];

function renderCategories() {
    if (!cards) return;

    cards.innerHTML = categoriesData.map((category) => `
        <div class="card">
            <img src="${category.image}" alt="${category.alt}">
            <h3>${category.title}</h3>
            <p>(${category.items})</p>
        </div>
    `).join('');
}

renderCategories();

const card = document.querySelectorAll(".card");

// Function to get cards per page based on screen width
function getCardsPerPage() {
    const width = window.innerWidth;
    if (width >= 900) {
        return 4;
    } else if (width >= 600) {
        return 3;
    } else {
        return 2;
    }
}

let cardsPerPage = getCardsPerPage();
let totalPages = Math.ceil(card.length / cardsPerPage);

let currentIndex = 0;

// Create dots automatically
for(let i = 0; i < totalPages; i++){

    const dot = document.createElement("span");

    dot.classList.add("dot");

    if(i === 0){
        dot.classList.add("active");
    }

    dotsContainer.appendChild(dot);

}

// Update slider
function updateSlider(){
    const currentDots = document.querySelectorAll(".dot");
    
    cards.style.transform = `translateX(-${currentIndex * 100}%)`;

    currentDots.forEach(dot=>{
        dot.classList.remove("active");
    });

    if(currentDots[currentIndex]) {
        currentDots[currentIndex].classList.add("active");
    }
}

// Function to attach dot event listeners
function attachDotListeners() {
    const currentDots = document.querySelectorAll(".dot");
    
    currentDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            currentIndex = index;
            updateSlider();
        });
    });
}

// Click dots - Initial setup
attachDotListeners();

// Swipe Support
let startX = 0;
let endX = 0;

slider.addEventListener("touchstart",(e)=>{

    startX = e.touches[0].clientX;

});

slider.addEventListener("touchend",(e)=>{

    endX = e.changedTouches[0].clientX;

    const distance = startX - endX;

    // Swipe Left
    if(distance > 50){

        if(currentIndex < totalPages - 1){

            currentIndex++;

            updateSlider();

        }

    }

    // Swipe Right
    else if(distance < -50){

        if(currentIndex > 0){

            currentIndex--;

            updateSlider();

        }

    }

});

// Handle window resize for responsive categories
window.addEventListener('resize', () => {
    const newCardsPerPage = getCardsPerPage();
    if (newCardsPerPage !== cardsPerPage) {
        cardsPerPage = newCardsPerPage;
        totalPages = Math.ceil(card.length / cardsPerPage);
        currentIndex = 0;
        
        // Clear existing dots
        dotsContainer.innerHTML = '';
        
        // Recreate dots for new page count
        for(let i = 0; i < totalPages; i++){
            const dot = document.createElement("span");
            dot.classList.add("dot");
            if(i === 0){
                dot.classList.add("active");
            }
            dotsContainer.appendChild(dot);
        }
        
        // Reattach dot event listeners
        attachDotListeners();
        
        updateSlider();
    }
});

// View All //
const viewCard = document.querySelectorAll(".card");

viewCard.forEach(card => {
    const text = card.querySelector("p");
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

const bottomHeader = document.querySelector(".bottom-header");

// Distance from the top of the page
const stickyPoint = bottomHeader.offsetTop;

window.addEventListener("scroll", () => {

    if (window.scrollY >= stickyPoint) {
        bottomHeader.classList.add("sticky");
    } else {
        bottomHeader.classList.remove("sticky");
    }

});

const menuPages = document.querySelectorAll(".menu-page");

const submenuButtons = document.querySelectorAll(".has-submenu");

const backButtons = document.querySelectorAll(".back");

// Open Submenu
submenuButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        menuPages.forEach(page=>{

            page.classList.remove("active");

        });

        document
        .getElementById(button.dataset.target)
        .classList.add("active");

    });

});

// Back Button
backButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        menuPages.forEach(page=>{

            page.classList.remove("active");

        });

        document
        .getElementById(button.dataset.back)
        .classList.add("active");

    });

});

// Currency Options //
// Select all dropdowns
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {

    const button = dropdown.querySelector(".menu-btn");
    const menu = dropdown.querySelector(".dropdown-menu");
    const chevron = dropdown.querySelector(".chevron");

    button.addEventListener("click", (e) => {

        e.stopPropagation();

        // Close all other dropdowns
        dropdowns.forEach(item => {

            if (item !== dropdown) {
                item.querySelector(".dropdown-menu").classList.remove("show");
                item.querySelector(".chevron").classList.remove("rotate");
            }

        });

        // Toggle current dropdown
        menu.classList.toggle("show");
        chevron.classList.toggle("rotate");

    });

});

// Close all dropdowns when clicking anywhere outside
document.addEventListener("click", () => {

    dropdowns.forEach(dropdown => {

        dropdown.querySelector(".dropdown-menu").classList.remove("show");
        dropdown.querySelector(".chevron").classList.remove("rotate");

    });

});

const swiper = new Swiper(".productSwiper",{

    slidesPerView:2,

    spaceBetween:20,
    grabCursor: true,

    navigation: {
        nextEl: ".product-next",
        prevEl: ".product-prev"
    },

    breakpoints:{
        300: {
            slidesPerView:2.09
        },

        600:{
            slidesPerView:3
        },

        768: {
            slidesPerView:4
        },

        1024:{
            slidesPerView:5.06
        },

        1400:{
            slidesPerView:6
        }

    }

});