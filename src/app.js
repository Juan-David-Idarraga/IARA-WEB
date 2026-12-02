const asset = (filename) => `/images/obras/${encodeURIComponent(filename)}`;

// Selección visual autorizada por la usuaria: los originales tienen nombres genéricos.
// Las correspondencias son editoriales, no una identificación documental de las prendas.
const pieces = [
  {
    id: 'entre-dos-formas', name: 'Camisa Entre Dos Formas', price: 135000,
    subtitle: 'Reversible · Mangas desmontables', category: 'transformables',
    image: 'vestido hombre 2.jpg', gallery: ['vestido hombre 2.jpg', 'vestido hombre.jpg'],
    alt: 'Detalle de confección de IARA en tonos oscuros y burdeos',
    description: 'Una prenda, distintas formas de habitarla. Una exploración de la transformación y la versatilidad, con mangas desmontables y posibilidades reversibles.'
  },
  {
    id: 'moulage', name: 'Vestido Moulage I', price: null,
    subtitle: 'Drapeado directo sobre maniquí', category: 'moulage',
    image: 'vestido mujer 5.jpg', gallery: ['vestido mujer 5.jpg', 'vestido 3.jpg', 'vestido nuevo 2.png', 'vestido nuevo.png'],
    alt: 'Vestido rosado de IARA con detalles florales',
    description: 'Una búsqueda entre el tejido, la caída y el cuerpo. El moulage permite encontrar la silueta trabajando directamente sobre el maniquí.'
  },
  {
    id: 'vulnerabilidad', name: 'Conjunto Vulnerabilidad', price: null,
    subtitle: 'Transparencia y estructura', category: 'vulnerabilidad',
    image: 'vestido mujer 2.jpg', gallery: ['vestido mujer 2.jpg', 'vestido mujer 3.jpg', 'vestido mujer 4.jpg', 'vestido mujer.jpg'],
    alt: 'Corsé floral y falda transparente de IARA',
    description: 'La delicadeza y la fuerza pueden habitar una misma pieza. Transparencias y estructura se encuentran en una silueta que deja ver su propia construcción.'
  },
  {
    id: 'noxviria', name: 'Pieza Noxviria', price: 160000,
    subtitle: 'Universo narrativo · Sastrería', category: 'noxviria',
    image: 'vestido hombre.jpg', gallery: ['vestido hombre.jpg', 'vestido hombre 2.jpg'],
    alt: 'Sastrería de autor de IARA en negro y burdeos',
    description: 'Un universo imaginado que toma forma en el vestuario. Noxviria reúne narrativa, identidad visual y sastrería en una exploración de diseño de autor.'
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
let commissionPreset = '';
let formDraft = { name: '', type: '', story: '' };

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
  if (!dialog.open) returnFocus = document.activeElement;
  currentView = view;
  dialog.classList.toggle('wide-dialog', wide);
  render();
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

function closePanel() { dialog.close(); }

function focusDialogTitle() {
  const heading = content.querySelector('#dialog-title');
  if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
}

dialog.addEventListener('close', () => {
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
  return `<article class="mini-card"><img src="${asset(piece.image)}" alt="${piece.alt}" width="78" height="104"/><div><h3><button data-product="${piece.id}">${piece.name}</button></h3><p>${piece.subtitle}</p><span class="mini-price ${piece.price === null ? 'made-to-measure' : ''}">${currency(piece.price)}</span><br/><button class="text-link" data-product="${piece.id}">Ver pieza ${icon('arrow')}</button></div>${remove}</article>`;
}

function emptyState(title, description, symbol = 'heart') {
  return `<div class="empty-state">${icon(symbol)}<h3>${title}</h3><p>${description}</p><button class="button button-solid" data-open="archive">Explorar el archivo</button></div>`;
}

function renderArchive(category = '') {
  const titles = { moulage: 'Moulage & Drapeado', transformables: 'Piezas Transformables', noxviria: 'Universo Noxviria' };
  const selected = category ? pieces.filter((piece) => piece.category === category) : pieces;
  content.innerHTML = `<p class="dialog-eyebrow">DISEÑO DE AUTOR · IARA</p><h2 id="dialog-title">${titles[category] || 'El archivo de autor'}</h2><p class="dialog-intro">Prendas que guardan una idea, una emoción, una manera de habitar el cuerpo.</p>${selected.map((piece) => miniCard(piece)).join('')}${category ? '<button class="text-link" data-open="archive" style="margin-top:24px">Ver todas las obras</button>' : ''}`;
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
    resultList.innerHTML = results.length ? results.map((piece) => miniCard(piece)).join('') : '<div class="empty-state"><h3>Aún no encontramos esa pieza.</h3><p>Prueba con “Moulage”, “Noxviria”, “camisa” o “transparencia”.</p><button class="text-link" data-reset-search>Ver todas las piezas</button></div>';
    updateControls();
  };
  input.addEventListener('input', update);
  update();
}

function renderProduct(id) {
  const piece = byId(id);
  if (!piece) return;
  content.innerHTML = `<div class="dialog-product"><div class="product-gallery"><img id="product-main-image" src="${asset(piece.image)}" alt="${piece.alt}" width="634" height="951"/><div class="product-gallery-thumbs" aria-label="Fotografías de la pieza">${piece.gallery.map((file, index) => `<button data-gallery="${escapeHTML(file)}" aria-label="Ver fotografía ${index + 1}" aria-pressed="${index === 0}"><img src="${asset(file)}" alt="Vista ${index + 1}" width="58" height="75"/></button>`).join('')}</div></div><div><p class="dialog-eyebrow">ARCHIVO DE AUTOR</p><h2 id="dialog-title">${piece.name}</h2><p class="product-price ${piece.price === null ? 'made-to-measure' : ''}">${currency(piece.price)}</p><p class="product-description">${piece.description}</p><p class="product-spec">${piece.subtitle}<br/>Diseño de autor · Santiago, Chile</p><div class="product-actions"><button class="button button-solid" data-add="${id}">${bag.has(id) ? 'Ver mi bolsa' : 'Agregar a mi bolsa'}</button><button class="button button-outline" data-consult="${id}">Consultar esta pieza</button><button class="text-link save-text" data-save="${id}" aria-pressed="${saved.has(id)}">${saved.has(id) ? 'Quitar de guardados' : 'Guardar esta pieza'}</button></div><p class="product-small">Cada encargo comienza con una conversación. Escríbenos para conocer disponibilidad, medidas y tiempos de confección.</p></div></div>`;
}

function renderCommission() {
  const selection = pieces.filter((piece) => bag.has(piece.id));
  content.innerHTML = `<p class="dialog-eyebrow">CONFECCIÓN A MEDIDA</p><h2 id="dialog-title">Todo empieza<br/>con tu historia.</h2><p class="dialog-intro">Cuéntanos qué imaginas. Preparemos juntas una primera idea para conversar con Isamara en <a class="text-link" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer">@iara.designn</a>.</p><form class="commission-form" id="commission-form"><label class="field" for="commission-name">Tu nombre (opcional)<input id="commission-name" name="name" autocomplete="given-name" maxlength="80" value="${escapeHTML(formDraft.name)}"/></label><label class="field" for="commission-type">¿Qué te gustaría crear?<select id="commission-type" name="type"><option value="Una prenda a medida">Una prenda a medida</option><option value="Una pieza del archivo">Una pieza del archivo</option><option value="Una propuesta nupcial">Una propuesta nupcial</option><option value="Una prenda para una ocasión especial">Una prenda para una ocasión especial</option></select></label><label class="field" for="commission-story">Cuéntanos un poquito (opcional)<textarea id="commission-story" name="story" maxlength="1800" placeholder="Una idea, una ocasión, una fecha… o simplemente lo que te gustaría sentir.">${escapeHTML(formDraft.story)}</textarea></label>${commissionPreset ? `<p class="form-hint">Consulta sobre: ${escapeHTML(commissionPreset)}</p>` : selection.length ? `<p class="form-hint">Tu selección: ${selection.map((piece) => piece.name).join(', ')}.</p>` : ''}<p class="form-hint">Santiago y todo Chile. Prepararemos un mensaje que puedes copiar y enviarnos por Instagram.</p><button class="button button-solid" type="submit">Preparar mi consulta</button></form><div class="brief-preview" hidden><h3>Tu mensaje para IARA</h3><textarea id="brief-message" readonly aria-label="Mensaje preparado para copiar"></textarea><p class="brief-help" aria-live="polite">Copia tu mensaje y pégalo en nuestra conversación de Instagram.</p><div class="form-actions"><button class="button button-outline" data-copy>Copiar mensaje</button><a class="button button-solid" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer">Ir a Instagram</a></div></div>`;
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
    messageField.focus();
    preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function renderStory() {
  content.innerHTML = `<p class="dialog-eyebrow">NOTAS DE TALLER · 16/09/2026</p><h2 id="dialog-title">Una persona.<br/>Muchas formas de sentir.</h2><p class="story-copy">Detrás de IARA está <strong>Isamara Ignacia Rivera Huerta</strong>, diseñadora y fundadora de esta marca chilena de diseño de autor y confección a medida.</p><blockquote class="story-quote">“Soy sensible, nostálgica y un poquito caótica; quizás por eso mis ideas también tienen tanto de mí.”</blockquote><p class="story-copy">IARA nace de una forma personal de mirar el vestuario: como un espacio donde una emoción puede encontrar textura, estructura y movimiento.</p><img class="story-image" src="${asset('vestido 3.jpg')}" alt="Una creación rosada de IARA, fotografiada en el suelo del estudio" width="634" height="951"/><blockquote class="story-quote">“Hay sentimientos que no aprendí a explicar, así que aprendí a vestirlos.”</blockquote><p class="story-signature">con amor, IARA</p><button class="button button-solid" data-open="commission">Contémosle tu historia a una prenda</button>`;
}

function renderBridal() {
  content.innerHTML = `<p class="dialog-eyebrow">NUPCIAL & OCASIÓN</p><h2 id="dialog-title">Para lo que<br/>merece quedarse.</h2><p class="dialog-intro">Dos piezas creadas para acompañar momentos que merecen ser recordados. Una conversación entre tu historia, el oficio y aquello que quieres transmitir.</p><div class="bridal-grid"><figure><img src="${asset('vestido 2.jpg')}" alt="Propuesta nupcial blanca de IARA" width="634" height="951"/><figcaption>Silueta nupcial · Confección a medida</figcaption></figure><figure><img src="${asset('vestido nuevo 2.png')}" alt="Vestido rosado floral de IARA fotografiado en la ciudad" width="713" height="951"/><figcaption>Una ocasión propia · Diseño de autor</figcaption></figure></div><button class="button button-solid" data-bridal-consult>Conversar sobre mi propuesta</button>`;
}

function renderMenu() {
  content.innerHTML = `<p class="dialog-eyebrow">DISEÑO DE AUTOR · SANTIAGO, CHILE</p><h2 id="dialog-title">El universo IARA</h2><nav class="dialog-menu" aria-label="Menú móvil"><a href="#archivo" data-close-link>Archivo</a><button data-open="commission">A medida</button><a href="#manifiesto" data-close-link>Manifiesto</a><a href="#taller" data-close-link>Taller</a><button data-open="saved">Mis guardados (${saved.size})</button></nav><a class="text-link" href="https://www.instagram.com/iara.designn/" target="_blank" rel="noopener noreferrer">@iara.designn ${icon('arrow')}</a><p class="story-signature">con amor, IARA</p>`;
}

function showView(view) {
  const renderers = { archive: renderArchive, saved: renderSaved, bag: renderBag, search: renderSearch, commission: renderCommission, story: renderStory, bridal: renderBridal, menu: renderMenu };
  if (renderers[view]) openPanel(view, renderers[view]);
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('button, a');
  if (!button) return;
  if (button.hasAttribute('data-close') || button.hasAttribute('data-close-link')) closePanel();
  if (button.dataset.open) {
    if (button.dataset.open === 'commission') commissionPreset = '';
    showView(button.dataset.open);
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
    content.querySelector('#product-main-image').src = asset(button.dataset.gallery);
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
