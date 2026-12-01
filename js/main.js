import "../scss/main.scss";
import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { createProductCard } from "./components/product-card.js";
import { products, productFilters } from "./data/products.js";
import {
  handleEnquirySubmit,
  populateProductOptions,
  selectEnquiryProduct,
} from "./utils/enquiry.js";

const headerRoot = document.querySelector("#site-header");
const footerRoot = document.querySelector("#site-footer");
const productGrid = document.querySelector("#product-grid");
const filterRoot = document.querySelector("#product-filters");

headerRoot.innerHTML = renderHeader();
footerRoot.innerHTML = renderFooter();

function renderFilters() {
  filterRoot.innerHTML = productFilters
    .map(
      (filter, index) => `
    <button class="filter-button ${index === 0 ? "is-active" : ""}" type="button"
      data-filter="${filter.value}" aria-pressed="${index === 0}">
      ${filter.label}
    </button>`,
    )
    .join("");
}

function renderProducts(category = "all") {
  const visibleProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);

  productGrid.innerHTML = visibleProducts.map(createProductCard).join("");
}

function setupProductFilters() {
  filterRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    filterRoot.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    renderProducts(button.dataset.filter);
  });

  productGrid.addEventListener("click", (event) => {
    const enquiryLink = event.target.closest("[data-enquire]");
    if (enquiryLink) selectEnquiryProduct(enquiryLink.dataset.enquire);
  });
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
}

function setupEnquiryForm() {
  const select = document.querySelector("#enquiry-product");
  populateProductOptions(select);
  document
    .querySelector("#enquiry-form")
    .addEventListener("submit", handleEnquirySubmit);
}

renderFilters();
renderProducts();
setupProductFilters();
setupNavigation();
setupEnquiryForm();
