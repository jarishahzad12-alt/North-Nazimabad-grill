// script.js — DOM manipulation, filtering, and form validation
const menuItems = [
  { name: "Malai Boti", category: "grill", price: "PKR 1,450", desc: "Creamy chicken skewers with garlic dip." },
  { name: "Chapli Kebab", category: "grill", price: "PKR 1,150", desc: "Pan-seared spiced beef patties with pomegranate." },
  { name: "Garlic Butter Naan", category: "sides", price: "PKR 180", desc: "Clay-oven flatbread brushed with herbs." },
  { name: "Mint Raita & Salad", category: "sides", price: "PKR 320", desc: "Chilled yogurt dip with crisp cucumber." }
];

const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function renderMenu(category) {
  const items = category === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === category);

  menuGrid.innerHTML = items.map((item) => `
    <article class="card">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <span class="price">${item.price}</span>
    </article>
  `).join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  formStatus.style.display = "block";
  if (!name || !emailValid || message.length < 10) {
    formStatus.style.backgroundColor = "#fee2e2";
    formStatus.style.color = "#991b1b";
    formStatus.textContent = "Please enter your name, a valid email, and a message (at least 10 characters).";
    return;
  }

  formStatus.style.backgroundColor = "#dcfce7";
  formStatus.style.color = "#166534";
  formStatus.textContent = `Thanks, ${name}. Your inquiry has been validated locally.`;
  contactForm.reset();
});

renderMenu("all");