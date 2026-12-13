// Navigation panel toggles and overlay behavior.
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

// Automatically advance the homepage hero slides.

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

// Keep the bottom navigation visible after scrolling past its original position.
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

// Open and return between pages in the multi-level navigation menu.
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

// Currency and language dropdown behavior.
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

