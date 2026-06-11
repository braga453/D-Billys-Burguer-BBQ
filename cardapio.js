// ============================================
// CARDÁPIO — D'BILLY'S BURGUER & BBQ
// ============================================

// ── TAGS: 'vegetariano', 'semGluten', 'semLactose', 'semBacon', 'picante' ──
// Nota: pão brioche contém glúten/lactose em todos os itens.
// 'semGluten' indica itens naturalmente sem glúten (porções, bebidas)
// 'semLactose' indica ausência de queijo/laticínios no preparo base

const CARDAPIO = {

    burguerDefumado: [
        { id: 1, nome: "Imperador", descricao: "Pão brioche, Hambúrguer Angus (170g) defumado, duplo cheddar, costela defumada e desfiada, cebola caramelizada, três onion rings e maionese especial da casa.", preco: 59.00, destaque: true, foto: "img/imperador.jpg", tags: [] },
        { id: 2, nome: "Billy Gouda", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, 04 almofadinhas de queijo gouda, bacon crocante e sequinho e maionese especial da casa.", preco: 55.00, destaque: false, foto: "img/billy-gouda.jpg", tags: [] },
        { id: 3, nome: "Billy Havaí", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, abacaxi na chapa, bacon triturado, couve crispy e maionese especial da casa.", preco: 52.00, destaque: false, foto: "img/billy-havai.jpg", tags: [] },
        { id: 4, nome: "Billy Catupiry Bacon", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, 80g catupiry empanado, bacon crocante e sequinho e maionese especial da casa.", preco: 53.00, destaque: false, foto: "img/billy-catupiry-bacon.jpg", tags: [] },
        { id: 5, nome: "Billy Tasty", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, smash (70g) + 01 fatia de cheddar, bacon sequinho e crocante, cebola roxa, alface americana picada e maionese especial da casa.", preco: 52.00, destaque: false, foto: "img/billy-tasty.jpg", tags: [] },
        { id: 6, nome: "Billy da Casa", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, smash (70g) + 01 fatia de cheddar, bacon sequinho e crocante, cebola onion e maionese especial da casa.", preco: 53.00, destaque: false, foto: "img/billy-da-casa.jpg", tags: [] },
        { id: 7, nome: "Billy Double Gorgon", descricao: "Pão brioche, 02 hambúrgueres Angus (170g cada) defumado, 01 fatia de cheddar, 02 generosas fatias de gorgonzola, alface americana picada, cebola roxa sem acidez e maionese especial da casa.", preco: 57.00, destaque: false, foto: "img/billy-double-gorgon.jpg", tags: [] },
        { id: 8, nome: "Billy Burguer Duplo", descricao: "Pão brioche selado, 02 hambúrgueres Angus (170g cada) defumado, 04 fatias queijo cheddar e maionese especial da casa.", preco: 50.00, destaque: false, foto: "img/billy-burguer-duplo.jpg", tags: [] },
        { id: 9, nome: "Billy Bacon Caramelizado", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, bacon sequinho e crocante, cebola roxa caramelizada no barbecue e maionese especial da casa.", preco: 42.00, destaque: false, foto: "img/billy-bacon-caramelizado.jpg", tags: [] },
        { id: 10, nome: "Billy Bacon com Picles", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, bacon crocante, picles artesanal e maionese especial da casa.", preco: 40.00, destaque: false, foto: "img/billy-bacon-com-picles.jpg", tags: [] },
        { id: 11, nome: "Billy Salad", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar, alface americana picada, tomate, cebola roxa sem acidez, picles artesanal e maionese especial da casa.", preco: 40.00, destaque: false, foto: "img/billy-salad.jpg", tags: [] },
        { id: 12, nome: "Billy Burguer Simples", descricao: "Pão brioche, hambúrguer Angus (170g) defumado, duplo cheddar e maionese especial da casa.", preco: 37.00, destaque: false, foto: "img/billy-burguer-simples.jpg", tags: [] }
    ],

    burguerSmash: [
        { id: 20, nome: "Triplo Smash Egg", descricao: "Pão brioche, 03 hambúrgueres Angus (70g cada), triplo cheddar, ovo na chapa, bacon crocante e sequinho e maionese especial da casa.", preco: 53.00, destaque: true, foto: "img/triplo-smash-egg.jpg", tags: [] },
        { id: 21, nome: "Triplo Smash Bacon", descricao: "Pão brioche, 03 hambúrgueres Angus (70g cada), triplo cheddar, bacon crocante e sequinho, picles artesanal e maionese especial da casa.", preco: 52.00, destaque: false, foto: "img/triplo-smash-bacon.jpg", tags: [] },
        { id: 22, nome: "Triplo Smash Salad", descricao: "Pão brioche, 03 hambúrgueres Angus (70g cada), triplo cheddar, alface americana picada, tomate, cebola roxa sem acidez, picles artesanal e maionese especial da casa.", preco: 51.00, destaque: false, foto: "img/triplo-smash-salad.jpg", tags: [] },
        { id: 23, nome: "Smash Gouda", descricao: "Pão brioche, 02 hambúrgueres Angus (70g cada), duplo cheddar, 03 almofadinhas de queijo gouda, bacon crocante e sequinho e maionese especial da casa.", preco: 47.00, destaque: false, foto: "img/smash-gouda.jpg", tags: [] },
        { id: 24, nome: "Smash Bacon", descricao: "Pão brioche, 02 hambúrgueres Angus (70g cada), duplo cheddar, bacon crocante e sequinho, picles artesanal e maionese especial da casa.", preco: 39.00, destaque: false, foto: "img/smash-bacon.jpg", tags: [] },
        { id: 25, nome: "Smash Salad", descricao: "Pão brioche, 02 hambúrgueres Angus (70g cada), duplo cheddar, alface americana picada, tomate, cebola roxa, picles artesanal e maionese especial da casa.", preco: 39.00, destaque: false, foto: "img/smash-salad.jpg", tags: [] },
        { id: 26, nome: "Smash Kids", descricao: "Pão brioche, 1 hambúrguer Angus (70g) e uma fatia de queijo cheddar.", preco: 25.00, destaque: false, foto: "img/smash-kids.jpg", tags: [] }
    ],

    burguerFrango: [
        { id: 30, nome: "Chicken Salad", descricao: "Pão brioche, hambúrguer de peito de frango empanado (110g), tomate, cebola roxa, alface picada, picles artesanal e maionese especial da casa.", preco: 38.00, destaque: false, foto: "img/chicken-salad.jpg", tags: ['semBacon'] },
        { id: 31, nome: "Chicken Bacon Caramelizado", descricao: "Pão brioche, hambúrguer de peito de frango empanado (110g), bacon sequinho e crocante, cebola caramelizada no barbecue e maionese especial da casa.", preco: 38.00, destaque: false, foto: "img/chicken-bacon-caramelizado.jpg", tags: [] },
        { id: 32, nome: "Chicken Supremo", descricao: "Pão brioche, hambúrguer de peito de frango empanado (160g), bacon sequinho e crocante, tomate, cebola roxa, alface picada, picles artesanal e maionese especial da casa.", preco: 46.00, destaque: true, foto: "img/chicken-supremo.jpg", tags: [] }
    ],

    burguerVegetariano: [
        { id: 40, nome: "Billy Vegetarian Salad", descricao: "Pão brioche, hambúrguer 100% vegetal (110g), duplo cheddar, alface picada, cebola roxa sem acidez, tomate, picles artesanal e maionese especial da casa.", preco: 37.00, destaque: false, foto: "img/billy-vegetarian-salad.jpg", tags: ['vegetariano', 'semBacon'] },
        { id: 41, nome: "Billy Vegetarian Onion", descricao: "Pão brioche, hambúrguer 100% vegetal (110g), duplo cheddar, cebola onion e maionese especial da casa.", preco: 37.00, destaque: false, foto: "img/billy-vegetarian-onion.jpg", tags: ['vegetariano', 'semBacon'] }
    ],

    porcoes: [
        { id: 50, nome: "Porção Grande de Pulled Pork", descricao: "Porção grande de batata palito com copa lombo defumado na Pit Smoker e desfiado.", preco: 45.00, destaque: true, foto: "img/porcao-grande-de-pulled-pork.jpg", tags: ['semGluten', 'semLactose'] },
        { id: 51, nome: "Porção Grande de Batata com Parmesão", descricao: "Porção de batata palito com parmesão La Paulina ralado, acompanha molho de tomate italiano.", preco: 45.00, destaque: false, foto: "img/porcao-grande-de-batata-com-parmesao.jpg", tags: ['semGluten', 'vegetariano'] },
        { id: 52, nome: "Porção Grande Batata c/ Cheddar & Bacon", descricao: "Porção para duas pessoas com batata palito, cheddar cremoso e bacon crocante.", preco: 37.00, destaque: false, foto: "img/porcao-grande-de-batata-cheddar--bacon.jpg", tags: ['semGluten'] },
        { id: 53, nome: "Porção de Nuggets", descricao: "9 unidades (200g aprox.), não acompanha molho.", preco: 30.00, destaque: false, foto: "img/porcao-de-nuggets.jpg", tags: ['semLactose'] },
        { id: 54, nome: "Porção Pequena de Queijo Gouda", descricao: "7 unidades de almofadinhas de queijo gouda, não acompanha molho.", preco: 24.00, destaque: false, foto: "img/porcao-pequena-de-queijo-gouda.jpg", tags: ['vegetariano', 'semGluten'] },
        { id: 55, nome: "Porção de Batata Palito", descricao: "Porção individual de batata palito crocante.", preco: 17.00, destaque: false, foto: "img/porcao-de-batata-palito.jpg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 56, nome: "Porção de Cebola Onion", descricao: "9 unidades de cebola onion crocante, não acompanha molho.", preco: 17.00, destaque: false, foto: "img/porcao-de-cebola-onion.jpg", tags: ['vegetariano', 'semBacon'] },
        { id: 57, nome: "Porção de Buffalo Wings", descricao: "Alinha de frango na Pit Smoker, defumada e com molho buffalo picante. Acompanha molho ranch.", preco: 45.00, destaque: false, foto: "img/porcao-de-buffalo-wings.jpg", tags: ['semGluten', 'semLactose', 'picante'] }
    ],

    bebidas: [
        { id: 70, nome: "Água Mineral", descricao: "Água mineral gelada.", preco: 5.00, destaque: false, foto: "img/bebida-agua.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 71, nome: "Suco Del Valle", descricao: "Suco Del Valle gelado. Consulte os sabores disponíveis.", preco: 6.00, destaque: false, foto: "img/bebida-suco.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 72, nome: "Refri 350ml", descricao: "Refrigerante lata 350ml gelado. Consulte os sabores disponíveis.", preco: 7.00, destaque: false, foto: "img/bebida-refri.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 73, nome: "Coca-Cola 2L", descricao: "Coca-Cola 2 litros gelada.", preco: 15.00, destaque: false, foto: "img/bebida-coca2l.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 74, nome: "Coca-Cola Zero 2L", descricao: "Coca-Cola Zero 2 litros gelada.", preco: 15.00, destaque: false, foto: "img/bebida-coca-zero2l.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 75, nome: "BC Pils 350ml", descricao: "Cerveja artesanal Barra Sul, para quem procura uma Pilsen que utiliza apenas do Lúpulo americano Cascade em sua produção, acrescentando um sabor delicioso ao final.", preco: 12.00, destaque: false, foto: "img/bebida-cerveja.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 76, nome: "NZ Pilsner 350ml", descricao: "Cerveja artesanal Barra Sul, de baixo amargor e corpo médio, que expõe o brilho dos lúpulos neozelandeses utilizados em sua produção.", preco: 13.00, destaque: false, foto: "img/bebida-cerveja.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 77, nome: "BS Premium Lager 350ml", descricao: "Cerveja artesanal Barra Sul, mistura lúpulos da República Tcheca em uma perfeita combinação de maltes. Leve, saborosa e ideal para dias intensos de verão.", preco: 14.00, destaque: true, foto: "img/bebida-cerveja.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 78, nome: "Low Cal Session IPA 350ml", descricao: "Cerveja artesanal Barra Sul, uma session IPA de baixa caloria, seguindo a tendência americana de cervejas leves, de menor graduação alcoólica e amargor moderado, sem prejuízo de sabor e aromas.", preco: 16.50, destaque: false, foto: "img/bebida-cerveja.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 79, nome: "Juicy IPA 350ml", descricao: "Cerveja artesanal Barra Sul, uma cerveja de alta lupulagem, com amargor moderado e corpo leve, adaptando o famoso estilo New England IPA ao clima sub-tropical.", preco: 19.00, destaque: false, foto: "img/bebida-cerveja.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] },
        { id: 80, nome: "Double IPA True Believers 350ml", descricao: "Cerveja artesanal Barra Sul, com altas cargas de lúpulos aromáticos no final da fervura e Dry Hopping. Uma Double IPA saborosa para os momentos especiais.", preco: 27.00, destaque: false, foto: "img/bebida-cerveja.svg", tags: ['semGluten', 'vegetariano', 'semLactose', 'semBacon'] }
    ]
};

// ── CATEGORIAS QUE SÃO BURGERS (exibem opções de ponto, maionese, molhos, acréscimos) ──
const CATEGORIAS_BURGER = ['burguerDefumado', 'burguerSmash', 'burguerFrango', 'burguerVegetariano'];

// ── CONFIG DE TAGS / FILTROS ──
const TAG_CONFIG = {
    vegetariano: { label: '🌿 Vegetariano', cor: '#22c55e' },
    semGluten:   { label: '🌾 Sem Glúten',  cor: '#f59e0b' },
    semLactose:  { label: '🥛 Sem Lactose', cor: '#60a5fa' },
    semBacon:    { label: '🚫 Sem Bacon',   cor: '#a855f7' },
    picante:     { label: '🌶️ Picante',     cor: '#ef4444' }
};

// filtros ativos (conjunto) e termo de busca
let filtrosAtivos = new Set();
let termoBusca = '';

// ── OPÇÕES DO MODAL ──
const OPCOES = {
    ponto: [
        { label: 'Ao Ponto', preco: 0 },
        { label: 'Ponto Mais', preco: 0 },
        { label: 'Bem Passado', preco: 0 }
    ],
    maioneseVerde: [
        { label: 'Sim, quero maionese verde', preco: 2.00 },
        { label: 'Não, obrigado', preco: 0 }
    ],
    molhos: [
        { label: 'Maionese Verde', preco: 3.00 },
        { label: 'Molho Ketchup', preco: 3.00 },
        { label: 'Mostarda Amarela', preco: 3.00 },
        { label: 'Molho Barbecue', preco: 5.00 },
        { label: 'Molho Sweet Chilli', preco: 5.00 },
        { label: 'Cheddar Melt (60ml)', preco: 6.00 }
    ],
    acrescimos: [
        { label: 'Com ovo na chapa', preco: 5.00 },
        { label: 'Com cebola caramelizada no barbecue', preco: 6.00 },
        { label: 'Com 3 onion rings', preco: 6.00 },
        { label: 'Com bacon', preco: 8.00 },
        { label: 'Com salada (tomate, alface picada, cebola roxa e picles)', preco: 8.00 },
        { label: 'Com hambúrguer Smash (75g)', preco: 10.00 },
        { label: 'Com pimenta jalapeño', preco: 12.00 },
        { label: 'Com catupiry empanado 80g', preco: 16.00 },
        { label: 'Com hambúrguer Defumado (170g)', preco: 20.00 }
    ]
};

// ── ESTADO DO MODAL ──
let modalState = {
    prod: null,
    isBurger: false,
    ponto: null,
    maioneseVerde: null,
    molhos: {},   // { index: qty }
    acrescimos: {}, // { index: qty }
    obs: ''
};

// ── WHATSAPP ──
const WHATSAPP_NUM = '5547999999999';

// ── CARRINHO ──
let carrinho = {};
let categoriaAtual = 'burguerDefumado';

// ============================================
// RENDERIZAR PRODUTOS
// ============================================
function renderizarProdutos(categoria) {
    categoriaAtual = categoria;
    const grid = document.getElementById('produtosGrid');
    let produtos = CARDAPIO[categoria];
    grid.innerHTML = '';

    if (!produtos || produtos.length === 0) {
        grid.innerHTML = '<p style="color:var(--text-muted); padding:40px 0; grid-column:1/-1; text-align:center;">Em breve novidades aqui!</p>';
        return;
    }

    // Aplica filtros de dieta
    if (filtrosAtivos.size > 0) {
        produtos = produtos.filter(p =>
            [...filtrosAtivos].every(f => (p.tags || []).includes(f))
        );
    }

    // Aplica busca por texto
    if (termoBusca) {
        const q = termoBusca.toLowerCase();
        produtos = produtos.filter(p =>
            p.nome.toLowerCase().includes(q) ||
            p.descricao.toLowerCase().includes(q)
        );
    }

    if (produtos.length === 0) {
        const msg = termoBusca
            ? `Nenhum resultado para "<strong>${termoBusca}</strong>"`
            : 'Nenhum item com os filtros selecionados';
        grid.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:60px 20px; color:var(--text-muted);">
                <div style="font-size:2.5rem; margin-bottom:12px; opacity:.4;">🔍</div>
                <p style="font-weight:800; font-size:1rem; color:var(--text);">${msg}</p>
                <p style="font-size:.85rem; margin-top:6px;">Tente outros termos ou limpe os filtros</p>
            </div>`;
        return;
    }

    produtos.forEach(prod => {
        const card = criarCard(prod);
        grid.appendChild(card);
    });
}

function criarCard(prod) {
    const div = document.createElement('div');
    div.className = 'card-produto';
    div.id = 'card-' + prod.id;

    const qty = carrinho[prod.id] ? carrinho[prod.id].reduce((s, i) => s + i.qty, 0) : 0;
    const isBurger = CATEGORIAS_BURGER.includes(categoriaAtual);
    const tags = prod.tags || [];

    const tagsHTML = tags.length > 0
        ? `<div class="card-tags">${tags.map(t => `<span class="card-tag" style="--tag-cor:${TAG_CONFIG[t]?.cor||'#888'}">${TAG_CONFIG[t]?.label||t}</span>`).join('')}</div>`
        : '';

    div.innerHTML = `
        <div class="card-foto-wrap" onclick="abrirModal(${prod.id})" style="cursor:zoom-in;">
            <img src="${prod.foto}" alt="${prod.nome}" loading="lazy" onerror="this.onerror=null; this.src='img/imperador.jpg';">
            <div class="foto-zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
            ${prod.destaque ? '<span class="badge-destaque">⭐ Destaque</span>' : ''}
        </div>
        <div class="card-info">
            <p class="card-nome">${prod.nome}</p>
            <p class="card-desc">${prod.descricao}</p>
            ${tagsHTML}
            <div class="card-rodape">
                <span class="card-preco">R$ ${fmt(prod.preco)}</span>
                <div class="ctrl-qty" id="qty-${prod.id}">
                    ${renderQtyCard(prod.id, qty, isBurger)}
                </div>
            </div>
        </div>
    `;
    return div;
}

function renderQtyCard(id, qty, isBurger) {
    if (isBurger) {
        // Burgers sempre abrem o modal
        if (qty > 0) {
            return `
                <button class="btn-qty btn-menos" onclick="event.stopPropagation(); removerUltimoBurger(${id})">−</button>
                <span class="qty-valor">${qty}</span>
                <button class="btn-qty btn-mais" onclick="event.stopPropagation(); abrirModal(${id})">+</button>
            `;
        }
        return `<button class="btn-qty btn-mais" onclick="event.stopPropagation(); abrirModal(${id})">+</button>`;
    } else {
        if (qty > 0) {
            return `
                <button class="btn-qty btn-menos" onclick="diminuir(${id})">−</button>
                <span class="qty-valor">${qty}</span>
                <button class="btn-qty btn-mais" onclick="adicionar(${id})">+</button>
            `;
        }
        return `<button class="btn-qty btn-mais" onclick="adicionar(${id})">+</button>`;
    }
}

// ============================================
// MODAL DE PRODUTO
// ============================================
function abrirModal(id) {
    const prod = buscarProd(id);
    if (!prod) return;

    const isBurger = CATEGORIAS_BURGER.some(cat => CARDAPIO[cat].find(p => p.id === id));

    modalState = {
        prod,
        isBurger,
        ponto: null,
        maioneseVerde: null,
        molhos: {},
        acrescimos: {},
        obs: ''
    };

    // Reseta completamente o modal antes de abrir
    const modal = document.getElementById('modalProduto');
    const overlay = document.getElementById('overlayModal');
    modal.classList.remove('aberto');
    overlay.classList.remove('visivel');

    renderizarModal(prod, isBurger);

    // Pequeno delay para garantir que o CSS de transição funcione corretamente
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            overlay.classList.add('visivel');
            modal.classList.add('aberto');
        });
    });

    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    const modal = document.getElementById('modalProduto');
    const overlay = document.getElementById('overlayModal');
    modal.classList.remove('aberto');
    overlay.classList.remove('visivel');
    document.body.style.overflow = '';
    // Limpa o conteúdo após a animação
    setTimeout(() => { modal.innerHTML = ''; }, 400);
}

function renderizarModal(prod, isBurger) {
    const modal = document.getElementById('modalProduto');

    let opcoesHTML = '';

    if (isBurger) {
        // Ponto da carne
        opcoesHTML += `
        <div class="modal-secao">
            <div class="modal-secao-header">
                <div>
                    <p class="modal-secao-titulo">Qual o ponto da Carne?</p>
                    <p class="modal-secao-sub">Escolha 1 opção</p>
                </div>
                <span class="badge-obrig" id="badge-ponto">0/1 <span class="obrig-tag">OBRIGATÓRIO</span></span>
            </div>
            <div class="modal-opcoes-lista" id="lista-ponto">
                ${OPCOES.ponto.map((op, i) => `
                <label class="modal-opcao-radio" onclick="selecionarPonto(${i})">
                    <div class="opcao-radio-info">
                        <span class="opcao-radio-label">${op.label}</span>
                        <span class="opcao-radio-preco">${op.preco > 0 ? '+ R$ ' + fmt(op.preco) : 'Grátis'}</span>
                    </div>
                    <div class="radio-circle" id="radio-ponto-${i}"></div>
                </label>`).join('')}
            </div>
        </div>`;

        // Maionese verde
        opcoesHTML += `
        <div class="modal-secao">
            <div class="modal-secao-header">
                <div>
                    <p class="modal-secao-titulo">Gostaria da maionese verde?</p>
                    <p class="modal-secao-sub">Escolha 1 opção</p>
                </div>
                <span class="badge-obrig" id="badge-maionese">0/1 <span class="obrig-tag">OBRIGATÓRIO</span></span>
            </div>
            <div class="modal-opcoes-lista" id="lista-maionese">
                ${OPCOES.maioneseVerde.map((op, i) => `
                <label class="modal-opcao-radio" onclick="selecionarMaionese(${i})">
                    <div class="opcao-radio-info">
                        <span class="opcao-radio-label">${op.label}</span>
                        <span class="opcao-radio-preco">${op.preco > 0 ? '+ R$ ' + fmt(op.preco) : 'Grátis'}</span>
                    </div>
                    <div class="radio-circle" id="radio-maionese-${i}"></div>
                </label>`).join('')}
            </div>
        </div>`;

        // Molhos adicionais
        opcoesHTML += `
        <div class="modal-secao">
            <div class="modal-secao-header">
                <div>
                    <p class="modal-secao-titulo">Molho adicional</p>
                    <p class="modal-secao-sub">Escolha até 4 opções</p>
                </div>
                <span class="badge-opcional">OPCIONAL</span>
            </div>
            <div class="modal-opcoes-lista">
                ${OPCOES.molhos.map((op, i) => `
                <div class="modal-opcao-counter">
                    <div class="opcao-radio-info">
                        <span class="opcao-radio-label">${op.label}</span>
                        <span class="opcao-radio-preco">+ R$ ${fmt(op.preco)}</span>
                    </div>
                    <div class="ctrl-qty-mini">
                        <button class="btn-qty-mini btn-menos" onclick="alterarMolho(${i}, -1)">−</button>
                        <span class="qty-mini-val" id="molho-qty-${i}">0</span>
                        <button class="btn-qty-mini btn-mais" onclick="alterarMolho(${i}, 1)">+</button>
                    </div>
                </div>`).join('')}
            </div>
        </div>`;

        // Acréscimos
        opcoesHTML += `
        <div class="modal-secao">
            <div class="modal-secao-header">
                <div>
                    <p class="modal-secao-titulo">Acréscimos</p>
                    <p class="modal-secao-sub">Escolha até 5 opções</p>
                </div>
                <span class="badge-opcional">OPCIONAL</span>
            </div>
            <div class="modal-opcoes-lista">
                ${OPCOES.acrescimos.map((op, i) => `
                <div class="modal-opcao-counter">
                    <div class="opcao-radio-info">
                        <span class="opcao-radio-label">${op.label}</span>
                        <span class="opcao-radio-preco">+ R$ ${fmt(op.preco)}</span>
                    </div>
                    <div class="ctrl-qty-mini">
                        <button class="btn-qty-mini btn-menos" onclick="alterarAcrescimo(${i}, -1)">−</button>
                        <span class="qty-mini-val" id="acrescimo-qty-${i}">0</span>
                        <button class="btn-qty-mini btn-mais" onclick="alterarAcrescimo(${i}, 1)">+</button>
                    </div>
                </div>`).join('')}
            </div>
        </div>`;
    }

    // Observações
    opcoesHTML += `
    <div class="modal-secao">
        <div class="modal-secao-header">
            <div>
                <p class="modal-secao-titulo">Alguma observação?</p>
                <p class="modal-secao-sub">Opcional</p>
            </div>
        </div>
        <textarea class="modal-obs-input" id="modalObs" maxlength="500" placeholder="Escreva aqui..."
            oninput="modalState.obs = this.value; document.getElementById('obsCount').textContent = this.value.length"></textarea>
        <p class="obs-counter"><span id="obsCount">0</span>/500</p>
    </div>`;

    modal.innerHTML = `
        <button class="modal-fechar" onclick="fecharModal()"><i class="fa-solid fa-xmark"></i></button>
        <div class="modal-foto-wrap">
            <img src="${prod.foto}" alt="${prod.nome}" onerror="this.onerror=null; this.src='img/imperador.jpg';">
            ${prod.destaque ? '<span class="badge-destaque">⭐ Destaque</span>' : ''}
        </div>
        <div class="modal-corpo">
            <div class="modal-topo-info">
                <h2 class="modal-nome">${prod.nome}</h2>
                <p class="modal-desc">${prod.descricao}</p>
                <p class="modal-preco-base">R$ ${fmt(prod.preco)}</p>
            </div>
            ${opcoesHTML}
        </div>
        <div class="modal-footer">
            <div class="modal-footer-total">
                <span>Total</span>
                <strong id="modalTotal">R$ ${fmt(prod.preco)}</strong>
            </div>
            <button class="btn-finalizar btn-modal-add" onclick="adicionarDoModal()">
                <i class="fa-solid fa-cart-plus"></i> Adicionar ao Pedido
            </button>
        </div>
    `;
}

function selecionarPonto(i) {
    modalState.ponto = i;
    OPCOES.ponto.forEach((_, idx) => {
        const el = document.getElementById('radio-ponto-' + idx);
        if (el) el.classList.toggle('selecionado', idx === i);
    });
    document.getElementById('badge-ponto').innerHTML = `1/1 <span class="obrig-tag obrig-ok">✓</span>`;
    atualizarTotalModal();
}

function selecionarMaionese(i) {
    modalState.maioneseVerde = i;
    OPCOES.maioneseVerde.forEach((_, idx) => {
        const el = document.getElementById('radio-maionese-' + idx);
        if (el) el.classList.toggle('selecionado', idx === i);
    });
    document.getElementById('badge-maionese').innerHTML = `1/1 <span class="obrig-tag obrig-ok">✓</span>`;
    atualizarTotalModal();
}

function alterarMolho(i, delta) {
    const totalMolhos = Object.values(modalState.molhos).reduce((s, v) => s + v, 0);
    const atual = modalState.molhos[i] || 0;
    if (delta > 0 && totalMolhos >= 4) return;
    const novo = Math.max(0, atual + delta);
    if (novo === 0) delete modalState.molhos[i];
    else modalState.molhos[i] = novo;
    const el = document.getElementById('molho-qty-' + i);
    if (el) el.textContent = novo;
    atualizarTotalModal();
}

function alterarAcrescimo(i, delta) {
    const totalAcres = Object.values(modalState.acrescimos).reduce((s, v) => s + v, 0);
    const atual = modalState.acrescimos[i] || 0;
    if (delta > 0 && totalAcres >= 5) return;
    const novo = Math.max(0, atual + delta);
    if (novo === 0) delete modalState.acrescimos[i];
    else modalState.acrescimos[i] = novo;
    const el = document.getElementById('acrescimo-qty-' + i);
    if (el) el.textContent = novo;
    atualizarTotalModal();
}

function atualizarTotalModal() {
    const prod = modalState.prod;
    let total = prod.preco;

    if (modalState.ponto !== null)
        total += OPCOES.ponto[modalState.ponto].preco;

    if (modalState.maioneseVerde !== null)
        total += OPCOES.maioneseVerde[modalState.maioneseVerde].preco;

    Object.entries(modalState.molhos).forEach(([i, qty]) => {
        total += OPCOES.molhos[i].preco * qty;
    });

    Object.entries(modalState.acrescimos).forEach(([i, qty]) => {
        total += OPCOES.acrescimos[i].preco * qty;
    });

    const el = document.getElementById('modalTotal');
    if (el) el.textContent = 'R$ ' + fmt(total);
}

function adicionarDoModal() {
    const prod = modalState.prod;
    if (!prod) return;

    if (modalState.isBurger) {
        if (modalState.ponto === null) {
            alert('Por favor, escolha o ponto da carne!');
            return;
        }
        if (modalState.maioneseVerde === null) {
            alert('Por favor, responda sobre a maionese verde!');
            return;
        }
    }

    // Montar item com personalizações
    let precoFinal = prod.preco;
    let personalizacoes = [];

    if (modalState.isBurger) {
        const p = OPCOES.ponto[modalState.ponto];
        personalizacoes.push(`Ponto: ${p.label}`);
        if (p.preco > 0) precoFinal += p.preco;

        const m = OPCOES.maioneseVerde[modalState.maioneseVerde];
        personalizacoes.push(m.label);
        if (m.preco > 0) precoFinal += m.preco;

        Object.entries(modalState.molhos).forEach(([i, qty]) => {
            const op = OPCOES.molhos[i];
            precoFinal += op.preco * qty;
            personalizacoes.push(`${qty}× ${op.label}`);
        });

        Object.entries(modalState.acrescimos).forEach(([i, qty]) => {
            const op = OPCOES.acrescimos[i];
            precoFinal += op.preco * qty;
            personalizacoes.push(`${qty}× ${op.label}`);
        });
    }

    if (modalState.obs.trim()) {
        personalizacoes.push(`Obs: ${modalState.obs.trim()}`);
    }

    const item = {
        ...prod,
        precoFinal,
        personalizacoes,
        qty: 1,
        uid: Date.now() // ID único para cada entrada personalizada
    };

    if (!carrinho[prod.id]) carrinho[prod.id] = [];
    carrinho[prod.id].push(item);

    fecharModal();
    atualizarQtyCardBurger(prod.id);
    atualizarBadge();

    // Feedback visual
    mostrarToast(`${prod.nome} adicionado! 🍔`);

    if (document.getElementById('drawerCarrinho').classList.contains('aberto')) {
        renderizarCarrinho();
    }
}

function mostrarToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('visivel');
    setTimeout(() => t.classList.remove('visivel'), 2500);
}

// ============================================
// CARRINHO — PORÇÕES (sem modal)
// ============================================
function adicionar(id) {
    const prod = buscarProd(id);
    if (!prod) return;
    if (!carrinho[id]) carrinho[id] = [];
    // Para porções, um item simples
    const existente = carrinho[id].find(i => i.uid === 'simple');
    if (existente) {
        existente.qty++;
    } else {
        carrinho[id].push({ ...prod, precoFinal: prod.preco, personalizacoes: [], qty: 1, uid: 'simple' });
    }
    atualizarQtyUI(id);
    atualizarBadge();
    if (document.getElementById('drawerCarrinho').classList.contains('aberto')) renderizarCarrinho();
}

function diminuir(id) {
    if (!carrinho[id]) return;
    const simples = carrinho[id].find(i => i.uid === 'simple');
    if (simples) {
        simples.qty--;
        if (simples.qty <= 0) carrinho[id] = carrinho[id].filter(i => i.uid !== 'simple');
    }
    if (carrinho[id].length === 0) delete carrinho[id];
    atualizarQtyUI(id);
    atualizarBadge();
    if (document.getElementById('drawerCarrinho').classList.contains('aberto')) renderizarCarrinho();
}

function remover(uid, prodId) {
    if (!carrinho[prodId]) return;
    // uid vem do HTML como string; item.uid pode ser número (Date.now()) ou 'simple'
    // Comparar com == para ignorar diferença de tipo, exceto 'simple' que já é string
    carrinho[prodId] = carrinho[prodId].filter(i => String(i.uid) !== String(uid));
    if (carrinho[prodId].length === 0) delete carrinho[prodId];
    atualizarQtyCardBurger(prodId);
    atualizarQtyUI(prodId);
    atualizarBadge();
    renderizarCarrinho();
}

function removerUltimoBurger(id) {
    if (!carrinho[id] || carrinho[id].length === 0) return;
    carrinho[id].pop();
    if (carrinho[id].length === 0) delete carrinho[id];
    atualizarQtyCardBurger(id);
    atualizarBadge();
    if (document.getElementById('drawerCarrinho').classList.contains('aberto')) renderizarCarrinho();
}

function buscarProd(id) {
    for (const cat in CARDAPIO) {
        const p = CARDAPIO[cat].find(x => x.id === id);
        if (p) return p;
    }
    return null;
}

function atualizarQtyUI(id) {
    const el = document.getElementById('qty-' + id);
    if (!el) return;
    const qty = carrinho[id] ? carrinho[id].reduce((s, i) => s + i.qty, 0) : 0;
    el.innerHTML = renderQtyCard(id, qty, false);
}

function atualizarQtyCardBurger(id) {
    const el = document.getElementById('qty-' + id);
    if (!el) return;
    const qty = carrinho[id] ? carrinho[id].reduce((s, i) => s + i.qty, 0) : 0;
    el.innerHTML = renderQtyCard(id, qty, true);
}

function atualizarBadge() {
    const total = Object.values(carrinho).reduce((s, arr) => s + arr.reduce((ss, i) => ss + i.qty, 0), 0);
    document.getElementById('badgeCount').textContent = total;
}

// ============================================
// DRAWER CARRINHO
// ============================================
function abrirCarrinho() {
    document.getElementById('overlayCarrinho').classList.add('visivel');
    document.getElementById('drawerCarrinho').classList.add('aberto');
    renderizarCarrinho();
}

function fecharCarrinho() {
    document.getElementById('overlayCarrinho').classList.remove('visivel');
    document.getElementById('drawerCarrinho').classList.remove('aberto');
}

function renderizarCarrinho() {
    const body = document.getElementById('drawerBody');
    const footer = document.getElementById('drawerFooter');
    const todosItens = Object.values(carrinho).flat();

    if (todosItens.length === 0) {
        body.innerHTML = `
            <div class="carrinho-vazio">
                <div class="vazio-icon">🛒</div>
                <p>Carrinho vazio</p>
                <span>Adicione itens para continuar</span>
            </div>`;
        footer.style.display = 'none';
        return;
    }

    let html = '';
    let total = 0;

    todosItens.forEach(item => {
        const sub = item.precoFinal * item.qty;
        total += sub;
        const personStr = item.personalizacoes.length > 0
            ? `<p class="item-personalizacoes">${item.personalizacoes.join(' · ')}</p>` : '';
        html += `
            <div class="item-pedido">
                <img src="${item.foto}" alt="${item.nome}" onerror="this.onerror=null; this.src='img/imperador.jpg';">
                <div class="item-pedido-info">
                    <p class="item-pedido-nome">${item.nome}</p>
                    ${personStr}
                    <p class="item-pedido-unit">R$ ${fmt(item.precoFinal)} cada</p>
                    ${item.uid === 'simple' ? `
                    <div class="ctrl-qty" style="margin-top:8px; width:fit-content;">
                        <button class="btn-qty btn-menos" onclick="diminuir(${item.id})">−</button>
                        <span class="qty-valor">${item.qty}</span>
                        <button class="btn-qty btn-mais" onclick="adicionar(${item.id})">+</button>
                    </div>` : `<p class="qty-label">Qtd: ${item.qty}</p>`}
                </div>
                <div class="item-pedido-acoes">
                    <span class="item-pedido-total">R$ ${fmt(sub)}</span>
                    <button class="btn-remover-item" onclick="remover('${item.uid}', ${item.id})">
                        <i class="fa-solid fa-trash"></i> Remover
                    </button>
                </div>
            </div>`;
    });

    body.innerHTML = html;
    footer.style.display = 'block';
    document.getElementById('valorSubtotal').textContent = 'R$ ' + fmt(total);
}

// ============================================
// DRAWER FINALIZAÇÃO
// ============================================
function abrirFinalizacao() {
    fecharCarrinho();
    const overlay = document.getElementById('overlayFinal');
    const drawer = document.getElementById('drawerFinal');
    overlay.style.display = 'block';
    drawer.style.display = 'flex';
    setTimeout(() => {
        overlay.classList.add('visivel');
        drawer.classList.add('aberto');
    }, 10);
    atualizarResumo();

    const endSalvo  = sessionStorage.getItem('dbillys_endereco');
    const tipoSalvo = sessionStorage.getItem('dbillys_tipo_entrega');
    if (endSalvo && endSalvo !== 'Retirada no local') {
        const campo = document.getElementById('inputEndereco');
        if (campo && !campo.value) campo.value = endSalvo;
    }
    if (tipoSalvo) {
        const radio = document.querySelector(`input[name="entrega"][value="${tipoSalvo}"]`);
        if (radio) { radio.checked = true; toggleEndereco(radio); }
    }
}

function fecharFinalizacao() {
    const overlay = document.getElementById('overlayFinal');
    const drawer = document.getElementById('drawerFinal');
    overlay.classList.remove('visivel');
    drawer.classList.remove('aberto');
    setTimeout(() => {
        overlay.style.display = 'none';
        drawer.style.display = 'none';
    }, 350);
}

function voltarCarrinho() {
    fecharFinalizacao();
    setTimeout(abrirCarrinho, 360);
}

function toggleEndereco(radio) {
    const bloco = document.getElementById('blocoEndereco');
    bloco.style.display = radio.value === 'delivery' ? 'block' : 'none';
}

function toggleTroco(radio) {
    const bloco = document.getElementById('blocoTroco');
    bloco.style.display = radio.value === 'dinheiro' ? 'block' : 'none';
}

function atualizarResumo() {
    const todosItens = Object.values(carrinho).flat();
    const box = document.getElementById('resumoBox');
    let total = 0;
    let html = '<h5>📋 Resumo do Pedido</h5>';

    todosItens.forEach(item => {
        const sub = item.precoFinal * item.qty;
        total += sub;
        html += `<div class="resumo-linha">
            <span>${item.qty}× ${item.nome}</span>
            <span>R$ ${fmt(sub)}</span>
        </div>`;
        if (item.personalizacoes.length > 0) {
            html += `<div class="resumo-pers">${item.personalizacoes.join(' · ')}</div>`;
        }
    });

    html += `<div class="resumo-total"><span>TOTAL</span><span>R$ ${fmt(total)}</span></div>`;
    box.innerHTML = html;
}

// ============================================
// ENVIAR PEDIDO PELO WHATSAPP
// ============================================
function enviarWhatsApp() {
    const todosItens = Object.values(carrinho).flat();
    if (todosItens.length === 0) { alert('Carrinho vazio!'); return; }

    const entrega = document.querySelector('input[name="entrega"]:checked')?.value || 'delivery';
    const pagamento = document.querySelector('input[name="pagamento"]:checked')?.value || 'pix';
    const nome = document.getElementById('inputNome').value.trim();
    const endereco = document.getElementById('inputEndereco').value.trim();
    const complemento = document.getElementById('inputComplemento').value.trim();
    const troco = document.getElementById('inputTroco').value.trim();
    const obs = document.getElementById('inputObs').value.trim();

    if (!nome) { alert('Por favor, informe seu nome!'); document.getElementById('inputNome').focus(); return; }
    if (entrega === 'delivery' && !endereco) { alert('Por favor, informe o endereço de entrega!'); document.getElementById('inputEndereco').focus(); return; }

    let total = 0;
    let msg = `🦈 *NOVO PEDIDO — D'BILLY'S* 🍔\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `👤 *Cliente:* ${nome}\n\n`;
    msg += `📦 *Itens:*\n`;

    todosItens.forEach(item => {
        const sub = item.precoFinal * item.qty;
        total += sub;
        msg += `• ${item.qty}× ${item.nome} — R$ ${fmt(sub)}\n`;
        if (item.personalizacoes.length > 0) {
            item.personalizacoes.forEach(p => { msg += `   ↳ ${p}\n`; });
        }
    });

    msg += `\n💰 *TOTAL: R$ ${fmt(total)}*\n\n`;
    msg += `🚀 *Entrega:* ${entrega === 'delivery' ? '🛵 Delivery' : '🏪 Retirada no local'}\n`;

    if (entrega === 'delivery' && endereco) {
        msg += `📍 *Endereço:* ${endereco}`;
        if (complemento) msg += ` — ${complemento}`;
        msg += '\n';
    }

    const pagLabels = { pix: '💸 Pix', dinheiro: '💵 Dinheiro', cartao: '💳 Cartão na entrega' };
    msg += `💳 *Pagamento:* ${pagLabels[pagamento] || pagamento}\n`;
    if (pagamento === 'dinheiro' && troco) msg += `🪙 *Troco para:* ${troco}\n`;
    if (obs) msg += `\n📝 *Obs geral:* ${obs}\n`;
    msg += `\n━━━━━━━━━━━━━━━━━━━━`;

    // Gerar ID e salvar pedido para acompanhamento
    const orderId = gerarOrderId();
    const telefone = document.getElementById('inputTelefone') ? document.getElementById('inputTelefone').value.trim() : '';
    const enderecoFinal = entrega === 'delivery' ? (complemento ? `${endereco}, ${complemento}` : endereco) : 'Retirada no local';

    // Adiciona número do pedido na mensagem
    msg = `🦈 *NOVO PEDIDO — D'BILLY'S* 🍔\n🔖 *Pedido:* #${orderId}\n` + msg.replace(`🦈 *NOVO PEDIDO — D'BILLY'S* 🍔\n`, '');

    const orderData = {
        id: orderId,
        itens: todosItens,
        total,
        entrega,
        endereco: enderecoFinal,
        pagamento,
        nome,
        telefone,
        obs,
        status: 'enviado',
        eta: entrega === 'delivery' ? 25 : 15,
        createdAt: Date.now(),
        updatedAt: Date.now()
    };
    salvarPedido(orderData);
    salvarCliente(nome, telefone);

    // Limpar carrinho
    carrinho = {};
    atualizarBadge();

    // Abrir WhatsApp
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank');

    // Redirecionar para página de acompanhamento
    setTimeout(() => { window.location.href = `acompanhar.html?id=${orderId}`; }, 800);
}

// ============================================
// MUDAR CATEGORIA
// ============================================
function mudarCategoria(cat, btn) {
    document.querySelectorAll('.tab-cat').forEach(b => b.classList.remove('ativa'));
    btn.classList.add('ativa');
    // Limpa busca ao trocar aba
    limparBusca();
    renderizarProdutos(cat);
}

// ============================================
// BUSCA POR PRODUTO
// ============================================
function onBusca(inp) {
    termoBusca = inp.value.trim();
    const clearBtn = document.getElementById('buscaClear');
    if (clearBtn) clearBtn.classList.toggle('visivel', termoBusca.length > 0);
    renderizarProdutos(categoriaAtual);
}

function limparBusca() {
    termoBusca = '';
    const inp = document.getElementById('buscaInp');
    if (inp) inp.value = '';
    const clearBtn = document.getElementById('buscaClear');
    if (clearBtn) clearBtn.classList.remove('visivel');
    renderizarProdutos(categoriaAtual);
}

// ============================================
// DROPDOWN DE FILTROS
// ============================================
function toggleDropdown() {
    const dd = document.getElementById('filtroDropdown');
    if (dd) dd.classList.toggle('aberto');
}

// Fecha dropdown ao clicar fora
document.addEventListener('click', e => {
    const wrap = document.querySelector('.filtro-trigger-wrap');
    if (wrap && !wrap.contains(e.target)) {
        const dd = document.getElementById('filtroDropdown');
        if (dd) dd.classList.remove('aberto');
    }
});

function toggleFiltro(tag) {
    const opcao = document.getElementById('fopc-' + tag);
    if (filtrosAtivos.has(tag)) {
        filtrosAtivos.delete(tag);
        if (opcao) opcao.classList.remove('ativo');
    } else {
        filtrosAtivos.add(tag);
        if (opcao) opcao.classList.add('ativo');
    }
    atualizarBadgeFiltro();
    renderizarProdutos(categoriaAtual);
}

function atualizarBadgeFiltro() {
    const badge  = document.getElementById('filtroTriggerBadge');
    const trigger = document.getElementById('filtroTrigger');
    if (!badge || !trigger) return;
    const n = filtrosAtivos.size;
    if (n > 0) {
        badge.textContent = n;
        badge.classList.add('visivel');
        trigger.classList.add('tem-filtro');
    } else {
        badge.classList.remove('visivel');
        trigger.classList.remove('tem-filtro');
    }
}

function limparFiltros() {
    filtrosAtivos.clear();
    document.querySelectorAll('.filtro-opcao').forEach(el => el.classList.remove('ativo'));
    atualizarBadgeFiltro();
    renderizarProdutos(categoriaAtual);
}

// ============================================
// UTILITÁRIO
// ============================================
function fmt(val) {
    return val.toFixed(2).replace('.', ',');
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos('burguerDefumado');
});

// ============================================
// HELPERS DE ARMAZENAMENTO (acompanhamento + admin)
// ============================================
function gerarOrderId() {
    return 'DB' + Date.now().toString(36).toUpperCase();
}

function salvarPedido(orderData) {
    const orders = JSON.parse(localStorage.getItem('dbillys_orders') || '[]');
    orders.unshift(orderData);
    localStorage.setItem('dbillys_orders', JSON.stringify(orders.slice(0, 100)));
}

function salvarCliente(nome, telefone) {
    if (!telefone) return;
    const customers = JSON.parse(localStorage.getItem('dbillys_customers') || '[]');
    const idx = customers.findIndex(c => c.phone === telefone);
    if (idx !== -1) {
        customers[idx].name = nome;
        customers[idx].updatedAt = Date.now();
    } else {
        customers.push({ name: nome, phone: telefone, createdAt: Date.now() });
    }
    localStorage.setItem('dbillys_customers', JSON.stringify(customers));
}
