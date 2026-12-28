/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */


// ============================================
// ESTADO GLOBAL
// ============================================
const state = {
    view: 'catalog',
    category: 'Todos',
    materialFilter: 'Todos',
    selectedProduct: null,
    selectedMaterial: null,
    selectedSize: null,
    engraving: '',
    cartItem: null,
    cartOpen: false,
    order: null,
    form: { name:'', email:'', phone:'', address:'', district:'', card:'', expiry:'', cvv:'' },
    loading: false,
    error: ''
};

// ============================================
// HELPERS
// ============================================
function goldDividerHTML() {
    return `
        <div class="gold-divider">
            <div class="line-l"></div>
            <div class="dot"></div>
            <div class="line-r"></div>
        </div>`;
}

function render() {
    renderHeader();
    const app = document.getElementById('app');

    if (state.view === 'catalog')      app.innerHTML = renderCatalog();
    if (state.view === 'product')      app.innerHTML = renderProduct();
    if (state.view === 'checkout')     app.innerHTML = renderCheckout();
    if (state.view === 'confirmation') app.innerHTML = renderConfirmation();

    renderCartModal();
}

// ============================================
// HEADER
// ============================================
function renderHeader() {
    const cartCount = state.cartItem ? 1 : 0;
    document.getElementById('header').innerHTML = `
        <div class="header">
            <div class="header-inner">
                <button class="logo" onclick="resetAll()">
                    Val<span>Joyas</span>
                </button>

                <nav class="nav">
                    ${['Anillos','Collares','Pulseras','Personalizados'].map(cat => `
                        <button onclick="filterByCategory('${cat}')">${cat}</button>
                    `).join('')}
                </nav>

                <button class="cart-btn" onclick="toggleCart()">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                    </svg>
                    <span class="count">${cartCount}</span>
                    ${cartCount > 0 ? `<span class="badge"></span>` : ''}
                </button>
            </div>
        </div>`;
}

// ============================================
// VISTA CATÁLOGO
// ============================================
function renderCatalog() {
    const filtered = PRODUCTS.filter(p => {
        const catMatch = state.category === 'Todos' || p.category === state.category;
        const matMatch = state.materialFilter === 'Todos' || p.materials.includes(state.materialFilter);
        return catMatch && matMatch;
    });

    const cats = ['Todos','Anillos','Collares','Pulseras','Personalizados'];
    const mats = ['Todos','Plata 925','Oro 18K'];

    return `
        <div class="container">
            <div class="hero">
                <div class="hero-content">
                    <p class="hero-label">Joyería Artesanal · Lima, Perú</p>
                    <h1 class="hero-title">
                        Colección de<br><em>Joyas Exclusivas</em>
                    </h1>
                    ${goldDividerHTML()}
                    <p class="hero-text">
                        Cada pieza es elaborada a mano con metales certificados. Personaliza tu joya con grabados, tallas y materiales elegidos por ti.
                    </p>
                </div>
            </div>

            <div class="filters-row">
                ${cats.map(cat => {
                    const active = state.category === cat;
                    return `<button class="filter-btn ${active ? 'active' : ''}"
                                    onclick="filterByCategory('${cat}')">${cat}</button>`;
                }).join('')}
            </div>

            <div class="filters-row small">
                ${mats.map(mat => {
                    const active = state.materialFilter === mat;
                    return `<button class="filter-btn small ${active ? 'active' : ''}"
                                    onclick="filterByMaterial('${mat}')">${mat}</button>`;
                }).join('')}
            </div>

            ${filtered.length === 0
                ? `<div class="empty-state"><p>No hay piezas en esta categoría</p></div>`
                : `<div class="products-grid">
                       ${filtered.map(renderProductCard).join('')}
                   </div>`}

            <div class="process-strip">
                ${[
                    { icon:'◈', label:'Elige tu pieza',   sub:'Catálogo curado' },
                    { icon:'✦', label:'Personaliza',       sub:'Material y grabado' },
                    { icon:'⬡', label:'Pago seguro',      sub:'Proceso cifrado' },
                    { icon:'◎', label:'Entrega tracking', sub:'Seguimiento en tiempo real' }
                ].map(s => `
                    <div class="process-step">
                        <div class="process-icon">${s.icon}</div>
                        <p class="process-label">${s.label}</p>
                        <p class="process-sub">${s.sub}</p>
                    </div>`).join('')}
            </div>
        </div>`;
}

function renderProductCard(p) {
    const badges = p.materials.map(m =>
        `<span class="mat-badge ${getMaterialClass(m)}">${m}</span>`
    ).join('');

    return `
        <div class="product-card" onclick="openProduct(${p.id})">
            <div class="product-card-img">
                <img src="${p.image}" alt="${p.name}">
                <div class="overlay"></div>
                ${p.canEngrave ? `<span class="engrave-tag">✦ Grabado</span>` : ''}
            </div>
            <div class="product-card-info">
                <h3 class="product-card-name">${p.name}</h3>
                <div class="product-card-mats">${badges}</div>
                <div class="product-card-bottom">
                    <span class="product-price">${formatPrice(p.basePrice)}</span>
                    <button class="btn-customize">Personalizar</button>
                </div>
            </div>
        </div>`;
}

// ============================================
// VISTA PRODUCTO
// ============================================
function renderProduct() {
    const p = state.selectedProduct;
    const total = p.basePrice + (state.selectedMaterial === 'Oro 18K' ? GOLD_SURCHARGE : 0);

    return `
        <div class="product-view">
            <button class="back-btn" onclick="goCatalog()">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                </svg>
                Volver al catálogo
            </button>

            <div class="product-layout">
                <div>
                    <div class="product-main-img">
                        <img src="${p.image}" alt="${p.name}">
                    </div>
                    <div class="product-thumbs">
                        ${[0,1,2,3].map(() => `
                            <div class="product-thumb">
                                <img src="${p.image}" alt="">
                            </div>`).join('')}
                    </div>
                </div>

                <div>
                    <p class="product-category-label">${p.category}</p>
                    <h2 class="product-title">${p.name}</h2>
                    <p class="product-desc">${p.description}</p>

                    ${goldDividerHTML()}

                    <div class="config-block">
                        <p class="config-label">Material</p>
                        <div class="material-btns">
                            ${p.materials.map(m => {
                                const active = state.selectedMaterial === m;
                                return `<button class="material-btn ${active ? 'active' : ''}"
                                                onclick="setMaterial('${m}')">
                                    ${m}
                                    ${m === 'Oro 18K' ? `<span class="material-surcharge">+S/ ${GOLD_SURCHARGE}.00</span>` : ''}
                                </button>`;
                            }).join('')}
                        </div>
                    </div>

                    ${p.sizes ? `
                        <div class="config-block">
                            <p class="config-label">Talla</p>
                            <div class="select-wrap">
                                <select class="styled-select" onchange="setSize(this.value)">
                                    ${p.sizes.map(s => `
                                        <option value="${s}" ${state.selectedSize === s ? 'selected' : ''}>${s}</option>
                                    `).join('')}
                                </select>
                                <svg class="select-arrow" fill="none" stroke="#6B5F4E" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7"/>
                                </svg>
                            </div>
                        </div>` : ''}

                    ${p.canEngrave ? `
                        <div class="config-block">
                            <div class="engraving-header">
                                <p class="config-label" style="margin:0">Texto para grabado</p>
                                <span class="engraving-count">${state.engraving.length}/15</span>
                            </div>
                            <input type="text" class="styled-input" maxlength="15"
                                   value="${state.engraving}"
                                   oninput="setEngraving(this.value)"
                                   placeholder="Ej: E & M 15.09 (opcional)">
                            <p class="engraving-hint">Máx 15 caracteres · letras, números y símbolos</p>
                        </div>` : ''}

                    ${goldDividerHTML()}

                    <div style="margin-top:20px">
                        <div class="total-row">
                            <span class="total-label">Total</span>
                            <span class="total-value">${formatPrice(total)}</span>
                        </div>
                        <button class="btn-primary" onclick="addToCart()">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                            </svg>
                            Agregar al carrito
                        </button>
                        ${p.needsFabrication ? `
                            <p class="fabrication-note">
                                ◈ Esta pieza requiere fabricación artesanal (5–7 días hábiles)
                            </p>` : ''}
                    </div>
                </div>
            </div>
        </div>`;
}

// ============================================
// VISTA CHECKOUT
// ============================================
function renderCheckout() {
    const item = state.cartItem;
    const f = state.form;

    return `
        <div class="checkout-view">
            <button class="back-btn" onclick="goBackFromCheckout()">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                </svg>
                Volver
            </button>

            <h2 class="checkout-title">Finalizar Pedido</h2>

            <div class="checkout-layout">
                <div class="checkout-col">
                    <div class="checkout-card">
                        <h3 class="checkout-card-title">Datos de envío</h3>
                        <div class="checkout-fields">
                            ${[
                                { n:'name',     p:'Nombre completo',      t:'text'  },
                                { n:'email',    p:'Correo electrónico',   t:'email' },
                                { n:'phone',    p:'Teléfono / WhatsApp',  t:'tel'   },
                                { n:'address',  p:'Dirección de entrega', t:'text'  },
                                { n:'district', p:'Distrito / Ciudad',    t:'text'  }
                            ].map(x => `
                                <input type="${x.t}" class="checkout-input"
                                       placeholder="${x.p}"
                                       value="${f[x.n]}"
                                       oninput="updateForm('${x.n}', this.value)">
                            `).join('')}
                        </div>
                    </div>

                    <div class="checkout-card">
                        <h3 class="checkout-card-title">Datos de pago</h3>
                        <div class="checkout-fields">
                            <input type="text" class="checkout-input mono"
                                   placeholder="0000 0000 0000 0000"
                                   value="${f.card}"
                                   oninput="updateCard(this.value)">
                            <div class="checkout-row">
                                <input type="text" class="checkout-input mono"
                                       placeholder="MM/AA"
                                       value="${f.expiry}"
                                       oninput="updateExpiry(this.value)">
                                <input type="text" class="checkout-input mono"
                                       placeholder="CVV" maxlength="4"
                                       value="${f.cvv}"
                                       oninput="updateCVV(this.value)">
                            </div>
                        </div>
                        <div class="ssl-note">
                            <svg fill="none" stroke="#6B5F4E" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                            </svg>
                            Pago cifrado con SSL · Datos no almacenados
                        </div>
                    </div>

                    ${state.error ? `<div class="error-box">${state.error}</div>` : ''}
                </div>

                <div>
                    <div class="summary-card">
                        <h3 class="summary-header">Resumen</h3>
                        <div class="summary-product">
                            <img src="${item.product.image}" alt="">
                            <div>
                                <p class="summary-product-name">${item.product.name}</p>
                                <p class="summary-product-detail">${item.material}</p>
                                ${item.size ? `<p class="summary-product-detail">${item.size}</p>` : ''}
                                ${item.engraving ? `<p class="summary-engraving">"${item.engraving}"</p>` : ''}
                            </div>
                        </div>

                        ${goldDividerHTML()}

                        <div style="margin-top:16px">
                            <div class="summary-row">
                                <span class="lbl">Subtotal</span>
                                <span class="val">${formatPrice(item.product.basePrice)}</span>
                            </div>
                            ${item.material === 'Oro 18K' ? `
                                <div class="summary-row">
                                    <span class="lbl">Recargo Oro 18K</span>
                                    <span class="val">+${formatPrice(GOLD_SURCHARGE)}</span>
                                </div>` : ''}
                            <div class="summary-row">
                                <span class="lbl">Envío</span>
                                <span class="val free">Gratis</span>
                            </div>
                        </div>

                        ${goldDividerHTML()}

                        <div class="summary-total">
                            <span class="summary-total-label">Total a pagar</span>
                            <span class="summary-total-value">${formatPrice(item.totalPrice)}</span>
                        </div>

                        <button class="btn-primary" onclick="handlePay()" ${state.loading ? 'disabled' : ''}>
                            ${state.loading
                                ? `<div class="spinner"></div> Procesando...`
                                : `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                       <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                             d="M5 13l4 4L19 7"/>
                                   </svg> Pagar ahora`}
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
}

// ============================================
// VISTA CONFIRMACIÓN
// ============================================
function renderConfirmation() {
    const order = state.order;
    const currentStep = STATUS_INDEX[order.status];

    return `
        <div class="confirmation-view">
            <div class="check-circle">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
            </div>

            <p class="confirm-label">¡Pedido confirmado!</p>
            <h2 class="confirm-title">Gracias por tu compra</h2>
            <p class="confirm-meta">
                Orden <span>${order.id}</span> · Tracking <span>${order.trackingCode}</span>
            </p>

            ${goldDividerHTML()}

            <div class="order-card">
                <img src="${order.item.product.image}" alt="">
                <div>
                    <p class="order-card-name">${order.item.product.name}</p>
                    <p class="order-card-detail">
                        ${order.item.material}${order.item.size ? ' · ' + order.item.size : ''}
                    </p>
                    ${order.item.engraving ? `<p class="order-card-engraving">Grabado: "${order.item.engraving}"</p>` : ''}
                    <p class="order-card-price">${formatPrice(order.item.totalPrice)}</p>
                </div>
            </div>

            <div class="tracker-card">
                <h3 class="tracker-title">Estado del pedido</h3>
                <div class="tracker-steps">
                    <div class="tracker-line"></div>
                    <div class="tracker-line-progress"
                         style="width: ${(currentStep / (STATUS_STEPS.length - 1)) * 100}%"></div>

                    ${STATUS_STEPS.map((step, i) => {
                        const done = i <= currentStep;
                        return `
                            <div class="tracker-step">
                                <div class="tracker-dot ${done ? 'done' : ''}">
                                    ${done
                                        ? `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                                           </svg>`
                                        : `<div class="inner-dot"></div>`}
                                </div>
                                <p class="tracker-label ${done ? 'done' : ''}">${step.label}</p>
                                <p class="tracker-sub">${step.sub}</p>
                            </div>`;
                    }).join('')}
                </div>

                ${order.item.product.needsFabrication ? `
                    <p class="tracker-note">
                        Tu joya será elaborada artesanalmente · Tiempo estimado: 5–7 días hábiles
                    </p>` : ''}
            </div>

            <p class="confirm-message">
                Recibirás una notificación por correo y WhatsApp con el seguimiento de tu pedido.
            </p>

            <button class="btn-outline" onclick="resetAll()">Seguir comprando</button>
        </div>`;
}

// ============================================
// MODAL CARRITO
// ============================================
function renderCartModal() {
    const modal = document.getElementById('cart-modal');
    const item = state.cartItem;

    if (!state.cartOpen) {
        modal.className = 'cart-modal hidden';
        modal.innerHTML = '';
        return;
    }

    modal.className = 'cart-modal';
    modal.innerHTML = `
        <div class="cart-overlay" onclick="toggleCart()"></div>
        <div class="cart-panel" onclick="event.stopPropagation()">
            <div class="cart-panel-header">
                <h3 class="cart-panel-title">Tu carrito</h3>
                <button class="cart-close" onclick="toggleCart()">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            ${!item
                ? `<p class="cart-empty">El carrito está vacío</p>`
                : `
                    <div class="cart-item">
                        <img src="${item.product.image}" alt="">
                        <div>
                            <p class="cart-item-name">${item.product.name}</p>
                            <p class="cart-item-detail">${item.material}${item.size ? ' · ' + item.size : ''}</p>
                            ${item.engraving ? `<p class="cart-item-engraving">"${item.engraving}"</p>` : ''}
                            <p class="cart-item-price">${formatPrice(item.totalPrice)}</p>
                        </div>
                    </div>
                    <button class="btn-primary" onclick="handleCheckout()">
                        Proceder al pago
                    </button>`}
        </div>`;
}

// ============================================
// ACCIONES
// ============================================
function filterByCategory(cat) {
    state.category = cat;
    state.view = 'catalog';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterByMaterial(mat) {
    state.materialFilter = mat;
    render();
}

function openProduct(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;

    state.selectedProduct = p;
    state.selectedMaterial = p.materials[0];
    state.selectedSize = p.sizes ? (p.sizes[2] || p.sizes[0]) : null;
    state.engraving = '';
    state.view = 'product';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goCatalog() {
    state.view = 'catalog';
    state.selectedProduct = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setMaterial(m) {
    state.selectedMaterial = m;
    render();
}

function setSize(s) {
    state.selectedSize = s;
    render();
}

function setEngraving(v) {
    state.engraving = v;
    // Actualizar solo el contador y el total sin re-renderizar todo
    const p = state.selectedProduct;
    const total = p.basePrice + (state.selectedMaterial === 'Oro 18K' ? GOLD_SURCHARGE : 0);

    const countEl = document.querySelector('.engraving-count');
    if (countEl) countEl.textContent = `${v.length}/15`;

    const totalEl = document.querySelector('.total-value');
    if (totalEl) totalEl.textContent = formatPrice(total);
}

function addToCart() {
    const p = state.selectedProduct;
    const total = p.basePrice + (state.selectedMaterial === 'Oro 18K' ? GOLD_SURCHARGE : 0);

    state.cartItem = {
        product: p,
        material: state.selectedMaterial,
        size: state.selectedSize,
        engraving: state.engraving,
        quantity: 1,
        totalPrice: total
    };
    state.cartOpen = true;
    render();
}

function toggleCart() {
    state.cartOpen = !state.cartOpen;
    render();
}

function handleCheckout() {
    if (!state.cartItem) return;
    state.cartOpen = false;
    state.view = 'checkout';
    state.error = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackFromCheckout() {
    state.view = 'product';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateForm(key, value) {
    state.form[key] = value;
}

function updateCard(value) {
    const clean = value.replace(/\D/g, '').slice(0, 16);
    state.form.card = clean.replace(/(.{4})/g, '$1 ').trim();
    render();
}

function updateExpiry(value) {
    const clean = value.replace(/\D/g, '').slice(0, 4);
    state.form.expiry = clean.replace(/(.{2})/, '$1/');
    render();
}

function updateCVV(value) {
    state.form.cvv = value.replace(/\D/g, '');
    render();
}

function validate() {
    const f = state.form;
    if (!f.name || !f.email || !f.phone || !f.address) return 'Completa todos los datos de envío';
    if (!f.card || f.card.replace(/\s/g, '').length < 16) return 'Número de tarjeta inválido';
    if (!f.expiry) return 'Ingresa la fecha de vencimiento';
    if (!f.cvv || f.cvv.length < 3) return 'CVV inválido';
    return '';
}

function handlePay() {
    const err = validate();
    if (err) { state.error = err; render(); return; }

    state.error = '';
    state.loading = true;
    render();

    setTimeout(() => {
        state.loading = false;
        state.order = {
            id: generateOrderId(),
            item: state.cartItem,
            status: state.cartItem.product.needsFabrication ? 'fabricacion' : 'stock',
            trackingCode: generateTracking()
        };
        state.view = 'confirmation';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1800);
}

function resetAll() {
    state.view = 'catalog';
    state.category = 'Todos';
    state.materialFilter = 'Todos';
    state.selectedProduct = null;
    state.cartItem = null;
    state.cartOpen = false;
    state.order = null;
    state.form = { name:'', email:'', phone:'', address:'', district:'', card:'', expiry:'', cvv:'' };
    state.error = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// ARRANQUE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    render();
});