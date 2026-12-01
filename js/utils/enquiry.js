import { products } from "../data/products.js";

export function populateProductOptions(selectElement) {
  const options = products
    .map(({ name }) => `<option value="${name}">${name}</option>`)
    .join("");
  selectElement.insertAdjacentHTML("beforeend", options);
}

export function selectEnquiryProduct(productId) {
  const product = products.find(({ id }) => id === productId);
  if (!product) return;

  const select = document.querySelector("#enquiry-product");
  const message = document.querySelector("#enquiry-message");
  select.value = product.name;
  message.value = `I would like to know more about ${product.name}.`;
}

export function handleEnquirySubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const subject = encodeURIComponent(
    `Product enquiry – ${values.get("product") || "Poorvothara Enterprises"}`,
  );
  const body = encodeURIComponent(
    [
      `Name: ${values.get("name")}`,
      `Phone: ${values.get("phone")}`,
      `Email: ${values.get("email") || "Not provided"}`,
      `Product / service: ${values.get("product") || "Not selected"}`,
      "",
      "Message:",
      values.get("message") || "Please contact me.",
    ].join("\n"),
  );

  window.location.href = `mailto:poorvotharaenterprises67@gmail.com?subject=${subject}&body=${body}`;
}
