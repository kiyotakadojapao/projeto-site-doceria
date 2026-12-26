// ==================== DADOS DE PRODUTOS ====================
const products = [
    {
        id: 1,
        name: "Bolo de Pote Brigadeiro",
        category: "bolos",
        description: "Massa escura de chocolate 50% cacau, recheio e cobertura generosa do nosso brigadeiro gourmet cremoso. O sabor do chocolate que conforta.",
        price: "R$ 16,90",

        rating: 5,
        reviews: 21
    },
    {
        id: 2,
        name: "Copo da Felicidade Creme de avelã e brownie",
        category: "copos",
        description: "Um copo recheado de tentação! Brownie em pedaços, muito creme de Nutella, brigadeiro gourmet e chantilly cremoso.",
        price: "R$ 26,00",

        rating: 4.8,
        reviews: 17
    },
    {
        id: 3,
        name: "Bolo de Pote Ninho com Morango",
        category: "bolos",
        description: "Massa branca molhadinha, creme de Ninho puríssimo e morangos frescos em pedaços. Cremoso, leve e irresistível.",
        price: "R$ 18,90",

        rating: 5,
        reviews: 18
    },
    {
        id: 4,
        name: "Copo da Felicidade Oreo",
        category: "copos",
        description: "Camadas de creme especial, muito biscoito Oreo triturado e em pedaços, finalizado com cobertura de chocolate.",
        price: "R$ 26,00",

        rating: 4,
        reviews: 6
    },
    {
        id: 5,
        name: "Coxinha Brigadeiro com Morango",
        category: "doces",
        description: "clássica coxinha repaginada! Morango fresco inteiro, envolto no nosso brigadeiro gourmet cremoso e coberto com granulado.",
        price: "R$ 14,90",

        rating: 4.5,
        reviews: 10
    },
    {
        id: 6,
        name: "Pão Caseiro",
        category: "caseiros",
        description: "Feito no dia, com carinho. Maciez incomparável e sabor que só o pão feito em casa tem. Ideal para torrar ou comer com manteiga.",
        price: "R$ 15,00",

        rating: 5,
        reviews: 13
    },
    {
        id: 7,
        name: "Bolo de Pote Amendoim",
        category: "bolos",
        description: "Massa caseira, recheio cremoso e intenso de amendoim, com toque crocante.",
        price: "R$ 16,90",

        rating: 4.6,
        reviews: 8
    },
    {
        id: 8,
        name: "Bolo de Pote Prestígio",
        category: "bolos",
        description: "Massa de chocolate, recheio úmido de coco e cobertura de brigadeiro.",
        price: "R$ 16,90",

        rating: 4.8,
        reviews: 16
    },
    {
        id: 9,
        name: "Copo da Felicidade Creme com Uva",
        category: "copos",
        description: "Copo com camadas de creme suave, bolo e muitas uvas frescas e inteiras.",
        price: "R$ 26,00",

        rating: 4.3,
        reviews: 7
    },
    {
        id: 10,
        name: "Caldo Verde",
        category: "caseiros",
        description: "Caldo cremoso de batata, couve fatiada e calabresa defumada. Receita caseira para te aquecer no inverno.",
        price: "R$ 19,90",

        rating: 4.9,
        reviews: 20
    },
    {
        id: 11,
        name: "Copo da Felicidade Amendoim",
        category: "copos",
        description: "Bolo fofinho, creme de paçoca, muita pasta de amendoim e crocante de amendoim.",
        price: "R$ 26,00",

        rating: 5,
        reviews: 6
    },
    {
        id: 11,
        name: "Bombom de Morango",
        category: "doces",
        description: "Morango fresco inteiro, coberto com chocolate nobre e o nosso toque especial.",
        price: "R$ 11,90",

        rating: 4,
        reviews: 3
    },
];

function renderProducts(category = 'todos') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';

    const filtered = category === 'todos' 
        ? products 
        : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const stars = '⭐'.repeat(Math.floor(product.rating));
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${"images/" + product.category + ".svg"}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">${stars}</div>
                <p style="font-size: 0.8rem; color: #666; margin-bottom: 1rem;">(${product.reviews} avaliações)</p>
                <p class="product-price">${product.price}</p>

            </div>
        `;
        grid.appendChild(card);
    });
}

// ==================== RENDERIZAR DEPOIMENTOS ====================
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            // debug
            console.log('[initFilters] clicou no botão de categoria:', category);
            renderProducts(category);
        });
    });
}

// Categorias no index: salva a categoria no sessionStorage e redireciona
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const cat = card.getAttribute("data-category");
    const catNorm = String(cat || '').trim().toLowerCase();

    // salva na sessão (válido até fechar a aba)
    sessionStorage.setItem('selectedCategory', catNorm);

    // redireciona para produtos (sem querystring necessária)
    window.location.href = 'produtos.html';
  });
});
// Função que aplica filtro vindo do sessionStorage (ou da URL como fallback)
function applySavedCategoryFilter() {
  // primeiro tenta sessionStorage (vêm do index)
  let category = sessionStorage.getItem('selectedCategory');

  // fallback: se quiser usar querystring também
  if (!category) {
    const params = new URLSearchParams(window.location.search);
    category = params.get('categoria'); // pode ser null
  }

  if (!category) return;

  // normalizar
  category = String(category).trim().toLowerCase();
  console.log('[applySavedCategoryFilter] categoria detectada =', category);

  // encontrar botão correspondente e ativar visualmente
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const aliases = { cupcakes: 'copos', sobremesas: 'caseiros' };
  if (Object.hasOwn(aliases, category)) category = aliases[category];
  const targetBtn = filterBtns.find(b => String(b.dataset.category || '').trim().toLowerCase() === category);

  if (targetBtn) {
    // remove active de todos e ativa o correto (mesma lógica do initFilters)
    filterBtns.forEach(b => b.classList.remove('active'));
    targetBtn.classList.add('active');
    console.log('[applySavedCategoryFilter] botão ativado:', targetBtn.dataset.category);
  } else {
    sessionStorage.removeItem('selectedCategory');
    return;
  }

  // chama diretamente a função que já renderiza os produtos
  if (typeof renderProducts === 'function') {
    renderProducts(category);
  } else {
    // se renderProducts ainda não existir (ordem de carregamento), aguarda curto período
    let attempts = 0;
    const waiter = setInterval(() => {
      attempts++;
      if (typeof renderProducts === 'function') {
        clearInterval(waiter);
        renderProducts(category);
      } else if (attempts > 30) { // ~3s
        clearInterval(waiter);
        console.error('renderProducts() não ficou disponível após espera.');
      }
    }, 100);
  }

  // limpar sessionStorage para não aplicar novamente desnecessariamente
  sessionStorage.removeItem('selectedCategory');
}



// ==================== NAVEGAÇÃO ====================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });

        // Fechar menu ao clicar em um link
        const navItems = document.querySelectorAll('.nav-links a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.style.display = 'none';
            });
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initFilters();
    if (document.getElementById('productsGrid')) applySavedCategoryFilter();
    initMobileMenu();
});
