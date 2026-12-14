const instagramUrl = 'https://www.instagram.com/abstoremodaa?jplx=MWg0b2FkczY0ODhqYw==';

const products = [
  { name: 'Top drapeado vermelho', category: 'Tops', tile: 1, description: 'Um top em vermelho marcante, com caimento drapeado para compor produções cheias de personalidade.' },
  { name: 'Top preto com gola drapeada', category: 'Tops', tile: 2, description: 'Uma peça preta versátil com gola de efeito fluido para looks do dia à noite.' },
  { name: 'Calça rosa de alfaiataria', category: 'Partes de baixo', tile: 3, description: 'A elegância da alfaiataria em um tom rosa suave, fácil de combinar.' },
  { name: 'Top frente única vermelho', category: 'Tops', tile: 4, description: 'Vermelho vibrante e modelagem frente única para destacar o seu estilo.' },
  { name: 'Conjunto mostarda', category: 'Conjuntos', tile: 5, description: 'Um conjunto leve em tom mostarda, pensado para composições descontraídas.' },
  { name: 'Macaquinho floral', category: 'Conjuntos', tile: 6, description: 'Estampa floral em tons quentes para dias leves e cheios de cor.' },
  { name: 'Biquíni pêssego', category: 'Moda praia', tile: 7, description: 'Tom pêssego delicado para acompanhar os dias de sol.' },
  { name: 'Saia caramelo', category: 'Partes de baixo', tile: 8, description: 'Uma saia caramelo com visual marcante para diferentes combinações.' },
  { name: 'Básicos para combinar', category: 'Partes de baixo', tile: 9, description: 'Jeans e peças básicas para criar novos looks com o que você ama.' }
];

const productGrid = document.querySelector('#product-grid');
const emptyState = document.querySelector('#empty-state');
const filters = [...document.querySelectorAll('.filter')];
const searchToggle = document.querySelector('.search-toggle');
const searchPanel = document.querySelector('#search-panel');
const searchInput = document.querySelector('#site-search');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const dialog = document.querySelector('#quick-view');
let activeFilter = 'Todos';

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function setFilter(category) {
  activeFilter = category;
  filters.forEach(button => {
    const selected = button.dataset.filter === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderProducts();
}

function renderProducts() {
  const query = normalize(searchInput.value.trim());
  const filtered = products.filter(product => {
    const categoryMatch = activeFilter === 'Todos' || product.category === activeFilter;
    const textMatch = !query || normalize(`${product.name} ${product.category} ${product.description}`).includes(query);
    return categoryMatch && textMatch;
  });
  productGrid.replaceChildren(...filtered.map(product => {
    const article = document.createElement('article');
    article.className = 'product-card';
    article.innerHTML = `<button class="product-photo tile tile-${product.tile}" type="button" aria-label="Ver detalhes de ${product.name}"></button><div class="product-meta"><div><span>${product.category}</span><h3>${product.name}</h3></div><button type="button" aria-label="Ver detalhes de ${product.name}">→</button></div>`;
    article.querySelectorAll('button').forEach(button => button.addEventListener('click', () => showProduct(product)));
    return article;
  }));
  emptyState.hidden = filtered.length !== 0;
}

function showProduct(product) {
  const photo = document.querySelector('#dialog-photo');
  photo.className = `dialog-photo tile tile-${product.tile}`;
  photo.setAttribute('aria-label', product.name);
  document.querySelector('#dialog-category').textContent = product.category;
  document.querySelector('#dialog-title').textContent = product.name;
  document.querySelector('#dialog-description').textContent = product.description;
  dialog.showModal();
}

filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
document.querySelectorAll('[data-category]').forEach(link => link.addEventListener('click', () => {
  searchInput.value = '';
  setFilter(link.dataset.category);
}));

searchToggle.addEventListener('click', () => {
  const willOpen = searchPanel.hidden;
  searchPanel.hidden = !willOpen;
  searchToggle.setAttribute('aria-expanded', String(willOpen));
  searchToggle.setAttribute('aria-label', willOpen ? 'Fechar busca' : 'Abrir busca');
  if (willOpen) searchInput.focus();
});
document.querySelector('.search-close').addEventListener('click', () => {
  searchPanel.hidden = true;
  searchToggle.setAttribute('aria-expanded', 'false');
  searchToggle.setAttribute('aria-label', 'Abrir busca');
  searchToggle.focus();
});
searchInput.addEventListener('input', () => {
  setFilter('Todos');
  if (searchInput.value.trim()) document.querySelector('#colecao').scrollIntoView({ behavior: 'smooth' });
});

menuToggle.addEventListener('click', () => {
  const willOpen = mobileNav.hidden;
  mobileNav.hidden = !willOpen;
  menuToggle.setAttribute('aria-expanded', String(willOpen));
  menuToggle.setAttribute('aria-label', willOpen ? 'Fechar menu' : 'Abrir menu');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!searchPanel.hidden) {
    searchPanel.hidden = true;
    searchToggle.setAttribute('aria-expanded', 'false');
  }
  if (!mobileNav.hidden) {
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('a[href*="instagram.com"]').forEach(link => { link.href = instagramUrl; });
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
}
renderProducts();
