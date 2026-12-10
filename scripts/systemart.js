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
const cards = document.querySelector(".cards");
const card = document.querySelectorAll(".card");
const dotsContainer = document.querySelector(".dots");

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