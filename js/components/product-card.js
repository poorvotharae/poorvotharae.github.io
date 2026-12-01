export function createProductCard(product) {
  return `
    <article class="product-card">
      <a class="product-card__image-link" href="#contact" data-enquire="${product.id}" aria-label="Enquire about ${product.name}">
        <img class="product-card__image" src="${product.image}" alt="${product.alt}" loading="lazy" />
        <span class="product-card__arrow" aria-hidden="true">↗</span>
      </a>
      <div class="product-card__body">
        <p class="product-card__category">${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.application}</p>
      </div>
    </article>`;
}
