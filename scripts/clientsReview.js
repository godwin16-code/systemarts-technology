import { setupCategoriesSlider } from "./category-cards.js";

const clientsReview = [
    {
    quote: "“Excellent product, worth every penny.”",
    body: "There are many variations of passages lorem Ipsum of but the majority habesuffered alteration in some form.",
    name: "Luies Charls",
    role: "CEO",
    avatar: "systemart-asssets/images/user-3_1.avif"
  },
  {
    quote: "“Reliable product, consistently delivers.”",
    body: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here.",
    name: "Stefanie Rashford",
    role: "Founder",
    avatar: "systemart-asssets/images/user-3_1.avif"
  },
  {
    quote: "“Excellent product, worth every penny.”",
    body: "There are many variations of passages lorem Ipsum of but the majority habesuffered alteration in some form.",
    name: "Luies Charls",
    role: "CEO",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Reliable product, consistently delivers.”",
    body: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here.",
    name: "Stefanie Rashford",
    role: "Founder",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Excellent product, worth every penny.”",
    body: "There are many variations of passages lorem Ipsum of but the majority habesuffered alteration in some form.",
    name: "Luies Charls",
    role: "CEO",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Reliable product, consistently delivers.”",
    body: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here.",
    name: "Stefanie Rashford",
    role: "Founder",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Excellent product, worth every penny.”",
    body: "There are many variations of passages lorem Ipsum of but the majority habesuffered alteration in some form.",
    name: "Luies Charls",
    role: "CEO",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Reliable product, consistently delivers.”",
    body: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here.",
    name: "Stefanie Rashford",
    role: "Founder",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Excellent product, worth every penny.”",
    body: "There are many variations of passages lorem Ipsum of but the majority habesuffered alteration in some form.",
    name: "Luies Charls",
    role: "CEO",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  },
  {
    quote: "“Reliable product, consistently delivers.”",
    body: "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here.",
    name: "Stefanie Rashford",
    role: "Founder",
    avatar: "systemart-asssets/images/user-3_1.avif" // Replace with actual image path
  }
]

function renderClientsReview() {
    const cards = document.getElementById("clientsReview");
    if (!cards) return;

    cards.innerHTML = clientsReview.map((reviews) =>`
    <article class="review-card">
        <h3 class="quote">${reviews.quote}</h3>
        <p class="body">${reviews.body}</p>
        <div class="author">
            <img src="${reviews.avatar}" alt="${reviews.name}" class="avatar"/>
            <div class="author-info">
                <span class="name">${reviews.name}</span>
                <span class="role">${reviews.role}</span>
            </div>
        </div>
    </article>`
    )
    .join("");
};

renderClientsReview();
setupCategoriesSlider(
    document.querySelector("#clientsReview").closest(".categories"),
    () => window.innerWidth >= 850 ? 3 : 1
);