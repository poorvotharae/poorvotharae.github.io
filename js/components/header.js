import markUrl from "../../assets/images/poorvothara-mark.webp";

export function renderHeader() {
  return `
    <header class="site-header">
      <a class="site-brand" href="#home" aria-label="Poorvothara Enterprises home">
        <img src="${markUrl}" alt="" class="site-brand__mark" />
        <span class="site-brand__text">POORVOTHARA<small>ENTERPRISES</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="primary-navigation">
        <span></span><span></span><span></span>
      </button>
      <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
        <a href="#home">Home</a><a href="#products">Products</a><a href="#about">About us</a><a href="#team">Our team</a><a href="#contact">Contact</a>
      </nav>
      <a class="header-contact" href="tel:+917975903611"><span aria-hidden="true">☎</span> 7975903611</a>
    </header>`;
}
