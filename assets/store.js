'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const money = amount => '฿' + amount.toLocaleString('en-US');
const productById = id => products.find(item => item.id === id);

function productCards(items) {
  return items.map(item => `
    <button class="product" data-product="${item.id}">
      <img src="${item.image}" alt="" loading="lazy">
      <span class="type">${categories[item.category]}</span>
      <strong>${item.name}</strong>
      <span class="price">${money(item.price)}${icon('arrow')}</span>
    </button>`).join('');
}

const tiles = Object.entries(categories).map(([id, label]) => `
  <a class="category" href="#products/${id}">
    <img src="${products.find(p => p.category === id).image}" alt=""><span>${label}</span>
  </a>`).join('');
$('#category-links').innerHTML = tiles;
$('#dropdown').innerHTML = tiles.replaceAll('class="category"', '');
$('#featured-grid').innerHTML = productCards(['submersible','mister','chopper','garden-set'].map(productById));

// The hero stays on the reader's selection.
const slides = [
  {title: $('.hero h1').innerHTML, subtitle: $('#subtitle').textContent, link: '#products', button: 'ดูสินค้าทั้งหมด'},
  {title: 'เครื่องสูบน้ำ<br><span>สำหรับไร่นา</span>', subtitle: 'เลือกเครื่องสูบน้ำเบนซินหรือปั๊มไฟฟ้าแบบจุ่ม', link: '#products/pumps', button: 'ดูเครื่องสูบน้ำ'},
  {title: 'เครื่องมือทำสวน<br><span>และตัดแต่งกิ่ง</span>', subtitle: 'เลือกกรรไกรตัดกิ่งและเครื่องมือสำหรับแปลงปลูก', link: '#products/garden', button: 'ดูเครื่องมือทำสวน'}
];
let currentSlide = 0;
function changeSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  $('.hero h1').innerHTML = slide.title;
  $('#subtitle').textContent = slide.subtitle;
  $('#browse').href = slide.link;
  $('#browse span').textContent = slide.button;
  $$('.photos img').forEach((image, i) => {
    image.classList.toggle('active', i === currentSlide);
    image.setAttribute('aria-hidden', i !== currentSlide);
  });
  $$('.dots button').forEach((button, i) => {
    if (i === currentSlide) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
}
$('.previous').onclick = () => changeSlide(currentSlide - 1);
$('.next').onclick = () => changeSlide(currentSlide + 1);
$$('.dots button').forEach((button, i) => button.onclick = () => changeSlide(i));
let startPoint;
$('.hero').addEventListener('touchstart', event => {
  startPoint = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
$('.hero').addEventListener('touchend', event => {
  if (!startPoint) return;
  const dx = startPoint.clientX - event.changedTouches[0].clientX;
  const dy = startPoint.clientY - event.changedTouches[0].clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.4)) changeSlide(currentSlide + Math.sign(dx));
  startPoint = null;
}, {passive: true});

const menu = $('#menu');
const dropdown = $('#dropdown');
function toggleCategories(open) {
  dropdown.hidden = !open;
  $('.toggle').setAttribute('aria-expanded', open);
  $('.toggle').setAttribute('aria-label', open ? 'ปิดหมวดหมู่สินค้า' : 'เปิดหมวดหมู่สินค้า');
}
function toggleMenu(open) {
  $('#navigation').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
  menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  if (!open) toggleCategories(false);
}
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(open);
  if (open) $('#navigation a').focus();
};
$('.toggle').onclick = () => toggleCategories(dropdown.hidden);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || panel.open) return;
  if (!dropdown.hidden) {
    toggleCategories(false);
    $('.toggle').focus();
  } else if ($('#navigation').classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.nav-products')) toggleCategories(false);
  if (!event.target.closest('.bar')) toggleMenu(false);
});
matchMedia('(max-width: 1060px)').addEventListener('change', () => toggleMenu(false));

// Catalogue links use fragments so they also work in the single-file export.
const category = $('#category');
const sort = $('#sort');
const query = $('.query input');
const panel = $('#panel');
const pageTitle = document.title;
category.add(new Option('ทุกหมวดหมู่', ''));
for (const [id, name] of Object.entries(categories)) category.add(new Option(name, id));

function filterProducts() {
  const search = query.value.trim().normalize().toLowerCase();
  const matches = products.filter(item => {
    const terms = [item.name, categories[item.category], item.description, item.id].join(' ').normalize().toLowerCase();
    return (!category.value || item.category === category.value) && search.split(/\s+/).every(word => terms.includes(word));
  });
  if (sort.value === 'low') matches.sort((a,b) => a.price - b.price);
  if (sort.value === 'high') matches.sort((a,b) => b.price - a.price);
  $('#result-count').textContent = `พบสินค้า ${matches.length} รายการ`;
  $('#products-grid').innerHTML = matches.length ? productCards(matches) : `
    <div class="empty">${icon('search')}<h2>ไม่พบสินค้า</h2>
      <p>ลองค้นหาด้วยคำอื่น หรือเลือกดูทุกหมวดหมู่</p>
      <button class="btn green" data-reset>ดูสินค้าทั้งหมด</button>
    </div>`;
  $('#reset').hidden = !query.value && !category.value && sort.value === 'default';
}
function updateCategoryLink() {
  const path = category.value ? '#products/' + category.value : '#products';
  history.replaceState(null, '', path);
  filterProducts();
}
function resetFilters() {
  query.value = '';
  sort.value = 'default';
  category.value = '';
  updateCategoryLink();
}
query.oninput = filterProducts;
category.onchange = updateCategoryLink;
sort.onchange = filterProducts;
$('#reset').onclick = resetFilters;
let searchOnArrival = false;
function navigate() {
  const [route, group] = location.hash.slice(1).split('/');
  const isCatalog = route === 'products';
  if (panel.open) panel.close();
  toggleMenu(false);
  $('#homepage').hidden = isCatalog;
  $('#catalog').hidden = !isCatalog;
  document.title = isCatalog ? 'สินค้าทั้งหมด | จิรา การเกษตร' : pageTitle;
  $$('#navigation a').forEach(link => {
    if (link.hash === '#' + (route || 'home')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (isCatalog) {
    query.value = '';
    category.value = Object.hasOwn(categories, group) ? group : '';
    sort.value = 'default';
    filterProducts();
  }
  if (route === 'contact' || route === 'about') {
    document.getElementById(route).scrollIntoView();
  } else {
    window.scrollTo(0, 0);
    if (searchOnArrival && isCatalog) query.focus({preventScroll:true});
    else if (route) $('#main').focus({preventScroll:true});
  }
  searchOnArrival = false;
}
window.addEventListener('hashchange', navigate);
$('#find').onclick = () => {
  searchOnArrival = true;
  if (location.hash === '#products') navigate();
  else location.hash = 'products';
};

// Store quantities only. Never collect personal or payment details.
const storageKey = 'jira-kankaset-quote-v1';
const cart = new Map();
let wholesale = false;
const maxQty = 9999;
function syncCart() {
  const total = [...cart.values()].reduce((sum,n) => sum+n, 0);
  $('#count').textContent = total > 99 ? '99+' : total;
  $('#cart').setAttribute('aria-label', `ตะกร้าสินค้า ${total} ชิ้น`);
  try {
    localStorage.setItem(storageKey, JSON.stringify({items: [...cart], wholesale}));
  } catch { /* The in-memory list still works if storage is blocked. */ }
}
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const [id,n] of saved?.items || []) {
    if (productById(id) && Number.isInteger(n) && n > 0 && n <= maxQty) cart.set(id,n);
  }
  wholesale = saved?.wholesale === true;
} catch { /* Ignore missing or invalid local data. */ }
syncCart();

function showPanel(html, layout = '') {
  panel.className = layout;
  $('.panel-content').innerHTML = html;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('.close').focus({preventScroll:true});
}
$('.close').onclick = () => panel.close();
panel.addEventListener('click', event => {
  if (event.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
});

function stepper(id, quantity, limit = maxQty) {
  return `<div class="qty" data-id="${id}">
    <button data-step="-1" aria-label="ลดจำนวน" ${quantity <= 1 ? 'disabled' : ''}>${icon('minus')}</button>
    <input type="number" inputmode="numeric" aria-label="จำนวน ${productById(id).name}" min="1" max="${limit}" value="${quantity}">
    <button data-step="1" aria-label="เพิ่มจำนวน" ${quantity >= limit ? 'disabled' : ''}>${icon('plus')}</button>
  </div>`;
}
function updateQuantity(control, delta = 0) {
  const input = control.querySelector('input');
  const n = Math.min(Number(input.max), Math.max(1, Math.trunc(Number(input.value)) + delta));
  input.value = n;
  control.firstElementChild.disabled = n <= 1;
  control.lastElementChild.disabled = n >= Number(input.max);
  if (panel.classList.contains('sheet')) {
    cart.set(control.dataset.id, n);
    syncCart();
    if ($('#estimate')) $('#estimate').textContent = totalPrice();
  }
}
panel.addEventListener('change', event => {
  if (event.target.matches('.qty input')) updateQuantity(event.target.closest('.qty'));
});
function openProduct(id) {
  const item = productById(id);
  const limit = maxQty - (cart.get(id) || 0);
  showPanel(`
    <div class="detail-photo"><img src="${item.image}" alt="${item.name}"></div>
    <div class="detail-info">
      <small>${categories[item.category]}</small>
      <h2 id="panel-title">${item.name}</h2>
      <div class="price">${money(item.price)}</div>
      <p>${item.description}</p>
      <p class="note">ภาพและราคาเป็นตัวอย่าง สอบถามราคาจริงกับทางร้านได้ทั้งปลีกและส่ง</p>
      ${limit ? `<div class="row"><strong>จำนวน</strong>${stepper(id,1,limit)}</div>
        <button class="btn green" data-add="${id}">${icon('cart')}เพิ่มลงตะกร้า</button>`
      : '<button class="btn green" data-open="cart">ดูตะกร้าสินค้า</button>'}
      <a class="btn light" href="tel:0617832447">${icon('phone')}061-7832447</a>
    </div>`, 'detail');
}
function totalPrice() {
  return money([...cart].reduce((sum,[id,n]) => sum + productById(id).price * n, 0));
}
function openCart() {
  const title = '<h2 id="panel-title">ตะกร้าสินค้า</h2>';
  if (!cart.size) {
    showPanel(title + `<div class="empty">${icon('cart')}
      <h3>ยังไม่มีสินค้าในตะกร้า</h3><p>เลือกสินค้าที่สนใจเพื่อสอบถามราคา${wholesale ? 'ส่ง' : ''}กับร้าน</p>
      <a class="btn green" href="#products">เลือกสินค้า${icon('arrow')}</a>
    </div>`, 'sheet');
    return;
  }
  const lines = [...cart].map(([id,n]) => {
    const item = productById(id);
    return `<div class="line">
      <img alt="" src="${item.image}">
      <div><strong>${item.name}</strong>
        <small>${wholesale ? 'สอบถามราคาส่ง' : money(item.price) + ' ต่อชิ้น'}</small>
        ${stepper(id,n)}
      </div>
      <button class="icon-btn" data-remove="${id}" aria-label="นำ${item.name}ออก">${icon('remove')}</button>
    </div>`;
  }).join('');
  showPanel(title + `
    <div class="mode" role="group" aria-label="ประเภทการซื้อ">
      <button data-mode="retail" aria-pressed="${!wholesale}">ซื้อปลีก</button>
      <button data-mode="wholesale" aria-pressed="${wholesale}">ซื้อส่ง</button>
    </div>
    ${lines}
    ${wholesale ? '<p>ติดต่อร้านเพื่อขอราคาส่งตามจำนวนที่ต้องการ</p>' : `
    <div class="row">รวมโดยประมาณ<span id="estimate" class="price">${totalPrice()}</span></div>
    <p class="note">ราคานี้เป็นตัวอย่าง กรุณาตรวจสอบราคาและค่าจัดส่งกับร้านก่อนสั่งซื้อ</p>`}
    <button class="btn yellow" data-open="draft">เตรียมข้อความขอราคา${icon('arrow')}</button>
    <a class="btn light" href="tel:0617832447">${icon('phone')}โทร 061-7832447</a>
    <button class="text-link" data-dismiss>เลือกสินค้าเพิ่ม</button>`, 'sheet');
}

const shopEmail = 'Jirawann2447@gmail.com';
const mailto = (subject, body) => `mailto:${shopEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
function openInquiry(bulk) {
  const label = bulk ? 'สอบถามราคาส่ง' : 'สอบถามราคา';
  const message = bulk
    ? 'เลือกสินค้าลงตะกร้า ระบุจำนวนที่ต้องการ แล้วส่งรายการให้ร้านทางอีเมลเพื่อขอราคาส่งและค่าจัดส่ง'
    : 'แจ้งชื่ออุปกรณ์และจำนวนที่ต้องการ หากให้จัดส่ง กรุณาแจ้งอำเภอและจังหวัดด้วย';
  showPanel(`
    <div class="badge-icon">${icon(bulk ? 'cart' : 'chat')}</div>
    <h2 id="panel-title">${label}</h2>
    <p>${message}</p>
    ${bulk ? `<button class="btn green" data-bulk>${cart.size ? 'ดูตะกร้าราคาส่ง' : 'เลือกสินค้าราคาส่ง'}${icon('arrow')}</button>` : ''}
    <a class="btn ${bulk ? 'light' : 'green'}" href="tel:0617832447">${icon('phone')}โทร 061-7832447</a>
    <a class="btn light" href="${mailto(label,'สวัสดี ต้องการ' + label + 'อุปกรณ์การเกษตร')}">${icon('mail')}${shopEmail}</a>
    ${!bulk && cart.size ? '<button class="btn light" data-open="cart">ขอราคาสินค้าในตะกร้า</button>' : ''}`);
}
function openDraft() {
  const subject = wholesale ? 'ขอราคาส่งอุปกรณ์การเกษตร' : 'ขอราคาปลีกอุปกรณ์การเกษตร';
  const items = [...cart].map(([id,n], i) => `${i+1}. ${productById(id).name} จำนวน ${n}`).join('\n');
  const body = `สวัสดี ต้องการ${subject}ตามรายการนี้\n\n${items}\n\nกรุณาแจ้งรุ่นที่มีจำหน่าย ราคา และค่าจัดส่งด้วย\nพื้นที่จัดส่ง \nชื่อผู้ติดต่อ \nเบอร์โทร \nขอบคุณ`;
  showPanel(`<h2 id="panel-title">${subject}</h2>
    <p>เพิ่มข้อมูลติดต่อ แล้วเปิดแอปอีเมลเพื่อตรวจสอบและกดส่งถึง ${shopEmail}</p>
    <textarea id="draft" aria-label="ข้อความขอราคา" maxlength="1500"></textarea>
    <a class="btn green" id="email-draft">${icon('mail')}เปิดแอปอีเมล</a>
    <button class="btn light" id="copy">${icon('copy')}คัดลอกข้อความ</button>
    <p id="message" role="status"></p>
    <button class="text-link" data-open="cart">กลับไปแก้ไขรายการ</button>`, 'sheet');
  const draft = $('#draft');
  draft.value = body;
  draft.oninput = () => {
    $('#email-draft').href = mailto(subject,draft.value);
    $('#message').textContent = '';
  };
  draft.oninput();
  $('#copy').onclick = async () => {
    const status = $('#message');
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'คัดลอกข้อความแล้ว';
    } catch {
      draft.select();
      status.textContent = 'เลือกข้อความแล้ว กดคัดลอกบนอุปกรณ์ของคุณ';
    }
  };
}

const actions = {
  ask: () => openInquiry(false), wholesale: () => openInquiry(true),
  draft: openDraft, cart: openCart
};
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-products')) toggleCategories(false);
  if (!event.target.closest('#navigation, #menu') && $('#navigation').classList.contains('open')) toggleMenu(false);
  const control = event.target.closest('a,button');
  if (!control) return;
  if (control.matches('a[href^="#"]')) {
    if (panel.open) panel.close();
    toggleMenu(false);
    if (control.hash === location.hash) {
      event.preventDefault();
      navigate();
    }
    return;
  }
  const data = control.dataset;
  if (data.open) {
    toggleMenu(false);
    actions[data.open]();
  }
  if (data.product) openProduct(data.product);
  if ('reset' in data) resetFilters();
  if ('dismiss' in data) panel.close();
  if (data.step) updateQuantity(control.closest('.qty'), Number(data.step));
  if (data.add) {
    updateQuantity($('.qty'));
    cart.set(data.add, (cart.get(data.add) || 0) + Number($('.qty input').value));
    syncCart();
    openCart();
  }
  if (data.remove) {
    cart.delete(data.remove);
    syncCart();
    openCart();
  }
  if (data.mode) {
    wholesale = data.mode === 'wholesale';
    syncCart();
    openCart();
    $(`[data-mode="${data.mode}"]`).focus();
  }
  if ('bulk' in data) {
    wholesale = true;
    syncCart();
    if (cart.size) openCart();
    else {
      panel.close();
      if (location.hash === '#products') navigate();
      else location.hash = 'products';
    }
  }
});
navigate();
