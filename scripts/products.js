// Product-card details grouped by the category tabs.
export const productCardsData = {
    // Gadgets tab.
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
            isSoldOut: false,
            countdownDays: 30
        },
        {
            brand: "Dell",
            title: "DELL Inspiron Core i5 11th Gen Inspiro...",
            image: "systemart-asssets/images/productCard/dell-inspiron-corei5.webp",
            alt: "dell",
            price: "$178.85",
            rating: 1,
            buttonLabel: "OPTIONS",
            isSoldOut: false,
            countdownDays: 20
        }
    ],
    // Accessories tab.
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
    // Smart Phones tab.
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

// Keep these section inventories independent from the category-tab selection.
export const featuredProductCardsData = productCardsData.Gadgets.map((product) => ({ ...product }));
export const dealsProductCardsData = productCardsData.Gadgets.map((product) => ({ ...product }));
