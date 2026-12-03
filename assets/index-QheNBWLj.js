(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const u="/assets/poorvothara-mark-O8VY2n2A.webp";function p(){return`
    <header class="site-header">
      <a class="site-brand" href="#home" aria-label="Poorvothara Enterprises home">
        <img src="${u}" alt="" class="site-brand__mark" />
        <span class="site-brand__text">POORVOTHARA<small>ENTERPRISES</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="primary-navigation">
        <span></span><span></span><span></span>
      </button>
      <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
        <a href="#home">Home</a><a href="#products">Products</a><a href="#about">About us</a><a href="#team">Our team</a><a href="#contact">Contact</a>
      </nav>
      <a class="header-contact" href="tel:+917975903611"><span aria-hidden="true">☎</span> +91 7975903611</a>
    </header>`}const m="/assets/poorvothara-logo-full-BEspTmEL.webp";function g(){return`
    <footer class="site-footer">
      <div class="site-footer__main">
        <a href="#home" class="site-footer__logo"><img src="${m}" alt="Poorvothara Enterprises – UPVC Window & Interior" /></a>
        <p>Transforming spaces. Building dreams. Creating lasting value.</p>
        <a class="site-footer__phone" href="tel:+917975903611">Call us: +91 7975903611</a>
      </div>
      <div class="site-footer__bottom">
        <span>© ${new Date().getFullYear()} Poorvothara Enterprises. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>`}function f(e){return`
    <article class="product-card">
      <a class="product-card__image-link" href="#contact" data-enquire="${e.id}" aria-label="Enquire about ${e.name}">
        <img class="product-card__image" src="${e.image}" alt="${e.alt}" loading="lazy" />
        <span class="product-card__arrow" aria-hidden="true">↗</span>
      </a>
      <div class="product-card__body">
        <p class="product-card__category">${e.category}</p>
        <h3>${e.name}</h3>
        <p>${e.application}</p>
      </div>
    </article>`}const n=[{id:"upvc-windows",name:"UPVC Casement Windows",category:"upvc",application:"Homes, apartments and offices",image:"/images/products/upvc-windows.png",alt:"White uPVC sliding window with security grille in an Indian apartment"},{id:"upvc-doors",name:"UPVC Casement Doors",category:"upvc",application:"Balcony doors",image:"/images/products/upvc-doors.png",alt:"White framed glazed uPVC door at a contemporary Indian home entrance"},{id:"upvc-sliding-doors",name:"UPVC Sliding Doors",category:"upvc",application:"Balconies and patios",image:"/images/products/upvc-sliding-doors.webp",alt:"White uPVC sliding balcony door overlooking neighbouring apartment buildings"},{id:"upvc-bathroom-doors",name:"UPVC Bathroom Doors",category:"upvc",application:"Bathrooms and toilets",image:"/images/products/upvc-bathroom-doors.webp",alt:"Wood-finish uPVC bathroom door in a tiled Indian bathroom"},{id:"upvc-partitions",name:"UPVC Partitions",category:"upvc",application:"Office and commercial spaces",image:"/images/products/upvc-partitions.webp",alt:"Framed glass office partition creating separate work areas"},{id:"upvc-kitchen-cabinets",name:"UPVC Kitchen Cabinets",category:"interiors",application:"Modular kitchen solutions",image:"/images/products/upvc-kitchen-cabinets.webp",alt:"Indian-style modular kitchen with light blue cabinets, tiled backsplash and gas hob"},{id:"upvc-wall-panels",name:"UPVC Wall Panels",category:"interiors",application:"Interior decoration",image:"/images/products/upvc-wall-panels.webp",alt:"Decorative vertical wall panels behind a television in a modern Indian living room"},{id:"upvc-ceiling-panels",name:"UPVC Ceiling Panels",category:"interiors",application:"False ceilings",image:"/images/products/upvc-ceiling-panels.webp",alt:"White PVC ceiling panels with recessed lights and ceiling fan"},{id:"upvc-wardrobes",name:"UPVC Wardrobes",category:"interiors",application:"Bedroom storage",image:"/images/products/upvc-wardrobes.webp",alt:"Floor-to-ceiling fitted wardrobe in a bedroom with tiled flooring"},{id:"wpc-room-doors",name:"WPC Room Doors",category:"wpc",application:"Interior room doors",image:"/images/products/wpc-room-doors.webp",alt:"Wood-grain finish WPC interior room door"},{id:"wpc-bathroom-doors",name:"WPC Bathroom Doors",category:"wpc",application:"Bathroom and toilet doors",image:"/images/products/wpc-bathroom-doors.webp",alt:"White WPC bathroom door installed in a tiled bathroom"},{id:"metal-doors",name:"Metal Doors",category:"metal",application:"Residential and project requirements",image:"/images/products/metal-doors.png",alt:"Dark metal main entrance door with vertical stainless-steel detailing at an Indian home"}],h=[{label:"All products",value:"all"},{label:"UPVC products",value:"upvc"},{label:"WPC doors",value:"wpc"},{label:"Metal doors",value:"metal"},{label:"Interiors",value:"interiors"}];function v(e){const t=n.map(({name:a})=>`<option value="${a}">${a}</option>`).join("");e.insertAdjacentHTML("beforeend",t)}function b(e){const t=n.find(({id:o})=>o===e);if(!t)return;const a=document.querySelector("#enquiry-product"),i=document.querySelector("#enquiry-message");a.value=t.name,i.value=`I would like to know more about ${t.name}.`}function y(e){e.preventDefault();const t=e.currentTarget;if(!t.reportValidity())return;const a=new FormData(t),i=encodeURIComponent(`Product enquiry – ${a.get("product")||"Poorvothara Enterprises"}`),o=encodeURIComponent([`Name: ${a.get("name")}`,`Phone: ${a.get("phone")}`,`Email: ${a.get("email")||"Not provided"}`,`Product / service: ${a.get("product")||"Not selected"}`,"","Message:",a.get("message")||"Please contact me."].join(`
`));window.location.href=`mailto:poorvotharaenterprises67@gmail.com?subject=${i}&body=${o}`}const w=document.querySelector("#site-header"),P=document.querySelector("#site-footer"),l=document.querySelector("#product-grid"),c=document.querySelector("#product-filters");w.innerHTML=p();P.innerHTML=g();function C(){c.innerHTML=h.map((e,t)=>`
    <button class="filter-button ${t===0?"is-active":""}" type="button"
      data-filter="${e.value}" aria-pressed="${t===0}">
      ${e.label}
    </button>`).join("")}function d(e="all"){const t=e==="all"?n:n.filter(a=>a.category===e);l.innerHTML=t.map(f).join("")}function q(){c.addEventListener("click",e=>{const t=e.target.closest("[data-filter]");t&&(c.querySelectorAll(".filter-button").forEach(a=>{const i=a===t;a.classList.toggle("is-active",i),a.setAttribute("aria-pressed",String(i))}),d(t.dataset.filter))}),l.addEventListener("click",e=>{const t=e.target.closest("[data-enquire]");t&&b(t.dataset.enquire)})}function $(){const e=document.querySelector(".menu-toggle"),t=document.querySelector(".primary-nav");e.addEventListener("click",()=>{const a=t.classList.toggle("is-open");e.setAttribute("aria-expanded",String(a))}),t.addEventListener("click",a=>{a.target.closest("a")&&(t.classList.remove("is-open"),e.setAttribute("aria-expanded","false"))})}function _(){const e=document.querySelector("#enquiry-product");v(e),document.querySelector("#enquiry-form").addEventListener("submit",y)}C();d();q();$();_();
