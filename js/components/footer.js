import logoUrl from "../../assets/images/poorvothara-logo-full.webp";

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="site-footer__main">
        <a href="#home" class="site-footer__logo"><img src="${logoUrl}" alt="Poorvothara Enterprises – UPVC Window & Interior" /></a>
        <p>Transforming spaces. Building dreams. Creating lasting value.</p>
        <a class="site-footer__phone" href="tel:+917975903611">Call us: 7975903611</a>
      </div>
      <div class="site-footer__bottom">
        <span>© ${new Date().getFullYear()} Poorvothara Enterprises. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>`;
}
