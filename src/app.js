const asset = (filename) => `/images/obras/${encodeURIComponent(filename)}`;

// Selección visual autorizada por la usuaria: los originales tienen nombres genéricos.
// Las correspondencias son editoriales, no una identificación documental de las prendas.
const pieces = [
  {
    id: 'vestido-nuevo', name: 'Vestido Nuevo', price: null, priceLabel: 'Nueva pieza · A medida',
    subtitle: 'Edición reciente · Silueta rosada', category: 'archivo',
    image: 'vestido nuevo 2.png', gallery: ['vestido nuevo 2.png', 'vestido nuevo.png'],
    alt: 'Vestido Nuevo de IARA: silueta rosada entallada, fotografiada en la ciudad',
    description: 'Una nueva silueta rosada, con detalles florales y una caída que acompaña el cuerpo. Confección a medida para una historia propia.'
  },
  {
    id: 'vestido', name: 'Vestido Rococó', price: null,
    subtitle: 'Archivo de autor · Confección artesanal', category: 'archivo',
    image: 'vestido mujer 5.jpg', gallery: ['vestido mujer 5.jpg', 'vestido 3.jpg'],
    alt: 'Vestido Rococó de IARA con falda rosada amplia y paneles florales, fotografiado en estudio',
    description: 'Este vestido fue creado cuando estaba en segundo año, cuando todavía estaba descubriendo muchas cosas sobre el diseño y también sobre mí.\n\nHoy lo miro distinto. Veo errores, aprendizajes y decisiones que probablemente ahora haría de otra manera, pero también veo una parte de la diseñadora que fui y que necesitaba existir para llegar hasta aquí. Por eso, antes de desarmarlo, quería despedirme de él como merece y guardar un último recuerdo de su primera forma.\n\nNo desaparece su historia. Solo está listo para convertirse en algo nuevo. Gracias por acompañar una versión de mí.\n\nAhora comienza otra.'
  },
  {
    id: 'vulnerabilidad', name: 'Conjunto Vulnerabilidad', price: null,
    subtitle: 'Transparencia y estructura', category: 'vulnerabilidad',
    image: 'vestido mujer 2.jpg', gallery: ['vestido mujer 2.jpg', 'vestido mujer 3.jpg', 'vestido mujer 4.jpg', 'vestido mujer.jpg'],
    alt: 'Corsé floral y falda transparente de IARA',
    description: 'La delicadeza y la fuerza pueden habitar una misma pieza. Transparencias y estructura se encuentran en una silueta que deja ver su propia construcción.'
  },
  {
    id: 'noxviria', name: 'Conjunto Noxviria', price: null,
    subtitle: 'Universo narrativo · Sastrería', category: 'noxviria',
    image: 'vestido hombre.jpg', gallery: ['vestido hombre.jpg', 'vestido hombre 2.jpg'],
    alt: 'Conjunto Noxviria de IARA: sastrería de autor en negro y burdeos',
    description: 'Un universo imaginado que toma forma en el vestuario. Noxviria reúne narrativa, identidad visual y sastrería en una exploración de diseño de autor.'
  },
  {
    id: 'vestido-blanco', name: 'Vestido Nupcial', price: null,
    subtitle: 'Silueta luminosa · Confección artesanal', category: 'nupcial',
    image: 'vestido blanco.jpg', gallery: ['vestido blanco.jpg', 'vestido blanco 2.jpg', 'vestido blanco 3.jpg'],
    alt: 'Vestido Nupcial de IARA con corsé y tocado escultórico de hojas',
    description: 'Hay prendas que acompañan el comienzo de una nueva historia. Este vestido de novia de dos piezas nace desde la unión entre estructura y delicadeza. Un corset trabajado con perlas y una falda de caída suave construyen una propuesta que reinterpreta lo nupcial desde la sensibilidad de IARA. No se trata solo de vestir un día especial, sino de crear una pieza que acompañe todo lo que significa elegir, cambiar y comenzar algo nuevo.'
  }
];

const processJournals = {
  'vestido-nuevo': {
    eyebrow: 'BITÁCORA DE ATELIER // PROCESO DE CREACIÓN',
    title: 'Vestido Nuevo: transformar una historia',
    lead: '“No desaparece su historia. Solo está listo para convertirse en algo nuevo. Así nació esta pieza, paso a paso en el taller.”',
    stages: [
      {
        index: 'Etapa 01',
        title: 'La desmontación',
        image: '/images/Proceso%20Vestido/1.Desmontacion.png',
        alt: 'Etapa 01: La desmontación del vestido anterior en el taller de IARA',
        copy: '“Despedir su primera forma con gratitud. Desarmar cada costura de aquella creación de segundo año para rescatar su esencia y abrir espacio a una nueva mirada.”'
      },
      {
        index: 'Etapa 02',
        title: 'Prototipo de corset',
        image: '/images/Proceso%20Vestido/2.Prototipo%20Corset.jpg',
        alt: 'Etapa 02: Prototipo de corset probado para definir estructura y ajuste',
        copy: '“Construir estructura desde la sensibilidad. Probar líneas, ajuste y soporte sobre el cuerpo para darle una arquitectura firme y delicada a la vez.”'
      },
      {
        index: 'Etapa 03',
        title: 'Prototipo de conjunto completo',
        image: '/images/Proceso%20Vestido/3.Prototipo%20Conjunto%20Completo.png',
        alt: 'Etapa 03: Prototipo del conjunto completo de Vestido Nuevo en el atelier',
        copy: '“El encuentro de todas las piezas. Un nuevo volumen que conserva la memoria de lo que fue, listo para acompañar una historia propia.”'
      }
    ]
  }
};

const careRules = [
  {
    index: '01',
    icon: 'care-handwash',
    title: 'Lavado a mano en frío',
    tip: 'Agua fría y detergente neutro suave, sin frotar ni estrujar costuras.'
  },
  {
    index: '02',
    icon: 'care-no-bleach',
    title: 'No utilizar cloro',
    tip: 'Evita blanqueadores o químicos abrasivos para proteger el tono y la fibra.'
  },
  {
    index: '03',
    icon: 'care-no-dryer',
    title: 'No utilizar secadora',
    tip: 'El calor mecánico puede encoger o alterar la caída y estructura artesanal.'
  },
  {
    index: '04',
    icon: 'care-dry-flat',
    title: 'Secar en plano a la sombra',
    tip: 'Extiende la prenda sobre una superficie limpia y aireada, sin sol directo.'
  },
  {
    index: '05',
    icon: 'care-iron-low',
    title: 'Planchar a baja temperatura por revés',
    tip: 'Plancha siempre por el interior a temperatura mínima o vapor suave a distancia.',
    wide: true
  }
];

const byId = (id) => pieces.find((piece) => piece.id === id);
const currency = (price) => price === null ? 'A medida' : `$${new Intl.NumberFormat('es-CL').format(price)}`;
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(value) ? value.filter((id) => byId(id)) : []);
  } catch { return new Set(); }
}

const saved = readList('iara-saved');
const bag = readList('iara-bag');
const dialog = document.querySelector('#site-dialog');
const content = document.querySelector('#dialog-content');
const toast = document.querySelector('.toast');
let currentView = '';
let returnFocus = null;
let toastTimer;
let careHighlightTimer;
let commissionPreset = '';
let formDraft = { name: '', type: '', story: '' };
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.mobile-menu');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const whatsappURL = 'https://wa.me/56932918886?text=Hola%20IARA%2C%20me%20gustar%C3%ADa%20consultar%20por%20una%20prenda%20a%20medida.';
let closeTimer;
let isClosing = false;

// El contenido es visible por defecto: solo se prepara el reveal si está disponible.
let revealObserver;
function setupScrollReveal() {
  revealObserver?.disconnect();
  const blocks = document.querySelectorAll('main > section:not(.hero), .work-card, .collection-list button, .atelier-folder, .story-folder-card, .care-item');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    blocks.forEach(block => block.classList.remove('reveal-ready', 'is-revealed'));
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });
  blocks.forEach(block => {
    const siblings = [...block.parentElement.children].filter(sibling => sibling.matches('.work-card, .collection-list button, .story-folder-card, .care-item'));
    block.style.setProperty('--reveal-delay', `${Math.max(0, siblings.indexOf(block)) % 3 * 75}ms`);
    block.classList.add('reveal-ready');
    revealObserver.observe(block);
  });
}
reducedMotion.addEventListener('change', () => {
  setupScrollReveal();
  if (reducedMotion.matches) document.getAnimations().forEach(animation => animation.cancel());
});
document.addEventListener('focusin', event => {
  for (let element = event.target; element instanceof Element; element = element.parentElement) {
    if (element.classList.contains('reveal-ready')) {
      element.classList.add('is-revealed');
      revealObserver?.unobserve(element);
    }
  }
});
setupScrollReveal();

function revealCareSectionImmediately() {
  const careSection = document.querySelector('#cuidado');
  if (!careSection) return null;
  const targets = [careSection, ...careSection.querySelectorAll('.care-item')];
  targets.forEach((element) => {
    element.classList.add('is-revealed');
    revealObserver?.unobserve(element);
  });
  return careSection;
}

function pulseCareFrame() {
  const careFrame = document.querySelector('#cuidado .care-frame');
  if (!careFrame) return;
  clearTimeout(careHighlightTimer);
  careFrame.classList.remove('is-nfc-highlight');
  void careFrame.offsetWidth;
  careFrame.classList.add('is-nfc-highlight');
  careHighlightTimer = setTimeout(() => {
    careFrame.classList.remove('is-nfc-highlight');
  }, 2000);
}

function isCareDirectRoute() {
  const hash = window.location.hash.trim().toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const vista = (params.get('vista') || '').trim().toLowerCase();
  return (
    hash === '#cuidado' ||
    hash === '#lavado' ||
    params.has('cuidado') ||
    vista === 'cuidado' ||
    vista === 'lavado'
  );
}

function focusCareSection(behavior = reducedMotion.matches ? 'instant' : 'smooth') {
  const careSection = revealCareSectionImmediately();
  if (!careSection) return;
  requestAnimationFrame(() => {
    careSection.scrollIntoView({ behavior, block: 'start' });
    updateHeader();
    pulseCareFrame();
  });
}

function handleDirectRoutes() {
  if (!isCareDirectRoute()) return;
  if (dialog.open) closePanel(() => focusCareSection());
  else focusCareSection();
}

window.addEventListener('hashchange', handleDirectRoutes);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', handleDirectRoutes, { once: true });
} else {
  handleDirectRoutes();
}
window.addEventListener('load', () => {
  if (isCareDirectRoute()) focusCareSection('instant');
}, { once: true });

function animateArrival(element) {
  if (!element || reducedMotion.matches || !element.animate) return;
  element.getAnimations().forEach(animation => animation.cancel());
  element.animate([{ opacity: 0, transform: 'translateY(8px) rotate(.2deg)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
}

function setPhoto(image, url, alt) {
  if (image.getAttribute('src') === url) return;
  image.onload = () => animateArrival(image);
  image.src = url;
  if (alt) image.alt = alt;
}

function updateHeader() { header.classList.toggle('is-scrolled', window.scrollY > 36); }
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('pageshow', updateHeader);
updateHeader();

const folderState = {
  isamara: { title: 'Isamara Ignacia Rivera Huerta', images: [], index: 0 },
  sofia: { title: 'Sofía · Compañera fiel de IARA', images: [], index: 0 }
};
const pad = number => String(number).padStart(2, '0');

async function discoverFolderImages() {
  try {
    const response = await fetch('/images/folders.json');
    if (!response.ok) throw new Error('No se pudo cargar el archivo de láminas.');
    const manifest = await response.json();
    for (const [name, state] of Object.entries(folderState)) {
      state.images = Array.isArray(manifest[name]) ? manifest[name].filter(url => typeof url === 'string' && url.startsWith(`/images/${name}/`)) : [];
      const card = document.querySelector(`[data-folder="${name}"]`);
      const controls = card.querySelector('[data-folder-dots]');
      controls.innerHTML = Array.from({ length: state.images.length + 1 }, (_, index) => `${index ? '<span aria-hidden="true">/</span>' : ''}<button type="button" data-folder-jump="${name}:${index}" aria-pressed="${index === 0}">${index ? pad(index) : 'Portada'}</button>`).join('');
      card.querySelector('[data-folder-tap]').disabled = state.images.length === 0;
      renderFolderCard(name);
    }
  } catch {
    document.querySelectorAll('[data-folder-status]').forEach(status => { status.textContent = 'LÁMINAS NO DISPONIBLES'; });
  }
}

function renderFolderCard(name) {
  const state = folderState[name];
  const card = document.querySelector(`[data-folder="${name}"]`);
  const isCover = state.index === 0;
  card.querySelector('[data-folder-cover]').hidden = !isCover;
  card.querySelector('[data-folder-photo-wrap]').hidden = isCover;
  card.querySelector('[data-folder-expand]').hidden = isCover;
  card.querySelector('[data-folder-status]').textContent = isCover
    ? `PORTADA · ${state.images.length} ${state.images.length === 1 ? 'LÁMINA' : 'LÁMINAS'}`
    : `LÁMINA ${pad(state.index)} / ${pad(state.images.length)}`;
  const next = (state.index + 1) % (state.images.length + 1);
  card.querySelector('[data-folder-tap]').setAttribute('aria-label', `${state.title}: ${next ? `ver lámina ${next} de ${state.images.length}` : 'volver a portada'}`);
  if (!isCover) {
    const image = card.querySelector('[data-folder-img]');
    setPhoto(image, state.images[state.index - 1], `${state.title} · Lámina ${state.index} de ${state.images.length}`);
  }
  animateArrival(card.querySelector(isCover ? '[data-folder-cover]' : '[data-folder-photo-wrap]'));
  card.querySelectorAll('[data-folder-jump]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.folderJump.split(':')[1]) === state.index)));
}

function renderFolderLightbox(name) {
  const state = folderState[name];
  content.innerHTML = `<p class="dialog-eyebrow">EXPEDIENTE · LÁMINA ${pad(state.index)} / ${pad(state.images.length)}</p><h2 id="dialog-title">${state.title}</h2><img class="folder-lightbox-img" src="${escapeHTML(state.images[state.index - 1])}" alt="${state.title} · Lámina ${state.index}"/><div class="form-actions">${state.images.length > 1 ? `<button class="button button-outline" data-lightbox-next="${name}">Siguiente lámina</button>` : ''}<button class="button button-solid" data-close>Volver al sitio</button></div>`;
}

discoverFolderImages();

function persist() {
  try {
    localStorage.setItem('iara-saved', JSON.stringify([...saved]));
    localStorage.setItem('iara-bag', JSON.stringify([...bag]));
  } catch { /* La navegación sigue disponible si el navegador desactiva el almacenamiento. */ }
}

function announce(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
}

function updateControls() {
  document.querySelectorAll('[data-save]').forEach((button) => {
    const piece = byId(button.dataset.save);
    const isSaved = saved.has(piece.id);
    button.setAttribute('aria-pressed', String(isSaved));
    button.setAttribute('aria-label', `${isSaved ? 'Quitar de guardados' : 'Guardar'} ${piece.name}`);
    if (button.classList.contains('save-text')) button.textContent = isSaved ? 'Quitar de guardados' : 'Guardar esta pieza';
  });
  document.querySelector('.bag-count').textContent = `(${bag.size})`;
  document.querySelector('.bag-button').setAttribute('aria-label', `Abrir bolsa, ${bag.size} ${bag.size === 1 ? 'pieza' : 'piezas'}`);
  document.querySelector('.saved-indicator').hidden = saved.size === 0;
  document.querySelector('.favorites-action').setAttribute('aria-label', `Ver guardados, ${saved.size} ${saved.size === 1 ? 'pieza' : 'piezas'}`);
}

function toggleSaved(id) {
  if (!byId(id)) return;
  saved.has(id) ? saved.delete(id) : saved.add(id);
  persist();
  updateControls();
  if (currentView === 'saved') { renderSaved(); focusDialogTitle(); }
  announce(saved.has(id) ? 'Pieza guardada en tu archivo personal.' : 'Pieza quitada de tus guardados.');
}

function openPanel(view, render, wide = false) {
  clearTimeout(closeTimer);
  isClosing = false;
  dialog.classList.remove('panel-closing');
  dialog.classList.toggle('menu-dialog', view === 'menu');
  menuToggle.setAttribute('aria-expanded', String(view === 'menu'));
  const wasOpen = dialog.open;
  if (!wasOpen) returnFocus = document.activeElement;
  currentView = view;
  dialog.classList.toggle('wide-dialog', wide);
  render();
  if (wasOpen) animateArrival(content);
  document.body.classList.add('dialog-open');
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  updateControls();
  requestAnimationFrame(() => {
    const focusTarget = content.querySelector('[autofocus]') || content.querySelector('#dialog-title');
    if (focusTarget) {
      if (!focusTarget.matches('input')) focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
    }
  });
}

function closePanel(afterClose) {
  if (isClosing) return;
  const finish = () => {
    dialog.close();
    dialog.classList.remove('panel-closing');
    isClosing = false;
    if (typeof afterClose === 'function') afterClose();
  };
  if (dialog.open && !reducedMotion.matches) {
    isClosing = true;
    dialog.classList.add('panel-closing');
    closeTimer = setTimeout(finish, 320);
  } else finish();
}

dialog.addEventListener('cancel', (event) => { event.preventDefault(); closePanel(); });

function focusDialogTitle() {
  const heading = content.querySelector('#dialog-title');
  if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
}

dialog.addEventListener('close', () => {
  clearTimeout(closeTimer);
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('dialog-open');
  currentView = '';
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
});

dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePanel();
});

function miniCard(piece, mode = 'browse') {
  const remove = mode === 'saved' ? `<button class="icon-button" data-save="${piece.id}" aria-pressed="true" aria-label="Quitar de guardados ${piece.name}">${icon('heart')}</button>` : mode === 'bag' ? `<button class="icon-button" data-remove="${piece.id}" aria-label="Quitar ${piece.name} de la bolsa">${icon('close')}</button>` : `<button class="icon-button" data-save="${piece.id}" aria-pressed="${saved.has(piece.id)}" aria-label="Guardar ${piece.name}">${icon('heart')}</button>`;
  return `<article class="mini-card"><img src="${asset(piece.image)}" alt="${piece.alt}" width="78" height="104"/><div><h3><button data-product="${piece.id}">${piece.name}</button></h3><p>${piece.subtitle}</p><span class="mini-price ${piece.price === null ? 'made-to-measure' : ''}">${piece.priceLabel || currency(piece.price)}</span><br/><button class="text-link" data-product="${piece.id}">Ver pieza ${icon('arrow')}</button></div>${remove}</article>`;
}

function emptyState(title, description, symbol = 'heart') {
  return `<div class="empty-state">${icon(symbol)}<h3>${title}</h3><p>${description}</p><button class="button button-solid" data-open="archive">Explorar el archivo</button></div>`;
}

function renderArchive(category = '') {
  const titles = { archivo: 'Archivo de autor', nupcial: 'Propuesta Nupcial', transformables: 'Piezas Transformables', noxviria: 'Universo Noxviria' };
  const selected = category ? pieces.filter((piece) => piece.category === category) : pieces;
  const selection = selected.length ? selected.map((piece) => miniCard(piece)).join('') : '<div class="empty-state"><p>No hay piezas de esta exploración en el archivo actual. Podemos conversar sobre una prenda a medida.</p><button class="button button-solid" data-open="commission">Conversar con el atelier</button></div>';
  content.innerHTML = `<p class="dialog-eyebrow">DISEÑO DE AUTOR · IARA</p><h2 id="dialog-title">${titles[category] || 'El archivo de autor'}</h2><p class="dialog-intro">Prendas que guardan una idea, una emoción, una manera de habitar el cuerpo.</p>${selection}${category ? '<button class="text-link" data-open="archive" style="margin-top:24px">Ver todas las obras</button>' : ''}`;
}

function renderSaved() {
  const selected = pieces.filter((piece) => saved.has(piece.id));
  content.innerHTML = `<p class="dialog-eyebrow">TU ARCHIVO PERSONAL</p><h2 id="dialog-title">Piezas que te hablan</h2><p class="dialog-intro">Un lugar para volver a lo que te hizo sentir algo.</p>${selected.length ? selected.map((piece) => miniCard(piece, 'saved')).join('') : emptyState('Tu historia empieza aquí.', 'Guarda las piezas que te inspiran con el corazón de cada fotografía. Quedarán en este navegador para tu próxima visita.')}`;
  updateControls();
}

function renderBag() {
  const selected = pieces.filter((piece) => bag.has(piece.id));
  const total = selected.reduce((sum, piece) => sum + (piece.price || 0), 0);
  content.innerHTML = `<p class="dialog-eyebrow">UNA SELECCIÓN MUY TUYA</p><h2 id="dialog-title">Tu bolsa (${bag.size})</h2><p class="dialog-intro">Reúne las piezas que te interesan y conversemos sobre tu encargo.</p>${selected.length ? `${selected.map((piece) => miniCard(piece, 'bag')).join('')}<div class="bag-summary">${total ? `<div><span>Piezas con precio</span><span>${currency(total)}</span></div>` : ''}<p>${selected.some((piece) => piece.price === null) ? 'Las piezas a medida se cotizan personalmente. ' : ''}Confirmaremos medidas, disponibilidad, valor final y plazos en nuestra conversación.</p><button class="button button-solid" data-open="commission">Consultar mi selección</button></div>` : emptyState('Todavía no hay piezas.', 'Explora las obras y agrega a tu bolsa las que quieras consultar con el atelier.', 'bag')}`;
}

function renderSearch() {
  content.innerHTML = `<p class="dialog-eyebrow">ENCUENTRA TU PRÓXIMA HISTORIA</p><h2 id="dialog-title">Buscar en el archivo</h2><div class="search-field"><label class="sr-only" for="archive-search">Nombre, técnica o colección</label>${icon('search')}<input id="archive-search" type="search" placeholder="Nombre, técnica o colección…" autocomplete="off" autofocus/></div><p class="result-count" aria-live="polite"></p><div class="search-results"></div>`;
  const input = content.querySelector('#archive-search');
  const resultList = content.querySelector('.search-results');
  const update = () => {
    const query = normalize(input.value.trim());
    const results = pieces.filter((piece) => normalize(`${piece.name} ${piece.subtitle} ${piece.category}`).includes(query));
    content.querySelector('.result-count').textContent = `${results.length} ${results.length === 1 ? 'pieza encontrada' : 'piezas encontradas'}`;
    resultList.innerHTML = results.length ? results.map((piece) => miniCard(piece)).join('') : '<div class="empty-state"><h3>Aún no encontramos esa pieza.</h3><p>Prueba con “Rococó”, “Noxviria”, “nupcial” o “transparencia”.</p><button class="text-link" data-reset-search>Ver todas las piezas</button></div>';
    updateControls();
  };
  input.addEventListener('input', update);
  update();
}

function renderProduct(id) {
  const piece = byId(id);
  if (!piece) return;
  const processButton = processJournals[id]
    ? `<button class="button button-merlot" data-process="${id}">Ver proceso de creación →</button>`
    : '';
  content.innerHTML = `<div class="dialog-product"><div class="product-gallery"><img id="product-main-image" src="${asset(piece.image)}" alt="${piece.alt}" width="634" height="951"/><div class="product-gallery-thumbs" aria-label="Fotografías de la pieza">${piece.gallery.map((file, index) => `<button data-gallery="${escapeHTML(file)}" aria-label="Ver fotografía ${index + 1}" aria-pressed="${index === 0}"><img src="${asset(file)}" alt="${piece.name} · Vista ${index + 1}" width="58" height="75"/></button>`).join('')}</div></div><div><p class="dialog-eyebrow">ARCHIVO DE AUTOR</p><h2 id="dialog-title">${piece.name}</h2><span class="product-price ${piece.price === null ? 'made-to-measure' : ''}">${piece.priceLabel || currency(piece.price)}</span><p class="product-description">${piece.description}</p><p class="product-spec">${piece.subtitle}<br/>Diseño de autor · Santiago, Chile</p><div class="product-actions">${processButton}<button class="button button-solid" data-add="${id}">${bag.has(id) ? 'Ver mi bolsa' : 'Agregar a mi bolsa'}</button><button class="button button-outline" data-consult="${id}">Consultar esta pieza</button><button class="text-link save-text" data-save="${id}" aria-pressed="${saved.has(id)}">${saved.has(id) ? 'Quitar de guardados' : 'Guardar esta pieza'}</button><button class="text-link product-care-trigger" data-open="care">Guía de lavado y cuidado →</button></div><p class="product-small">Cada encargo comienza con una conversación. Escríbenos para conocer disponibilidad, medidas y tiempos de confección.</p></div></div>`;
}

function renderProcess(id) {
  const journal = processJournals[id];
  if (!journal) return;
  const cards = journal.stages.map((stage) => `
    <article class="process-card">
      <div class="process-media">
        <img src="${stage.image}" alt="${escapeHTML(stage.alt)}" loading="lazy" />
      </div>
      <div class="process-body">
        <span class="process-stage mono">${stage.index} · ${stage.title}</span>
        <h3>${stage.title}</h3>
        <p>${stage.copy}</p>
      </div>
    </article>
  `).join('');

  content.innerHTML = `
    <p class="dialog-eyebrow">${journal.eyebrow}</p>
    <h2 id="dialog-title">${journal.title}</h2>
    <p class="process-lead">${journal.lead}</p>
    <div class="process-timeline">${cards}</div>
    <div class="process-closing">
      <div class="process-closing-copy">
        <span class="label">Confección a medida · Atelier IARA</span>
        <p>Si quieres imaginar tu propia lectura de esta silueta, conversemos sobre medidas, telas y tiempos en el taller.</p>
      </div>
      <div class="process-closing-actions">
        <button class="button button-solid" data-consult="${id}">Solicitar mi versión a medida</button>
        <button class="text-link" data-product="${id}">Volver a la ficha de la pieza ${icon('arrow')}</button>
      </div>
    </div>
  `;
}

function renderCare() {
  const items = careRules.map((rule) => `
    <button type="button" class="care-item${rule.wide ? ' care-item--wide' : ''}" role="listitem" data-care-toggle aria-expanded="false">
      <span class="care-item-top"><span class="care-index mono">${rule.index}</span><span class="care-hint mono" aria-hidden="true">+</span></span>
      <svg class="care-icon" aria-hidden="true"><use href="#icon-${rule.icon}"/></svg>
      <h3>${rule.title}</h3>
      <span class="care-tip"><span class="care-tip-inner">${rule.tip}</span></span>
    </button>
  `).join('');

  content.innerHTML = `
    <div class="care-modal-banner">
      <svg class="care-watermark" aria-hidden="true"><use href="#icon-eye-sun"/></svg>
      <p class="dialog-eyebrow">MANUAL DE CONSERVACIÓN // ATELIER IARA</p>
      <h2 id="dialog-title">Lavado y Cuidado</h2>
      <p class="dialog-intro">Cada prenda de IARA nace de horas de oficio, estructura y detalle artesanal. Pasa el cursor o toca cada indicación para conocer cómo conservar mejor tu pieza.</p>
    </div>
    <div class="care-grid care-grid--modal" role="list" aria-label="Indicaciones de lavado y cuidado">${items}</div>
    <div class="care-modal-foot">
      <p class="care-quote">“Cuidar también es prolongar la vida”</p>
      <a class="care-handle mono" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer">@iara.designn ${icon('arrow')}</a>
    </div>
  `;
}

function renderCommission() {
  const selection = pieces.filter((piece) => bag.has(piece.id));
  content.innerHTML = `<p class="dialog-eyebrow">CONFECCIÓN A MEDIDA</p><h2 id="dialog-title">Todo empieza<br/>con tu historia.</h2><p class="dialog-intro">Cuéntanos qué imaginas. Conversemos con Isamara por WhatsApp o en <a class="text-link" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer">@iara.designn</a>.</p><a class="button button-solid commission-contact" href="${whatsappURL}" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp a IARA">${icon("whatsapp")} Conversar por WhatsApp</a><form class="commission-form" id="commission-form"><label class="field" for="commission-name">Tu nombre (opcional)<input id="commission-name" name="name" autocomplete="given-name" maxlength="80" value="${escapeHTML(formDraft.name)}"/></label><label class="field" for="commission-type">¿Qué te gustaría crear?<select id="commission-type" name="type"><option value="Una prenda a medida">Una prenda a medida</option><option value="Una pieza del archivo">Una pieza del archivo</option><option value="Una propuesta nupcial">Una propuesta nupcial</option><option value="Una prenda para una ocasión especial">Una prenda para una ocasión especial</option></select></label><label class="field" for="commission-story">Cuéntanos un poquito (opcional)<textarea id="commission-story" name="story" maxlength="1800" placeholder="Una idea, una ocasión, una fecha… o simplemente lo que te gustaría sentir.">${escapeHTML(formDraft.story)}</textarea></label>${commissionPreset ? `<p class="form-hint">Consulta sobre: ${escapeHTML(commissionPreset)}</p>` : selection.length ? `<p class="form-hint">Tu selección: ${selection.map((piece) => piece.name).join(', ')}.</p>` : ''}<p class="form-hint">Santiago y todo Chile. Prepara tu consulta para enviarla por WhatsApp o copiarla en Instagram.</p><button class="button button-solid" type="submit">Preparar mi consulta</button></form><div class="brief-preview" hidden><h3>Tu mensaje para IARA</h3><textarea id="brief-message" readonly aria-label="Mensaje preparado para copiar"></textarea><p class="brief-help" aria-live="polite">Abre tu consulta en WhatsApp o copia el mensaje para Instagram.</p><div class="form-actions"><a class="button button-solid" data-whatsapp-brief href="${whatsappURL}" target="_blank" rel="noopener noreferrer">Abrir consulta en WhatsApp</a><button class="button button-outline" data-copy>Copiar mensaje</button><a class="button button-solid" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer">Ir a Instagram</a></div></div>`;
  if (formDraft.type) content.querySelector('#commission-type').value = formDraft.type;
  else if (commissionPreset.includes('Nupcial')) content.querySelector('#commission-type').value = 'Una propuesta nupcial';
  else if (commissionPreset || selection.length) content.querySelector('#commission-type').value = 'Una pieza del archivo';
  const form = content.querySelector('#commission-form');
  form.addEventListener('input', () => {
    formDraft = Object.fromEntries(new FormData(form));
    content.querySelector('.brief-preview').hidden = true;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formDraft = Object.fromEntries(new FormData(form));
    const selectedNames = commissionPreset || selection.map((piece) => piece.name).join(', ');
    const message = [`Hola, IARA.${formDraft.name.trim() ? ` Soy ${formDraft.name.trim()}.` : ''}`, `Me gustaría consultar por ${formDraft.type.toLocaleLowerCase('es')}.`, selectedNames ? `Me interesa: ${selectedNames}.` : '', formDraft.story.trim(), '¿Podemos conversar sobre las posibilidades, el valor y los tiempos de confección?'].filter(Boolean).join('\n\n');
    const preview = content.querySelector('.brief-preview');
    preview.hidden = false;
    const messageField = content.querySelector('#brief-message');
    messageField.value = message;
    content.querySelector("[data-whatsapp-brief]").href = `https://wa.me/56932918886?text=${encodeURIComponent(message)}`;
    messageField.focus();
    preview.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'nearest' });
  });
}

function renderStory() {
  content.innerHTML = `<p class="dialog-eyebrow">LA CREADORA &amp; SU COMPAÑÍA</p><h2 id="dialog-title">Isamara &amp; Sofía.<br/>Detrás de IARA.</h2><p class="story-copy">Detrás de IARA está <strong>Isamara Ignacia Rivera Huerta</strong>, diseñadora y fundadora de esta marca chilena de diseño de autor y confección a medida, siempre acompañada por <strong>Sofía</strong> en cada jornada de taller.</p><blockquote class="story-quote">“Soy sensible, nostálgica y un poquito caótica; quizás por eso mis ideas también tienen tanto de mí.”</blockquote><p class="story-copy">IARA nace de una forma personal de mirar el vestuario: como un espacio donde una emoción puede encontrar textura, estructura y movimiento.</p><blockquote class="story-quote">“Hay sentimientos que no aprendí a explicar, así que aprendí a vestirlos.”</blockquote><p class="story-signature">con amor, IARA</p><button class="button button-solid" data-open="commission">Contémosle tu historia a una prenda</button>`;
}

function renderBridal() {
  content.innerHTML = `<p class="dialog-eyebrow">NUPCIAL & OCASIÓN</p><h2 id="dialog-title">Para lo que<br/>merece quedarse.</h2><p class="dialog-intro">Dos piezas creadas para acompañar momentos que merecen ser recordados. Una conversación entre tu historia, el oficio y aquello que quieres transmitir.</p><div class="bridal-grid"><figure><img src="${asset('vestido blanco 2.jpg')}" alt="Propuesta nupcial blanca de IARA" width="634" height="951"/><figcaption>Silueta nupcial · Confección a medida</figcaption></figure><figure><img src="${asset('vestido nuevo 2.png')}" alt="Vestido rosado floral de IARA fotografiado en la ciudad" width="713" height="951"/><figcaption>Una ocasión propia · Diseño de autor</figcaption></figure></div><button class="button button-solid" data-bridal-consult>Conversar sobre mi propuesta</button>`;
}

function renderMenu() {
  content.innerHTML = `<p class="dialog-eyebrow">DISEÑO DE AUTOR · SANTIAGO, CHILE</p><h2 id="dialog-title">El universo IARA</h2><nav class="dialog-menu" aria-label="Menú móvil"><a href="#archivo" data-close-link>Archivo</a><button data-open="commission">A medida</button><a href="#taller" data-close-link>Taller</a><a href="#creadora" data-close-link>Detrás de IARA</a><a href="#cuidado" data-close-link>Cuidado</a></nav><div class="menu-contact"><a class="button button-solid" href="${whatsappURL}" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp a IARA">${icon("whatsapp")} Conversar por WhatsApp</a><a class="button button-outline" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer" aria-label="Ir al Instagram de IARA">${icon("instagram")} @iara.designn</a></div><button class="text-link menu-saved" data-open="saved">Mis guardados (${saved.size})</button><p class="story-signature">con amor, IARA</p>`;
}

function showView(view) {
  const renderers = { archive: renderArchive, saved: renderSaved, bag: renderBag, search: renderSearch, commission: renderCommission, story: renderStory, bridal: renderBridal, menu: renderMenu, care: renderCare };
  if (renderers[view]) openPanel(view, renderers[view], view === 'care');
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('button, a');
  if (!button) return;
  if (button.hasAttribute('data-care-toggle')) {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    return;
  }
  if (button.dataset.folderTap || button.dataset.folderJump || button.dataset.folderExpand || button.dataset.lightboxNext) {
    const [name, target] = (button.dataset.folderTap || button.dataset.folderJump || button.dataset.folderExpand || button.dataset.lightboxNext).split(':');
    const state = folderState[name];
    if (!state?.images.length) return;
    if (button.dataset.folderTap) state.index = (state.index + 1) % (state.images.length + 1);
    if (button.dataset.folderJump) {
      const index = Number(target);
      if (!Number.isInteger(index) || index < 0 || index > state.images.length) return;
      state.index = index;
    }
    if (button.dataset.folderExpand && state.index) openPanel(`folder:${name}`, () => renderFolderLightbox(name));
    if (button.dataset.lightboxNext) {
      state.index = state.index % state.images.length + 1;
      renderFolderLightbox(name);
      animateArrival(content);
      focusDialogTitle();
    }
    renderFolderCard(name);
    return;
  }
  if (button.hasAttribute('data-close-link')) {
    event.preventDefault();
    const targetHash = button.getAttribute('href');
    closePanel(() => {
      if (window.location.hash.toLowerCase() === targetHash.toLowerCase() && ['#cuidado', '#lavado'].includes(targetHash.toLowerCase())) {
        focusCareSection();
      } else {
        window.location.hash = targetHash;
      }
    });
    return;
  }
  if (button.matches('a[href="#cuidado"], a[href="#lavado"]')) {
    const targetHash = button.getAttribute('href').toLowerCase();
    if (window.location.hash.toLowerCase() === targetHash) {
      event.preventDefault();
      focusCareSection();
    } else {
      revealCareSectionImmediately();
    }
    return;
  }
  if (button.hasAttribute('data-close')) { closePanel(); return; }
  if (button.dataset.cardPhoto !== undefined) {
    const card = button.closest('.work-card');
    const piece = byId(card.dataset.piece);
    const index = Number(button.dataset.cardPhoto);
    if (!piece?.gallery[index]) return;
    const photo = card.querySelector('.image-button img');
    setPhoto(photo, asset(piece.gallery[index]), `${piece.alt} · Vista ${index + 1}`);
    card.querySelectorAll('[data-card-photo]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    return;
  }
  if (button.dataset.open) {
    if (button.dataset.open === 'commission') commissionPreset = '';
    showView(button.dataset.open);
    return;
  }
  if (button.dataset.process) {
    openPanel(`process:${button.dataset.process}`, () => renderProcess(button.dataset.process), true);
    return;
  }
  if (button.dataset.product) openPanel(`product:${button.dataset.product}`, () => renderProduct(button.dataset.product), true);
  if (button.dataset.collection) openPanel('archive', () => renderArchive(button.dataset.collection));
  if (button.dataset.save) toggleSaved(button.dataset.save);
  if (button.dataset.add) {
    if (bag.has(button.dataset.add)) return showView('bag');
    bag.add(button.dataset.add);
    persist(); updateControls();
    button.textContent = 'Ver mi bolsa';
    announce('Pieza agregada a tu bolsa.');
  }
  if (button.dataset.remove) {
    bag.delete(button.dataset.remove);
    persist(); updateControls(); renderBag(); focusDialogTitle();
  }
  if (button.dataset.consult) {
    commissionPreset = byId(button.dataset.consult)?.name || '';
    showView('commission');
  }
  if (button.hasAttribute('data-bridal-consult')) {
    commissionPreset = 'Propuesta Nupcial & Ocasión';
    showView('commission');
  }
  if (button.dataset.gallery) {
    setPhoto(content.querySelector('#product-main-image'), asset(button.dataset.gallery));
    content.querySelectorAll('[data-gallery]').forEach((thumb) => thumb.setAttribute('aria-pressed', String(thumb === button)));
  }
  if (button.hasAttribute('data-reset-search')) {
    const input = content.querySelector('#archive-search');
    input.value = ''; input.dispatchEvent(new Event('input')); input.focus();
  }
  if (button.hasAttribute('data-copy')) {
    const message = content.querySelector('#brief-message');
    const help = content.querySelector('.brief-help');
    try {
      await navigator.clipboard.writeText(message.value);
      button.textContent = 'Mensaje copiado';
      help.textContent = 'Mensaje copiado. Abre Instagram y pégalo en la conversación con @iara.designn.';
    } catch {
      message.focus(); message.select();
      help.textContent = 'El mensaje está seleccionado. Usa la opción Copiar de tu dispositivo y pégalo en Instagram.';
    }
  }
});

window.addEventListener('storage', (event) => {
  if (!['iara-saved', 'iara-bag'].includes(event.key)) return;
  saved.clear(); readList('iara-saved').forEach((id) => saved.add(id));
  bag.clear(); readList('iara-bag').forEach((id) => bag.add(id));
  updateControls();
  if (currentView === 'bag') renderBag();
  if (currentView === 'saved') renderSaved();
});

updateControls();