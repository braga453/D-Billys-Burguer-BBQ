'use strict';

/* ═══════════════════════════════════════════════
   D'BILLY'S — Delivery v5
   ═══════════════════════════════════════════════ */

/* ── CARDÁPIO ───────────────────────────────── */
const MENU = {
    burguerEspecial: [ /* seus itens aqui */ ],
    burguerDefumado: [ /* seus itens aqui */ ],
    burguerSmash: [ /* seus itens aqui */ ],
    burguerFrango: [                      ], 
    burguerVegetariano: [ /* seus itens aqui */ ],
    porcoesIndividuais: [ /* seus itens aqui */ ],
    bebidas: [ /* seus itens aqui */ ]
};

const fmt = v => v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });

/* ── REFS ───────────────────────────────────── */
const header       = document.getElementById('header');
const hamburger    = document.getElementById('hamburger');
const mobileNav    = document.getElementById('mobileNav');
const cartTrigger  = document.getElementById('cartTrigger');
const cartCount    = document.getElementById('cartCount');
const cartDrawer   = document.getElementById('cartDrawer');
const cartOverlay  = document.getElementById('cartOverlay');
const cartClose    = document.getElementById('cartClose');
const cartBody     = document.getElementById('cartBody');
const cartFooter   = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal    = document.getElementById('cartTotal');
const checkoutBtn  = document.getElementById('checkoutBtn');
const productsGrid = document.getElementById('productsGrid');
const categoryTabs = document.querySelectorAll('.cat-tab');

/* ── STATE ──────────────────────────────────── */
let cart = {};
let activeCat = 'hamburgueres';

/* ── HEADER SCROLL ──────────────────────────── */
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── MOBILE NAV ─────────────────────────────── */
hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open', open);
});
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* ── RENDER PRODUCTS ────────────────────────── */
function renderProducts(cat) {
  const items = MENU[cat] || [];
  productsGrid.innerHTML = '';

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 50}ms`;
    card.innerHTML = `
      <div class="product-card-thumb">
        <span class="product-emoji-big">${item.emoji}</span>
        ${item.hot ? `<span class="product-hot-badge">🔥 Destaque</span>` : ''}
      </div>
      <div class="product-card-body">
        <span class="product-tag">${item.tag}</span>
        <h3 class="product-name">${item.nome}</h3>
        <p class="product-desc">${item.desc}</p>
      </div>
      <div class="product-card-footer">
        <div class="product-price">
          <small>A partir de</small>
          ${fmt(item.preco)}
        </div>
        <button class="btn-add-card" data-id="${item.id}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Adicionar
        </button>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  productsGrid.querySelectorAll('.btn-add-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = findItem(btn.dataset.id);
      if (item) addItem(item, btn);
    });
  });
}

function findItem(id) {
  for (const arr of Object.values(MENU)) {
    const f = arr.find(x => x.id === id);
    if (f) return f;
  }
  return null;
}

/* Category tabs */
categoryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeCat = tab.dataset.cat;
    renderProducts(activeCat);
  });
});

renderProducts('hamburgueres');

/* ── CART LOGIC ─────────────────────────────── */
function addItem(item, btn) {
  if (!cart[item.id]) cart[item.id] = { item, qty: 0 };
  cart[item.id].qty++;
  syncCart();
  flyEmoji(btn, item.emoji);
  flashBtn(btn);
}

function removeItem(id) {
  if (!cart[id]) return;
  cart[id].qty--;
  if (cart[id].qty <= 0) delete cart[id];
  syncCart();
}

function bumpItem(id) {
  if (!cart[id]) return;
  cart[id].qty++;
  syncCart();
}

function flashBtn(btn) {
  btn.classList.add('added');
  btn.innerHTML = `
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
    Adicionado!
  `;
  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = `
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
      Adicionar
    `;
  }, 1000);
}

function flyEmoji(btn, emoji) {
  const from = btn.getBoundingClientRect();
  const to   = cartTrigger.getBoundingClientRect();
  const tx = (to.left + to.width / 2)  - (from.left + from.width / 2);
  const ty = (to.top  + to.height / 2) - (from.top  + from.height / 2);

  const el = document.createElement('div');
  el.className = 'fly-item';
  el.textContent = emoji;
  el.style.left = `${from.left + from.width / 2}px`;
  el.style.top  = `${from.top  + from.height / 2}px`;
  el.style.setProperty('--tx', `${tx}px`);
  el.style.setProperty('--ty', `${ty}px`);
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove(), { once: true });
}

function syncCart() {
  const entries   = Object.values(cart);
  const totalQty  = entries.reduce((s, v) => s + v.qty, 0);
  const totalVal  = entries.reduce((s, v) => s + v.item.preco * v.qty, 0);

  /* Badge */
  if (totalQty > 0) {
    cartCount.textContent = totalQty;
    cartCount.style.display = 'flex';
  } else {
    cartCount.style.display = 'none';
  }

  /* Body */
  if (entries.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Seu carrinho está vazio</p>
        <span>Adicione itens do cardápio para começar</span>
      </div>`;
    cartFooter.style.display = 'none';
  } else {
    cartBody.innerHTML = entries.map(({ item, qty }) => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.nome}</p>
          <p class="cart-item-price">${fmt(item.preco * qty)}</p>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-act="dec" data-id="${item.id}">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" data-act="inc" data-id="${item.id}">+</button>
        </div>
      </div>
    `).join('');

    cartBody.querySelectorAll('.qty-btn').forEach(b => {
      b.addEventListener('click', () => {
        b.dataset.act === 'dec' ? removeItem(b.dataset.id) : bumpItem(b.dataset.id);
      });
    });

    cartFooter.style.display = 'flex';
    cartSubtotal.textContent = fmt(totalVal);
    cartTotal.textContent    = fmt(totalVal);

    /* WhatsApp message */
    const lines = ['Olá! Gostaria de fazer um pedido 🍔\n'];
    entries.forEach(({ item, qty }) => lines.push(`• ${qty}× ${item.nome} — ${fmt(item.preco * qty)}`));
    lines.push(`\n*Total: ${fmt(totalVal)}*`);
    checkoutBtn.href = `https://wa.me/5547999998888?text=${encodeURIComponent(lines.join('\n'))}`;
  }
}

/* Open / close */
function openCart()  { cartDrawer.classList.add('open'); cartOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCart() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open'); document.body.style.overflow = ''; }

cartTrigger.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

/* ── MOBILE NAV LINKS CLOSE ─────────────────── */
document.querySelectorAll('.mobile-nav a').forEach(a => {
  a.addEventListener('click', closeCart);
});

/* ── TUBARÃO — APARECE COM ANIMAÇÃO AO CARREGAR ── */
(function () {
  const shark = document.getElementById('sharkImg');
  const glow  = document.getElementById('sharkGlow');
  if (!shark) return;

  /* Garante que começa escondido */
  shark.classList.add('shark-hidden');
  if (glow) glow.classList.add('shark-glow-hidden');

  /* Dispara a entrada logo após o carregamento */
  setTimeout(() => {
    shark.classList.remove('shark-hidden');
    shark.classList.add('shark-visible');
    if (glow) {
      glow.classList.remove('shark-glow-hidden');
      glow.classList.add('shark-glow-visible');
    }
  }, 300);
})();

/* ── MODAL DE ENDEREÇO ─────────────────────────
   Barra estilo iFood no header
   ─────────────────────────────────────────────── */
let tipoEntregaSelecionado = 'delivery';

function abrirModalEndereco() {
  document.getElementById('modalEnderecoOverlay').classList.add('aberto');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    const input = document.getElementById('inputEnderecoModal');
    if (input) input.focus();
  }, 200);
}

function fecharModalEnderecoBtn() {
  document.getElementById('modalEnderecoOverlay').classList.remove('aberto');
  document.body.style.overflow = '';
}

function fecharModalEndereco(e) {
  if (e.target === document.getElementById('modalEnderecoOverlay')) {
    fecharModalEnderecoBtn();
  }
}

function selecionarTipoEntrega(tipo) {
  tipoEntregaSelecionado = tipo;
  document.getElementById('btnDelivery').classList.toggle('ativa', tipo === 'delivery');
  document.getElementById('btnRetirada').classList.toggle('ativa', tipo === 'retirada');
  document.getElementById('campoEndereco').style.display  = tipo === 'delivery'  ? 'block' : 'none';
  document.getElementById('campoRetirada').style.display  = tipo === 'retirada'  ? 'block' : 'none';
}

function confirmarEndereco() {
  let texto = '';
  if (tipoEntregaSelecionado === 'delivery') {
    const rua  = document.getElementById('inputEnderecoModal').value.trim();
    const comp = document.getElementById('inputComplementoModal').value.trim();
    if (!rua) {
      document.getElementById('inputEnderecoModal').focus();
      document.getElementById('inputEnderecoModal').style.borderColor = 'var(--orange)';
      return;
    }
    texto = comp ? `${rua}, ${comp}` : rua;
  } else {
    texto = 'Retirada no local';
  }

  /* Atualiza o botão do header */
  document.getElementById('enderecoValor').textContent = texto;

  /* Salva em sessionStorage para o cardápio usar */
  sessionStorage.setItem('dbillys_endereco', texto);
  sessionStorage.setItem('dbillys_tipo_entrega', tipoEntregaSelecionado);

  fecharModalEnderecoBtn();
}

/* Ao carregar: restaura endereço se já foi preenchido */
(function restaurarEndereco() {
  const saved = sessionStorage.getItem('dbillys_endereco');
  if (saved) {
    const el = document.getElementById('enderecoValor');
    if (el) el.textContent = saved;
  }
})();
