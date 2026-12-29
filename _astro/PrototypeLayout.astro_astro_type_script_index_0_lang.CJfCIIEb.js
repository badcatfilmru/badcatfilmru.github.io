var e=document.body,t=e.dataset.prefix||``,n=e.dataset.variant||`current`,r=document.getElementById(`search-index`),i=r?JSON.parse(r.textContent||`[]`):[],a=new Map(i.map(e=>[e.slug,e])),o={cart:`ntli_${n}_cart`,wish:`ntli_${n}_wishlist`},s=d(o.cart),c=d(o.wish),l=!1,u=null;function d(e){try{let t=JSON.parse(localStorage.getItem(e)||`[]`);return Array.isArray(t)?t:[]}catch{return[]}}function f(e,t){localStorage.setItem(e,JSON.stringify(t))}function p(e=``){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function m(e){return new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:0}).format(Number(e)||0)+` ₽`}function h(e){return`${t}/product/${e}/`}function g(e){let t=document.getElementById(`toast`);t&&(t.textContent=e,t.classList.add(`is-visible`),window.clearTimeout(g._timer),g._timer=window.setTimeout(()=>t.classList.remove(`is-visible`),2200))}function _(){document.querySelectorAll(`[data-cart-count]`).forEach(e=>{e.textContent=String(s.length),e.classList.toggle(`is-visible`,s.length>0)}),document.querySelectorAll(`[data-wishlist-count]`).forEach(e=>{e.textContent=String(c.length),e.classList.toggle(`is-visible`,c.length>0)}),document.querySelectorAll(`[data-wishlist]`).forEach(e=>{let t=e.dataset.wishlist,n=c.includes(t);e.classList.toggle(`is-active`,n),e.setAttribute(`aria-pressed`,n?`true`:`false`);let r=e.querySelector(`use`);r&&r.setAttribute(`href`,n?`#i-heart-fill`:`#i-heart`)})}function v(){let e=document.querySelector(`[data-cart-body]`),n=document.querySelector(`[data-cart-foot]`);if(!e||!n)return;let r=s.map(e=>a.get(e)).filter(Boolean);if(u){e.innerHTML=`
      <div class="checkout-success">
        <svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>
        <h3>Заказ оформлен</h3>
        <p>${p(u)}</p>
        <p class="checkout-demo">Это прототип: заказ не отправлен в CRM.</p>
        <button class="btn btn--primary btn--wide" type="button" data-close-drawer>Продолжить покупки</button>
      </div>`,n.innerHTML=``;return}if(!r.length){e.innerHTML=`
      <div class="drawer-empty">
        <svg class="icon" aria-hidden="true"><use href="#i-bag"></use></svg>
        <p>Корзина пока пуста</p>
        <span>Загляните в каталог: там 166 украшений в единственном экземпляре.</span>
        <a class="btn btn--outline" href="${t}/catalog/">Перейти в каталог</a>
      </div>`,n.innerHTML=``;return}let i=r.reduce((e,t)=>e+t.price,0);e.innerHTML=`
    <div class="cart-items">
      ${r.map(e=>`
        <div class="cart-item">
          <a class="cart-item__img" href="${h(e.slug)}">
            ${e.image?`<img src="${e.image}" alt="${p(e.name)}" loading="lazy" />`:``}
          </a>
          <div class="cart-item__info">
            <a class="cart-item__title" href="${h(e.slug)}">${p(e.name)}</a>
            <span class="cart-item__meta">${p(e.category)} · 1 шт.</span>
            <span class="cart-item__price">${m(e.price)}</span>
          </div>
          <button class="cart-item__remove" type="button" data-remove-cart="${e.slug}" aria-label="Удалить из корзины">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
        </div>`).join(``)}
    </div>`,n.innerHTML=l?`
      <div class="cart-summary"><span>Итого</span><strong>${m(i)}</strong></div>
      <form class="checkout-form" data-checkout-form novalidate>
        <div class="form-row">
          <label class="form-field"><span>Имя *</span><input name="name" autocomplete="name" required /></label>
          <label class="form-field"><span>Телефон *</span><input name="phone" type="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required /></label>
        </div>
        <label class="form-field"><span>Email</span><input name="email" type="email" autocomplete="email" /></label>
        <fieldset class="delivery-field">
          <legend>Доставка</legend>
          <label class="radio-line"><input type="radio" name="delivery" value="courier" checked /><span>Курьером СДЭК до двери</span></label>
          <label class="radio-line"><input type="radio" name="delivery" value="pickup" /><span>В пункт выдачи СДЭК</span></label>
        </fieldset>
        <div class="form-row">
          <label class="form-field"><span>Город *</span><input name="city" autocomplete="address-level2" required /></label>
          <label class="form-field"><span data-address-label>Адрес доставки *</span><input name="address" autocomplete="street-address" required /></label>
        </div>
        <label class="form-field"><span>Комментарий</span><textarea name="comment" rows="2"></textarea></label>
        <p class="checkout-note">Оплата при получении: наличными или картой курьеру СДЭК или в пункте выдачи. Доставка бесплатная.</p>
        <label class="checkbox-line"><input type="checkbox" name="consent" required /><span>Согласен на обработку персональных данных</span></label>
        <p class="form-error" data-form-error hidden>Заполните обязательные поля и отметьте согласие.</p>
        <button class="btn btn--primary btn--wide" type="submit">Подтвердить заказ</button>
        <button class="btn btn--text" type="button" data-checkout-close>Назад к корзине</button>
      </form>`:`
      <div class="cart-summary"><span>Итого</span><strong>${m(i)}</strong></div>
      <p class="cart-delivery-note">Доставка СДЭК бесплатная. Оплата при получении.</p>
      <button class="btn btn--primary btn--wide" type="button" data-checkout-open>Оформить заказ</button>`}function y(){let e=document.querySelector(`[data-wishlist-body]`);if(!e)return;let n=c.map(e=>a.get(e)).filter(Boolean);e.innerHTML=n.length?`
    <div class="cart-items">
      ${n.map(e=>`
        <div class="cart-item">
          <a class="cart-item__img" href="${h(e.slug)}">
            ${e.image?`<img src="${e.image}" alt="${p(e.name)}" loading="lazy" />`:``}
          </a>
          <div class="cart-item__info">
            <a class="cart-item__title" href="${h(e.slug)}">${p(e.name)}</a>
            <span class="cart-item__price">${m(e.price)}</span>
            <button class="link-btn" type="button" data-move-to-cart="${e.slug}">В корзину</button>
          </div>
          <button class="cart-item__remove" type="button" data-remove-wish="${e.slug}" aria-label="Удалить из избранного">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
        </div>`).join(``)}
    </div>`:`
      <div class="drawer-empty">
        <svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg>
        <p>В избранном пока пусто</p>
        <span>Нажимайте на сердечко у украшения, чтобы вернуться к нему позже.</span>
        <a class="btn btn--outline" href="${t}/catalog/">Перейти в каталог</a>
      </div>`}function b(){_(),v(),y()}function x(e){w(!1),document.querySelectorAll(`.drawer`).forEach(e=>e.classList.remove(`is-open`));let t=document.getElementById(`${e}-drawer`),n=document.querySelector(`[data-overlay]`);t&&(t.classList.add(`is-open`),t.setAttribute(`aria-hidden`,`false`),n&&(n.hidden=!1),document.body.classList.add(`is-locked`))}function S(){document.querySelectorAll(`.drawer`).forEach(e=>{e.classList.remove(`is-open`),e.setAttribute(`aria-hidden`,`true`)});let e=document.querySelector(`[data-overlay]`);e&&(e.hidden=!0),w(!1),l=!1,u=null,document.body.classList.remove(`is-locked`)}function C(e){let t=document.querySelector(`[data-search-results]`);if(!t)return;let n=(e||``).trim().toLowerCase(),r;if(!n)r=i.filter(e=>e.top).slice(0,6);else{let e=n.split(/\s+/).filter(Boolean);r=i.filter(t=>{let n=`${t.name} ${t.category} ${t.stones.join(` `)} ${t.sku}`.toLowerCase();return e.every(e=>n.includes(e))}).slice(0,12)}t.innerHTML=r.length?`
    ${n?``:`<p class="search-label">Популярное</p>`}
    <div class="search-list">
      ${r.map(e=>`
        <a class="search-item" href="${h(e.slug)}">
          <span class="search-item__img">${e.image?`<img src="${e.image}" alt="" loading="lazy" />`:``}</span>
          <span class="search-item__info">
            <span class="search-item__name">${p(e.name)}</span>
            <span class="search-item__meta">${p(e.category)}${e.stones.length?` · `+p(e.stones.join(`, `)):``}</span>
          </span>
          <span class="search-item__price">${m(e.price)}</span>
        </a>`).join(``)}
    </div>`:`<p class="search-empty">Ничего не нашли. Попробуйте «серьги», «жемчуг», «браслет» или название камня.</p>`}function w(e=!0){let t=document.getElementById(`search-modal`);if(!t)return;t.classList.remove(`is-open`),t.setAttribute(`aria-hidden`,`true`);let n=document.querySelector(`[data-search-input]`);n&&(n.value=``),e&&document.body.classList.remove(`is-locked`)}function T(){b(),function(){let e=document.querySelector(`[data-catalog]`);if(!e)return;let t=e.querySelector(`[data-catalog-grid]`),n=[...t.querySelectorAll(`[data-product-card]`)],r=[...e.querySelectorAll(`[data-filter-stone]`)],i=e.querySelector(`[data-sort]`),a=e.querySelector(`[data-catalog-count]`),o=e.querySelector(`[data-catalog-empty]`),s=e.querySelector(`[data-load-more]`),c=e.querySelector(`[data-catalog-progress]`),l=Number(t.dataset.pageSize)||12,u=new URLSearchParams(window.location.search),d=u.get(`stone`)||``,f=u.get(`sort`)||`default`,p=l;function m(){let e=new URLSearchParams;d&&e.set(`stone`,d),f&&f!=="default"&&e.set(`sort`,f);let t=e.toString(),n=`${window.location.pathname}${t?`?${t}`:``}`;window.history.replaceState(null,``,n)}function h(e=!0){e&&(p=l);let r=function(e){let n=[...e];return f===`price-asc`?n.sort((e,t)=>Number(e.dataset.price)-Number(t.dataset.price)):f===`price-desc`?n.sort((e,t)=>Number(t.dataset.price)-Number(e.dataset.price)):f===`new`?n.sort((e,t)=>Number(t.dataset.index)-Number(e.dataset.index)):n.sort((e,t)=>Number(e.dataset.index)-Number(t.dataset.index)),n.forEach(e=>t.appendChild(e)),n}(n),i=r.filter(e=>!d||(e.dataset.stones||``).split(`,`).includes(d));r.forEach(e=>{e.hidden=!(i.includes(e)&&i.indexOf(e)<p)});let u=i.length;a&&(a.textContent=`${u} ${function(e,t){let n=e%10,r=e%100;return n===1&&r!==11?t[0]:n>=2&&n<=4&&(r<12||r>14)?t[1]:t[2]}(u,[`украшение`,`украшения`,`украшений`])}`),o&&(o.hidden=u>0),s&&(s.hidden=u<=p),c&&(c.textContent=u?`Показано ${Math.min(p,u)} из ${u}`:``)}i&&(i.value=f),r.forEach(e=>e.classList.toggle(`is-active`,(e.dataset.filterStone||``)===d)),r.forEach(e=>{e.addEventListener(`click`,()=>{d=e.dataset.filterStone||``,r.forEach(t=>t.classList.toggle(`is-active`,t===e)),m(),h(!0)})}),i&&i.addEventListener(`change`,()=>{f=i.value,m(),h(!0)}),s&&s.addEventListener(`click`,()=>{p+=l,h(!1)}),h(!0)}(),function(){let e=document.querySelector(`[data-home-more]`),t=[...document.querySelectorAll(`[data-home-item]`)];if(!e||!t.length)return;let n=t.filter(e=>!e.hidden).length||3,r=()=>{e.hidden=n>=t.length};e.addEventListener(`click`,()=>{t.slice(n,n+3).forEach(e=>{e.hidden=!1}),n+=3,r()}),r()}(),function(){let e=document.querySelector(`[data-gallery-main]`),t=[...document.querySelectorAll(`[data-gallery-thumb]`)];e&&t.length&&t.forEach(n=>{n.addEventListener(`click`,()=>{e.src=n.dataset.src||e.src,e.alt=n.dataset.alt||e.alt,e.removeAttribute(`srcset`),t.forEach(e=>e.classList.toggle(`is-active`,e===n))})})}(),function(){let e=window.location.pathname,n=document.querySelector(`[data-bottom-link="home"]`),r=document.querySelector(`[data-bottom-link="catalog"]`);n&&n.classList.toggle(`is-active`,e===`${t}/`||e===`${t}`),r&&r.classList.toggle(`is-active`,e.startsWith(`${t}/catalog/`)||e.includes(`/product/`))}(),function(){document.addEventListener(`click`,e=>{let t=e.target;if(!(t instanceof Element))return;let n=t.closest(`[data-add-to-cart]`);if(n){e.preventDefault(),function(e){a.get(e)&&(s.includes(e)?g(`Товар уже в корзине`):(s.push(e),f(o.cart,s),l=!1,u=null,_(),v(),g(`Добавлено в корзину`)),x(`cart`))}(n.dataset.addToCart);return}let r=t.closest(`[data-wishlist]`);if(r){e.preventDefault(),function(e){if(!a.has(e))return;let t=c.indexOf(e);t>=0?(c.splice(t,1),g(`Удалено из избранного`)):(c.push(e),g(`Добавлено в избранное`)),f(o.wish,c),_(),y()}(r.dataset.wishlist);return}if(t.closest(`[data-open-cart]`))return x(`cart`);if(t.closest(`[data-open-wishlist]`))return x(`wishlist`);if(t.closest(`[data-open-search]`))return function(){S();let e=document.getElementById(`search-modal`),t=document.querySelector(`[data-search-input]`);e&&(e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`),document.body.classList.add(`is-locked`),C(``),window.setTimeout(()=>t&&t.focus(),40))}();if(t.closest(`[data-close-search]`))return w();if(t.closest(`[data-close-drawer]`)||t.closest(`[data-overlay]`))return S();let i=t.closest(`[data-remove-cart]`);if(i){s=s.filter(e=>e!==i.dataset.removeCart),f(o.cart,s),_(),v();return}let d=t.closest(`[data-remove-wish]`);if(d){c=c.filter(e=>e!==d.dataset.removeWish),f(o.wish,c),b();return}let p=t.closest(`[data-move-to-cart]`);if(p){let e=p.dataset.moveToCart;s.includes(e)?g(`Товар уже в корзине`):(s.push(e),f(o.cart,s),l=!1,u=null,g(`Добавлено в корзину`)),_(),v(),x(`cart`)}else t.closest(`[data-checkout-open]`)?(l=!0,v(),window.setTimeout(()=>document.querySelector(`.checkout-form input`)?.focus(),40)):t.closest(`[data-checkout-close]`)&&(l=!1,v())});let e=document.querySelector(`[data-search-input]`);e&&e.addEventListener(`input`,()=>C(e.value));let t=document.getElementById(`search-modal`);t&&t.addEventListener(`click`,e=>{e.target===t&&w()});let n=document.querySelector(`[data-cart-foot]`);n&&(n.addEventListener(`change`,e=>{let t=e.target;if(t instanceof HTMLInputElement&&t.name===`delivery`){let e=n.querySelector(`[data-address-label]`);e&&(e.textContent=t.value===`pickup`?`Адрес пункта выдачи *`:`Адрес доставки *`)}}),n.addEventListener(`submit`,e=>{if(!(e.target instanceof HTMLFormElement)||!e.target.matches(`[data-checkout-form]`))return;e.preventDefault();let t=e.target,n=new FormData(t),r=[`name`,`phone`,`city`,`address`].some(e=>!String(n.get(e)||``).trim()),i=t.querySelector(`input[name="consent"]`),a=t.querySelector(`[data-form-error]`);r||!(i instanceof HTMLInputElement)||!i.checked?a&&(a.hidden=!1):(u=`Спасибо, ${String(n.get(`name`)||``).trim()}! Доставка: ${n.get(`delivery`)===`pickup`?`пункт выдачи СДЭК`:`курьер СДЭК`}, ${String(n.get(`city`)||``).trim()}. Менеджер свяжется для подтверждения.`,s=[],f(o.cart,s),l=!1,b(),g(`Заказ оформлен`))})),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&S()})}()}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,T):T();