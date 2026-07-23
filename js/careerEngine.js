import { careerClubs, careerEvents, careerEventsByPosition } from './gamesData.js';
import { illustrations } from './illustrations.js';
import { showFloatingFeedback } from './gameEngine.js';

// Handler global de error para logos: oculta la imagen si no carga
window.handleLogoError = function(imgElement) {
  imgElement.style.display = 'none';
};

// Vite sirve `public/` en la raíz tanto en dev como en producción.
// Los logos están en public/assets/logos/ → siempre se acceden como /assets/logos/<ruta>
export function getLogoUrl(logoPath) {
  if (!logoPath) return '';
  return `/assets/logos/${logoPath}`;
}

// Catálogo de 25 Países Europeos con códigos de bandera CDN y paletas de colores de camiseta
export const EUROPEAN_COUNTRIES = [
  { name: 'España', code: 'es', primary: '#D70000', secondary: '#FFD700' },
  { name: 'Inglaterra', code: 'gb-eng', primary: '#FFFFFF', secondary: '#002454' },
  { name: 'Alemania', code: 'de', primary: '#FFFFFF', secondary: '#000000' },
  { name: 'Francia', code: 'fr', primary: '#002342', secondary: '#FFFFFF' },
  { name: 'Italia', code: 'it', primary: '#0047AB', secondary: '#FFFFFF' },
  { name: 'Portugal', code: 'pt', primary: '#D62718', secondary: '#006600' },
  { name: 'Países Bajos', code: 'nl', primary: '#FF6600', secondary: '#FFFFFF' },
  { name: 'Bélgica', code: 'be', primary: '#C8102E', secondary: '#FFCD00' },
  { name: 'Austria', code: 'at', primary: '#ED2939', secondary: '#FFFFFF' },
  { name: 'Escocia', code: 'gb-sct', primary: '#002B5C', secondary: '#FFFFFF' },
  { name: 'Suiza', code: 'ch', primary: '#DA291C', secondary: '#FFFFFF' },
  { name: 'Turquía', code: 'tr', primary: '#E30A17', secondary: '#FFFFFF' },
  { name: 'Rusia', code: 'ru', primary: '#D52B1E', secondary: '#0039A6' },
  { name: 'Ucrania', code: 'ua', primary: '#0057B7', secondary: '#FFD700' },
  { name: 'Grecia', code: 'gr', primary: '#001489', secondary: '#FFFFFF' },
  { name: 'Polonia', code: 'pl', primary: '#DC143C', secondary: '#FFFFFF' },
  { name: 'Dinamarca', code: 'dk', primary: '#C60C30', secondary: '#FFFFFF' },
  { name: 'Suecia', code: 'se', primary: '#FCE100', secondary: '#006AA7' },
  { name: 'Noruega', code: 'no', primary: '#BA0C2F', secondary: '#00205B' },
  { name: 'Croacia', code: 'hr', primary: '#FF0000', secondary: '#FFFFFF' },
  { name: 'Serbia', code: 'rs', primary: '#C8102E', secondary: '#0C4076' },
  { name: 'República Checa', code: 'cz', primary: '#D7141A', secondary: '#11457E' },
  { name: 'Rumanía', code: 'ro', primary: '#002B7F', secondary: '#FCD116' },
  { name: 'Bulgaria', code: 'bg', primary: '#00966E', secondary: '#D62612' },
  { name: 'Israel', code: 'il', primary: '#0038B8', secondary: '#FFFFFF' }
];

// Estado mutable del jugador en el Modo Carrera (contrato agrupado de 2 en 2 años: 16-18, 18-20...)
let player = {
  apellido: 'GARCÍA',
  numero: 10,
  piernaHabil: 'Derecha',
  nacionalidad: 'España',
  posicion: 'MCO',
  media: 62,
  valorMercado: 500000,
  clubActual: '',
  edad: 16,               // Edad inicial: 16 años (bloques de 2 años: 16-18, 18-20, etc.)
  seasonInContract: 1,    // Temporada 1 o 2 del contrato actual de 2 años
  contractYears: 2,
  historialClubes: [],
  
  // Estadísticas de la temporada activa
  pj: 0,
  gls: 0,
  ast: 0,
  par: 0,
  p0: 0,

  // Historial completo por bloques de contrato de 2 años
  careerHistory: [],

  // Variables auxiliares de control
  currentEvents: [],
  currentEventIndex: 0,
  phase: 'onboarding'
};

// Referencias a los selectores DOM
const DOM = {
  hub: document.getElementById('hub-view'),
  engine: document.getElementById('engine-view'),
  career: document.getElementById('career-view'),
  
  // Secciones principales
  onboardingSec: document.getElementById('career-onboarding'),
  initialOffersSec: document.getElementById('career-initial-offers'),
  initialOffersGrid: document.getElementById('initial-offers-grid'),
  dashboardSec: document.getElementById('career-dashboard'),
  eventSec: document.getElementById('career-event-container'),
  marketSec: document.getElementById('career-market-container'),
  retirementSec: document.getElementById('career-retirement-container'),
  
  // Previsualización de camiseta
  jerseyNum: document.getElementById('jersey-number-preview'),
  jerseyName: document.getElementById('jersey-name-preview'),
  
  // Ficha de ID del Dashboard (Match con captura)
  idOvrVal: document.getElementById('metric-ovr-val'),
  idCountryBadge: document.getElementById('id-country-badge'),
  idPos: document.getElementById('id-player-pos'),
  idJerseyBadge: document.getElementById('id-jersey-number-badge'),
  idClubLogo: document.getElementById('id-club-logo'),
  idClubVal: document.getElementById('id-club-val'),
  idAgeVal: document.getElementById('id-age-val'),
  idVal: document.getElementById('metric-value-val'),
  
  // Estadísticas del panel de la temporada
  pjVal: document.getElementById('id-pj-val'),
  glsVal: document.getElementById('id-gls-val'),
  astVal: document.getElementById('id-ast-val'),
  trophyCabinet: document.getElementById('id-trophy-list'),
  
  // Línea de tiempo
  timelineList: document.getElementById('career-timeline-list'),
  
  feedbackContainer: document.getElementById('feedback-overlay')
};

/**
 * Arranca o reanuda el Modo Carrera
 */
export function loadCareer(restoreState = null) {
  DOM.hub.classList.add('hidden');
  DOM.engine.classList.add('hidden');
  DOM.career.classList.remove('hidden');

  window.location.hash = `#/carrera`;

  if (restoreState) {
    resetPlayerState();
    player = { ...player, ...restoreState };
    player.careerHistory = player.careerHistory || [];
    player.historialClubes = player.historialClubes || [];
    player.currentEvents = player.currentEvents || [];
    applySavedPhase();
  } else {
    resetPlayerState();
    showOnboarding();
  }
}

/**
 * Pone a cero el estado
 */
function resetPlayerState() {
  player.apellido = 'GARCÍA';
  player.numero = 10;
  player.piernaHabil = 'Derecha';
  player.nacionalidad = 'España';
  player.posicion = 'MCO';
  player.media = 62;
  player.valorMercado = 500000;
  player.clubActual = '';
  player.edad = 16;
  player.seasonInContract = 1;
  player.contractYears = 2;
  player.historialClubes = [];
  player.pj = 0;
  player.gls = 0;
  player.ast = 0;
  player.par = 0;
  player.p0 = 0;
  player.careerHistory = [];
  player.currentEvents = [];
  player.currentEventIndex = 0;
  player.phase = 'onboarding';
}

/**
 * Muestra el formulario de creación e inicializa sus escuchas en tiempo real
 */
function showOnboarding() {
  player.phase = 'onboarding';

  DOM.onboardingSec.classList.remove('hidden');
  if (DOM.initialOffersSec) DOM.initialOffersSec.classList.add('hidden');
  DOM.dashboardSec.classList.add('hidden');
  DOM.marketSec.classList.add('hidden');
  DOM.retirementSec.classList.add('hidden');

  const inputName = document.getElementById('career-input-name');
  const inputNum  = document.getElementById('career-input-num');
  const inputPos  = document.getElementById('career-input-pos');
  const inputFoot = document.getElementById('career-input-foot');
  const hiddenNat = document.getElementById('career-input-nat');
  const searchNat = document.getElementById('career-nat-search');
  const listNat   = document.getElementById('country-results-list');
  const startBtn  = document.getElementById('career-start-btn');

  // Limpiar los campos para nueva partida
  inputName.value = '';
  inputNum.value  = player.numero;
  if (hiddenNat) hiddenNat.value = player.nacionalidad;

  DOM.jerseyNum.textContent  = player.numero;
  DOM.jerseyName.textContent = 'APELLIDO';
  DOM.jerseyName.classList.add('jersey-placeholder');

  // ── CAMPO DE FÚTBOL INTERACTIVO ──
  renderFieldPicker(inputPos);

  // ── BUSCADOR DE NACIONALIDAD EUROPEA ──
  setupCountrySearch(hiddenNat, searchNat, listNat);

  // ── COLORES DE CAMISETA POR NACIONALIDAD ──
  updateJerseyColors(player.nacionalidad);

  // Actualización en tiempo real de la camiseta
  const updateJersey = () => {
    const val = inputName.value.trim().toUpperCase();
    if (val) {
      DOM.jerseyName.textContent = val;
      DOM.jerseyName.classList.remove('jersey-placeholder');
    } else {
      DOM.jerseyName.textContent = 'APELLIDO';
      DOM.jerseyName.classList.add('jersey-placeholder');
    }
    DOM.jerseyNum.textContent = inputNum.value || '10';
  };

  inputName.addEventListener('input', updateJersey);
  inputNum.addEventListener('input', updateJersey);

  startBtn.onclick = () => {
    player.apellido     = (inputName.value.trim() || 'JUGADOR').toUpperCase();
    player.numero       = parseInt(inputNum.value) || 10;
    player.posicion     = inputPos.value || 'MCO';
    player.piernaHabil  = inputFoot.value;
    player.nacionalidad = (hiddenNat ? hiddenNat.value : 'España') || 'España';

    player.par = 0;
    player.p0  = 0;

    // Pasar a la selección de las 3 ofertas iniciales
    showInitialClubOffers();
  };
}

/**
 * Configura el buscador filtrable de los 25 países europeos
 */
function setupCountrySearch(hiddenInput, searchInput, resultsContainer) {
  if (!searchInput || !resultsContainer || !hiddenInput) return;

  const renderResults = (filterText = '') => {
    resultsContainer.innerHTML = '';
    const cleanFilter = filterText.toLowerCase().trim();

    const matches = EUROPEAN_COUNTRIES.filter(c => 
      c.name.toLowerCase().includes(cleanFilter)
    );

    if (matches.length === 0) {
      resultsContainer.classList.add('hidden');
      return;
    }

    matches.forEach(c => {
      const item = document.createElement('div');
      item.className = 'country-option-item';
      item.innerHTML = `
        <img class="country-option-flag" src="https://flagcdn.com/w20/${c.code}.png" alt="${c.name}">
        <span>${c.name}</span>
      `;
      item.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectCountry(c);
      });
      resultsContainer.appendChild(item);
    });

    resultsContainer.classList.remove('hidden');
  };

  const selectCountry = (c) => {
    hiddenInput.value = c.name;
    searchInput.value = c.name;
    player.nacionalidad = c.name;
    resultsContainer.classList.add('hidden');
    updateJerseyColors(c.name);
  };

  searchInput.value = hiddenInput.value || 'España';

  searchInput.addEventListener('focus', () => {
    renderResults(searchInput.value);
  });

  searchInput.addEventListener('input', () => {
    renderResults(searchInput.value);
  });

  searchInput.addEventListener('blur', () => {
    setTimeout(() => resultsContainer.classList.add('hidden'), 200);
  });
}

/**
 * Muestra las 3 ofertas iniciales para arrancar la carrera (90% país de origen, 75% tier 4)
 */
function showInitialClubOffers() {
  player.phase = 'initial_offers';
  DOM.onboardingSec.classList.add('hidden');
  if (DOM.initialOffersSec) DOM.initialOffersSec.classList.remove('hidden');

  const offers = getInitialOffers(player.nacionalidad);
  DOM.initialOffersGrid.innerHTML = '';

  offers.forEach((club) => {
    const card = document.createElement('article');
    card.className = 'offer-card';
    card.style.borderTop = `6px solid ${club.badgeColor}`;

    const logoUrl = getLogoUrl(club.logo);
    const countryObj = EUROPEAN_COUNTRIES.find(c => c.name === club.country);
    const flagCode = countryObj ? countryObj.code : 'es';
    const flagHTML = `<img src="https://flagcdn.com/w20/${flagCode}.png" alt="${club.country}" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px;">`;
    const offerType = club.country === player.nacionalidad ? 'Liga Nacional' : 'Liga Extranjera';

    card.innerHTML = `
      <div class="offer-club-header" style="align-items: center; text-align: center;">
        <span class="offer-badge-type">${offerType}</span>
        <img class="offer-card-emblem" src="${logoUrl}" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'" alt="${club.name}" style="width: 50px; height: 50px; margin: 0.5rem 0; object-fit: contain;">
        <h4 class="offer-club-name">${club.name}</h4>
      </div>

      <div class="offer-details" style="text-align: center; margin: 0.75rem 0;">
        <p style="margin-bottom:0.4rem;"><strong>Duración:</strong> <span class="text-green">Contrato de 2 Años</span></p>
        <p style="margin-bottom:0.4rem;"><strong>País:</strong> ${flagHTML} ${club.country}</p>
        <p><strong>Rol:</strong> Canterano titular</p>
      </div>

      <button class="btn-primary offer-accept-btn" style="width: 100%;">
        ✍️ Firmar Contrato por 2 Años
      </button>
    `;

    card.querySelector('.offer-accept-btn').onclick = () => {
      player.clubActual = club.name;
      player.historialClubes = [club.name];
      player.pj = 0;
      player.gls = 0;
      player.ast = 0;
      player.par = 0;
      player.p0 = 0;
      player.seasonInContract = 1;
      player.phase = 'playing';

      if (DOM.initialOffersSec) DOM.initialOffersSec.classList.add('hidden');
      DOM.dashboardSec.classList.remove('hidden');
      startSeason();
    };

    DOM.initialOffersGrid.appendChild(card);
  });

  saveCareerProgress();
}

/**
 * Genera 3 ofertas iniciales según las reglas del usuario:
 * - 90% probabilidad de ser del país del jugador
 * - 75% probabilidad de ser de Tier 4 (segunda división / modestos)
 */
function getInitialOffers(nation) {
  const chosenOffers = [];

  for (let i = 0; i < 3; i++) {
    const preferNation = Math.random() < 0.90;
    const preferTier4  = Math.random() < 0.75;
    const targetTier   = preferTier4 ? 'tier4' : 'tier3';

    let candidates = careerClubs[targetTier] || [];

    if (preferNation) {
      const nationCandidates = candidates.filter(c => c.country === nation && !chosenOffers.some(o => o.name === c.name));
      if (nationCandidates.length > 0) {
        candidates = nationCandidates;
      } else {
        // Fallback al otro tier del mismo país
        const otherTier = preferTier4 ? 'tier3' : 'tier4';
        const allNation = (careerClubs[otherTier] || []).filter(c => c.country === nation && !chosenOffers.some(o => o.name === c.name));
        if (allNation.length > 0) candidates = allNation;
      }
    }

    const validCandidates = candidates.filter(c => !chosenOffers.some(o => o.name === c.name));
    if (validCandidates.length > 0) {
      const selected = validCandidates[Math.floor(Math.random() * validCandidates.length)];
      chosenOffers.push(selected);
    } else {
      // Fallback general a cualquier club no seleccionado
      const allClubs = [...careerClubs.tier4, ...careerClubs.tier3].filter(c => !chosenOffers.some(o => o.name === c.name));
      if (allClubs.length > 0) {
        const fallback = allClubs[Math.floor(Math.random() * allClubs.length)];
        chosenOffers.push(fallback);
      }
    }
  }

  return chosenOffers;
}

/**
 * Renderiza el campo de fútbol interactivo de selección de posición
 */
function renderFieldPicker(inputPos) {
  const container = document.getElementById('career-field-picker');
  const posLabel  = document.getElementById('career-pos-label');
  if (!container) return;

  const positions = [
    { id: 'EI',  label: 'EI',  name: 'Extremo Izquierdo', row: 0 },
    { id: 'DC',  label: 'DC',  name: 'Delantero Centro',  row: 0 },
    { id: 'ED',  label: 'ED',  name: 'Extremo Derecho',   row: 0 },
    { id: 'MCO', label: 'MCO', name: 'Mediapunta',         row: 1 },
    { id: 'MC',  label: 'MC',  name: 'Mediocentro',        row: 2 },
    { id: 'PIV', label: 'PIV', name: 'Pivote',             row: 2 },
    { id: 'LI',  label: 'LI',  name: 'Lateral Izquierdo',  row: 3 },
    { id: 'DFC', label: 'DFC', name: 'Defensa Central',    row: 3 },
    { id: 'LD',  label: 'LD',  name: 'Lateral Derecho',    row: 3 },
    { id: 'POR', label: 'POR', name: 'Portero',            row: 4 },
  ];

  const rowTops = { 0: '8%', 1: '28%', 2: '46%', 3: '64%', 4: '80%' };

  container.innerHTML = '';
  let selected = inputPos.value || 'MCO';

  const byRow = {};
  positions.forEach(p => {
    if (!byRow[p.row]) byRow[p.row] = [];
    byRow[p.row].push(p);
  });

  Object.keys(byRow).forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'field-row';
    rowDiv.style.top = rowTops[row];
    rowDiv.style.transform = 'translateY(-50%)';

    byRow[row].forEach(pos => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'field-pos-node' + (pos.id === selected ? ' selected' : '');
      node.textContent = pos.label;
      node.setAttribute('aria-label', pos.name);
      node.setAttribute('role', 'radio');
      node.setAttribute('aria-checked', pos.id === selected ? 'true' : 'false');

      node.addEventListener('click', () => {
        selected = pos.id;
        inputPos.value = pos.id;
        posLabel.textContent = pos.name;
        container.querySelectorAll('.field-pos-node').forEach(n => {
          n.classList.remove('selected');
          n.setAttribute('aria-checked', 'false');
        });
        node.classList.add('selected');
        node.setAttribute('aria-checked', 'true');
      });

      rowDiv.appendChild(node);
    });

    container.appendChild(rowDiv);
  });

  const defaultPos = positions.find(p => p.id === selected);
  if (posLabel && defaultPos) posLabel.textContent = defaultPos.name;
}

/**
 * Aplica los colores de la selección nacional a la camiseta CSS
 */
function updateJerseyColors(nacionalidad) {
  const shirt = document.querySelector('.jersey-shirt-back');
  if (!shirt) return;
  const countryObj = EUROPEAN_COUNTRIES.find(c => c.name === nacionalidad) || EUROPEAN_COUNTRIES[0];
  shirt.style.setProperty('--jersey-primary',   countryObj.primary);
  shirt.style.setProperty('--jersey-secondary',  countryObj.secondary);
  shirt.style.backgroundImage = `linear-gradient(
    90deg,
    ${countryObj.primary}   0px,  ${countryObj.primary}   22px,
    ${countryObj.secondary} 22px, ${countryObj.secondary} 44px,
    ${countryObj.primary}   44px, ${countryObj.primary}   66px,
    ${countryObj.secondary} 66px, ${countryObj.secondary} 88px,
    ${countryObj.primary}   88px, ${countryObj.primary}   110px
  )`;
}




/**
 * Carga el dashboard y la fase activa desde localStorage
 */
function applySavedPhase() {
  DOM.onboardingSec.classList.add('hidden');
  DOM.dashboardSec.classList.remove('hidden');

  updateDashboardUI();

  if (player.phase === 'playing') {
    DOM.eventSec.classList.remove('hidden');
    DOM.marketSec.classList.add('hidden');
    DOM.retirementSec.classList.add('hidden');
    loadEvent(player.currentEventIndex);
  } else if (player.phase === 'market') {
    DOM.eventSec.classList.add('hidden');
    DOM.marketSec.classList.remove('hidden');
    DOM.retirementSec.classList.add('hidden');
    renderOffers();
  } else if (player.phase === 'retirement') {
    DOM.eventSec.classList.add('hidden');
    DOM.marketSec.classList.add('hidden');
    DOM.retirementSec.classList.remove('hidden');
    renderRetirement();
  }
}

/**
 * Arranca una nueva temporada
 */
function startSeason() {
  player.phase = 'playing';
  player.currentEventIndex = 0;
  player.pj  = 0;
  player.gls = 0;
  player.ast = 0;
  player.par = player.par || 0;
  player.p0  = player.p0  || 0;

  // Seleccionar eventos según la posición del jugador
  // 2 eventos posicionales + 1 general por temporada
  const posGroup = getPosGroup(player.posicion);
  const posPool  = careerEventsByPosition[posGroup] || [];
  const genPool  = [...careerEvents];

  const shuffledPos = [...posPool].sort(() => 0.5 - Math.random());
  const shuffledGen = [...genPool].sort(() => 0.5 - Math.random());

  player.currentEvents = [
    ...shuffledPos.slice(0, 2),
    ...shuffledGen.slice(0, 1)
  ];

  updateDashboardUI();
  saveCareerProgress();

  DOM.eventSec.classList.remove('hidden');
  DOM.marketSec.classList.add('hidden');
  DOM.retirementSec.classList.add('hidden');

  loadEvent(0);
}

/**
 * Devuelve el grupo posicional para seleccionar eventos narrativos
 */
function getPosGroup(posicion) {
  if (posicion === 'POR') return 'portero';
  if (['LI', 'DFC', 'LD'].includes(posicion)) return 'defensa';
  if (['PIV', 'MC'].includes(posicion)) return 'medio';
  return 'atacante'; // MCO, EI, ED, DC
}

/**
 * Devuelve el multiplicador de valor de mercado según la posición
 */
function getMarketValueMultiplier(posicion) {
  if (posicion === 'POR') return 0.70;
  if (['LI', 'DFC', 'LD'].includes(posicion)) return 0.75;
  if (['PIV', 'MC'].includes(posicion)) return 0.85;
  if (posicion === 'MCO') return 1.0;
  if (['EI', 'ED'].includes(posicion)) return 1.0;
  return 1.15; // DC
}



/**
 * Renderiza el dilema
 */
function loadEvent(index) {
  player.currentEventIndex = index;
  saveCareerProgress();

  const event = player.currentEvents[index];
  if (!event) {
    openTransferWindow();
    return;
  }

  const illustrationBox = document.getElementById('career-event-illustration');
  const textBox = document.getElementById('career-event-text');
  const choicesBox = document.getElementById('career-event-choices');

  const sceneTitle = document.getElementById('career-scene-title');
  sceneTitle.textContent = `Dilema ${index + 1} de la Temporada`;
  sceneTitle.focus();

  const svgRenderer = illustrations[event.image] || illustrations['tactical-play'];
  illustrationBox.innerHTML = svgRenderer();

  textBox.textContent = event.text;
  choicesBox.innerHTML = '';

  event.options.forEach((opt) => {
    const button = document.createElement('button');
    button.className = 'choice-btn';
    button.innerHTML = `
      <span class="choice-text">${opt.text}</span>
      <span class="choice-arrow">→</span>
    `;
    button.addEventListener('click', () => chooseEventOption(opt));
    choicesBox.appendChild(button);
  });
}

/**
 * Resuelve la opción y simula la progresión de partidos (afectado por lesiones/sanciones/decisiones)
 * y genera automáticamente volumen realista de goles, asistencias, paradas y porterías a cero.
 */
function chooseEventOption(option) {
  const prevMedia = player.media;
  const prevValue = player.valorMercado;

  // Ajuste de Overall (Media)
  player.media = Math.max(50, Math.min(99, player.media + (option.effects.media || 0)));

  // Aplicar multiplicador de mercado según posición + efecto base del evento
  const mktMultiplier = getMarketValueMultiplier(player.posicion);
  const rawValDelta = option.effects.valorMercado || 0;
  player.valorMercado = Math.max(50000, player.valorMercado + Math.round(rawValDelta * mktMultiplier));

  // Simulación de partidos de liga tras cada dilema (base ~11-13 PJ + bonus/penalización por lesiones, sanciones, antidoping)
  const pjEffect = option.effects.pj || 0;
  const basePj = 11 + Math.floor(Math.random() * 3);
  const addPj = Math.max(2, basePj + pjEffect); // Mínimo 2 partidos si hubo sanción parcial
  player.pj = Math.min(38 * player.seasonInContract, player.pj + addPj);

  const feedbackItems = [];
  const mediaDiff = player.media - prevMedia;
  const valDiff   = player.valorMercado - prevValue;

  if (mediaDiff !== 0) {
    const sign  = mediaDiff > 0 ? '+' : '';
    const color = mediaDiff > 0 ? 'text-green' : 'text-red';
    feedbackItems.push(`<span class="${color}">${sign}${mediaDiff} OVR</span>`);
  }
  if (valDiff !== 0) {
    const sign  = valDiff > 0 ? '+' : '';
    const color = valDiff > 0 ? 'text-green' : 'text-red';
    feedbackItems.push(`<span class="${color}">${sign}${formatEuro(valDiff)}</span>`);
  }

  if (pjEffect !== 0) {
    const sign  = pjEffect > 0 ? '+' : '';
    const color = pjEffect > 0 ? 'text-green' : 'text-red';
    feedbackItems.push(`<span class="${color}">${sign}${pjEffect} PJ (${pjEffect > 0 ? 'Disponibilidad' : 'Sanción/Baja'})</span>`);
  }

  // ── PORTERO: Paradas y Porterías a 0 simuladas en base a los partidos disputados ──
  if (player.posicion === 'POR') {
    const addPar = Math.round(addPj * (2.8 + Math.random() * 2.2)); // ~3.5-5 paradas por partido
    const addP0  = (Math.random() < 0.35 + (player.media / 300)) ? Math.round(addPj * 0.35) : Math.round(addPj * 0.2);
    player.gls = Math.min(999, (player.gls || 0) + addPar); // gls = acumulado de paradas
    player.ast = Math.min(60,  (player.ast || 0) + addP0);  // ast = acumulado de porterías a 0
    if (addPar > 0 || addP0 > 0) {
      feedbackItems.push(`<span class="text-yellow">🧤 +${addPar} PAR | 🔒 +${addP0} P0</span>`);
    }
  } else {
    // ── JUGADORES DE CAMPO: volumen elevado y realista de goles y asistencias según posición ──
    let addGls = 0, addAst = 0;
    const m = player.media / 100;
    const r = () => Math.random();

    switch (player.posicion) {
      case 'DC':  
        addGls = Math.round(addPj * m * (0.55 + r() * 0.40)); // ~7-11 goles por tramo (35-60 en 2 años)
        addAst = Math.round(addPj * m * (0.12 + r() * 0.15)); 
        break;
      case 'MCO': 
        addGls = Math.round(addPj * m * (0.22 + r() * 0.20)); 
        addAst = Math.round(addPj * m * (0.45 + r() * 0.35)); // ~5-9 asistencias por tramo (25-45 en 2 años)
        break;
      case 'ED':
      case 'EI':  
        addGls = Math.round(addPj * m * (0.35 + r() * 0.30)); 
        addAst = Math.round(addPj * m * (0.30 + r() * 0.25)); 
        break;
      case 'MC':  
        addGls = Math.round(addPj * m * (0.10 + r() * 0.12)); 
        addAst = Math.round(addPj * m * (0.25 + r() * 0.25)); 
        break;
      case 'PIV': 
        addGls = Math.round(addPj * m * (0.05 + r() * 0.08)); 
        addAst = Math.round(addPj * m * (0.15 + r() * 0.15)); 
        break;
      case 'LI':
      case 'LD':  
        addGls = Math.round(addPj * m * (0.04 + r() * 0.06)); 
        addAst = Math.round(addPj * m * (0.18 + r() * 0.18)); 
        break;
      case 'DFC': 
        addGls = Math.round(addPj * m * (0.03 + r() * 0.05)); 
        addAst = Math.round(addPj * m * (0.05 + r() * 0.08)); 
        break;
      default:    
        addGls = Math.round(addPj * m * (0.20 + r() * 0.20)); 
        addAst = Math.round(addPj * m * (0.20 + r() * 0.20));
    }

    player.gls = Math.min(150, player.gls + addGls);
    player.ast = Math.min(100, player.ast + addAst);

    if (addGls > 0 || addAst > 0) {
      feedbackItems.push(`<span class="text-yellow">⚽ +${addGls} GLS | 👟 +${addAst} AST</span>`);
    }
  }

  showFloatingFeedback(option.feedback, feedbackItems);
  updateDashboardUI();

  const nextIndex = player.currentEventIndex + 1;
  if (nextIndex < player.currentEvents.length) {
    loadEvent(nextIndex);
  } else {
    // Ha terminado los 3 dilemas de la temporada actual
    if (player.seasonInContract < 2) {
      // Avanza al año 2 en el mismo club
      player.seasonInContract = 2;
      showFloatingFeedback(`¡Año 2 en el ${player.clubActual}!`, [`<span class="text-green">Segundo año de contrato</span>`]);
      startSeason();
    } else {
      // Fin del contrato de 2 años -> Abre ventana de traspasos/renovación
      openTransferWindow();
    }
  }
}

/**
 * Abre ventana de fichajes tras finalizar el contrato de 2 años
 */
function openTransferWindow() {
  player.phase = 'market';

  // Consolida los 2 años en el historial antes de negociar nuevo contrato
  saveCurrentSeasonToHistory();
  saveCareerProgress();

  DOM.eventSec.classList.add('hidden');
  DOM.marketSec.classList.remove('hidden');

  renderOffers();
  updateDashboardUI();
}

/**
 * Guarda estadísticas consolidadas del bloque de 2 años en el timeline histórico
 */
function saveCurrentSeasonToHistory() {
  const ageRange = `${player.edad}-${player.edad + 2}`;
  const existIdx = player.careerHistory.findIndex(h => h.edad === player.edad);
  
  const currentClubObj = findClubData(player.clubActual);
  const record = {
    edad: player.edad,
    rangoEdad: ageRange,
    club: player.clubActual,
    logo: currentClubObj ? currentClubObj.logo : '',
    media: player.media,
    pj: player.pj,
    gls: player.gls,
    ast: player.ast
  };

  if (existIdx >= 0) {
    player.careerHistory[existIdx] = record;
  } else {
    player.careerHistory.push(record);
  }
}

/**
 * Renderiza el mercado de pases con contratos de 2 años
 */
function renderOffers() {
  DOM.marketSec.innerHTML = '';

  const ovr = player.media;
  let tierKey = 'tier4';
  let leagueName = '2ª División';
  let flagHTML = `<img src="https://flagcdn.com/w20/es.png" alt="España" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px;">`;

  if (ovr >= 83) {
    tierKey = 'tier1';
    leagueName = 'Liga de Campeones';
    flagHTML = `<img src="https://flagcdn.com/w20/eu.png" alt="Europa" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px;">`;
  } else if (ovr >= 75) {
    tierKey = 'tier2';
    leagueName = '1ª División (Europa)';
    flagHTML = `<img src="https://flagcdn.com/w20/eu.png" alt="Europa" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px;">`;
  } else if (ovr >= 66) {
    tierKey = 'tier3';
    leagueName = '1ª División (Media)';
    flagHTML = `<img src="https://flagcdn.com/w20/es.png" alt="España" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px;">`;
  }

  const eligibleClubs = careerClubs[tierKey].filter(c => c.name !== player.clubActual);
  const shuffled = [...eligibleClubs].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 2);

  const title = document.createElement('h3');
  title.className = 'market-title';
  title.id = 'career-market-title';
  title.textContent = '¡Ventana de Fichajes Abierta! (Nuevas Ofertas de 2 Años)';
  title.tabIndex = -1;
  DOM.marketSec.appendChild(title);
  title.focus();

  const grid = document.createElement('div');
  grid.className = 'offers-grid';

  selected.forEach((club) => {
    const card = document.createElement('article');
    card.className = 'offer-card';
    card.style.borderTop = `6px solid ${club.badgeColor}`;
    
    const isLoan = Math.random() > 0.5;
    const offerType = isLoan ? 'Cesión de 2 Años' : 'Traspaso Definitivo (2 Años)';
    const offerPrice = isLoan ? 'Préstamo de 2 temporadas' : `${formatEuro(Math.round(player.valorMercado * 1.15))}`;

    const countryObj = EUROPEAN_COUNTRIES.find(c => c.name === club.country);
    const flagCode = countryObj ? countryObj.code : 'es';
    const clubFlagHTML = `<img src="https://flagcdn.com/w20/${flagCode}.png" alt="${club.country}" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px;">`;

    card.innerHTML = `
      <div class="offer-club-header" style="align-items: center; text-align: center;">
        <span class="offer-badge-type">${offerType}</span>
        <img class="offer-card-emblem" src="${getLogoUrl(club.logo)}" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'" alt="" style="width: 45px; height: 45px; margin: 0.5rem 0; object-fit: contain;">
        <h4 class="offer-club-name">${club.name}</h4>
      </div>
      <div class="offer-details" style="text-align: center;">
        <p><strong>Condiciones:</strong> ${offerPrice}</p>
        <p><strong>Competición:</strong> ${clubFlagHTML} Liga de ${club.country}</p>
      </div>
      <button class="btn-primary btn-accept-offer" style="width: 100%;">Firmar por 2 Años</button>
    `;

    card.querySelector('.btn-accept-offer').onclick = () => {
      acceptOffer(club.name);
    };

    grid.appendChild(card);
  });

  const rejectCard = document.createElement('article');
  rejectCard.className = 'offer-card offer-reject';
  rejectCard.innerHTML = `
    <div class="offer-club-header" style="align-items: center; text-align: center;">
      <span class="offer-badge-type" style="background:#475569;">Renovación de 2 Años</span>
      <div style="width: 45px; height: 45px; margin: 0.5rem 0; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">🤝</div>
      <h4 class="offer-club-name">Renovar con el ${player.clubActual}</h4>
    </div>
    <div class="offer-details" style="text-align: center;">
      <p>Aceptas una extensión de contrato para jugar 2 temporadas más en el <strong>${player.clubActual}</strong>.</p>
    </div>
    <button class="btn-secondary btn-reject-offers" style="width: 100%;">Renovar por 2 Años</button>
  `;
  rejectCard.querySelector('.btn-reject-offers').onclick = () => {
    rejectAllOffers();
  };

  grid.appendChild(rejectCard);
  DOM.marketSec.appendChild(grid);
}

/**
 * Acepta e ingresa al nuevo club para el nuevo contrato de 2 años
 */
function acceptOffer(clubName) {
  player.clubActual = clubName;
  player.historialClubes.push(clubName);
  
  showFloatingFeedback(`¡Traspaso confirmado! Fichaste por el ${clubName}.`, [`<span class="text-green">Nuevo contrato de 2 años firmado</span>`]);
  advanceSeason();
}

/**
 * Renueva en el mismo club por 2 años más
 */
function rejectAllOffers() {
  showFloatingFeedback(`Renovación firmada con el ${player.clubActual}.`, [`<span class="text-yellow">Extensión de 2 años confirmada</span>`]);
  advanceSeason();
}

/**
 * Avanza al siguiente contrato de 2 años (edad +2, seasonInContract = 1)
 */
function advanceSeason() {
  player.edad += 2;
  player.seasonInContract = 1;
  player.pj  = 0;
  player.gls = 0;
  player.ast = 0;
  player.par = 0;
  player.p0  = 0;

  // Retirada tras los 28 años (6 contratos de 2 años: 16, 18, 20, 22, 24, 26 -> 28)
  if (player.edad >= 28) {
    player.phase = 'retirement';
    DOM.marketSec.classList.add('hidden');
    DOM.retirementSec.classList.remove('hidden');
    renderRetirement();
  } else {
    startSeason();
  }
}

/**
 * Rueda de prensa final
 */
function renderRetirement() {
  player.phase = 'retirement';
  clearCareerProgress();

  DOM.retirementSec.innerHTML = '';

  let titleEval = '';
  let descEval = '';
  let colorClass = 'text-yellow';
  
  if (player.media >= 85) {
    titleEval = '¡BALÓN DE ORO Y LEYENDA MUNDIAL! 🏆';
    descEval = 'Te has convertido en uno de los mejores jugadores de la historia de este deporte. Tu camiseta cuelga en el museo del fútbol y las grandes marcas pelean por tus derechos.';
  } else if (player.media >= 75) {
    titleEval = '¡ÍDOLO DE LA AFICIÓN Y CAPITÁN! 🌟';
    descEval = 'Has tenido una carrera magnífica en primera división. Disputaste competiciones europeas de nivel, levantaste alguna copa y te retiraste con el brazalete de capitán puesto.';
    colorClass = 'text-green';
  } else if (player.media >= 66) {
    titleEval = 'JUGADOR PROFESIONAL SÓLIDO ⚽';
    descEval = 'Lograste mantenerte en primera división. Fuiste un jugador clave de rotación en equipos de mitad de tabla y acumulaste goles y buenas actuaciones.';
    colorClass = 'text-green';
  } else {
    titleEval = 'PROMESA INCUMPLIDA 📉';
    descEval = 'Tu carrera no llegó a despegar del todo. Te mantuviste en filiales o divisiones menores sin dar el salto de calidad que esperaba el míster.';
    colorClass = 'text-red';
  }

  // Calculamos totales acumulados en la carrera
  let totalPj = 0;
  let totalGls = 0;
  let totalAst = 0;
  
  player.careerHistory.forEach(h => {
    totalPj += h.pj;
    totalGls += h.gls;
    totalAst += h.ast;
  });

  const timelineHTML = player.careerHistory
    .map(h => {
      const clubData = findClubData(h.club);
      const logoTag = clubData ? `<img src="${getLogoUrl(clubData.logo)}" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'" alt="" class="tl-club-logo" style="width: 14px; height:14px; object-fit:contain; vertical-align:middle; margin-right:4px;">` : '';
      return `<span class="timeline-club">${logoTag}${h.club} (${h.rangoEdad || h.edad} años - ${h.gls} GLS)</span>`;
    })
    .join(' <span class="timeline-arrow">→</span> ');

  const titleHeader = document.createElement('h3');
  titleHeader.className = 'retirement-title';
  titleHeader.id = 'career-retirement-title';
  titleHeader.textContent = '¡Rueda de Prensa de Retirada!';
  titleHeader.tabIndex = -1;
  DOM.retirementSec.appendChild(titleHeader);
  titleHeader.focus();

  const details = document.createElement('div');
  details.className = 'retirement-card';
  details.innerHTML = `
    <div class="jersey-final-badge">
      <div class="logo-badge" style="width:70px; height:70px; font-size:2rem; border-radius:10px 10px 30px 30px; border:2px solid #fff; background:var(--accent-green); color:var(--bg-primary); transform:rotate(-5deg);">${player.numero}</div>
    </div>
    <h4 class="retirement-val-title ${colorClass}">${titleEval}</h4>
    <p class="retirement-val-desc">${descEval}</p>
    
    <div class="retirement-stats-grid">
      <div class="stat-box-ret">
        <span class="stat-lbl-ret">Media Máxima</span>
        <span class="stat-val-ret text-green">${player.media} OVR</span>
      </div>
      <div class="stat-box-ret">
        <span class="stat-lbl-ret">Totales Carrera</span>
        <span class="stat-val-ret text-yellow" style="font-size: 1.15rem; margin-top: 0.25rem;">
          🏟️ ${totalPj} PJ | ${player.posicion === 'POR' ? '🧤' : '⚽'} ${totalGls} | ${player.posicion === 'POR' ? '🔒' : '👟'} ${totalAst}
        </span>
      </div>
    </div>

    <div class="retirement-history">
      <h5>Historial de Traspasos & Trayectoria:</h5>
      <div class="history-timeline">${timelineHTML}</div>
    </div>

    <button id="career-retirement-hub-btn" class="btn-primary" style="margin-top: 1.5rem; width:100%;">
      🏃‍♂️ Salir en Rueda de Prensa (Volver al Hub)
    </button>
  `;

  details.querySelector('#career-retirement-hub-btn').onclick = () => {
    window.location.hash = '#/';
  };

  DOM.retirementSec.appendChild(details);
}

/**
 * Actualiza el ID Card del jugador, estadísticas acumuladas y el timeline cronológico
 */
function updateDashboardUI() {
  // Dorsal y Apellido
  DOM.idJerseyBadge.textContent = `#${player.numero}`;
  DOM.idOvrVal.textContent = player.media;
  DOM.idPos.textContent = player.posicion;
  DOM.idAgeVal.textContent = `${player.edad}-${player.edad + 2}`;
  DOM.idVal.textContent = formatEuro(player.valorMercado);
  
  // Apellido
  const surnameEl = document.getElementById('id-jersey-name');
  if (surnameEl) surnameEl.textContent = player.apellido;

  // Abreviación de País y Bandera CDN
  const countryCode = getCountryCodeForFlagCDN(player.nacionalidad);
  DOM.idCountryBadge.innerHTML = `
    <img src="https://flagcdn.com/w20/${countryCode}.png" alt="${player.nacionalidad}" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.5);"> ${getCountryAbbr(player.nacionalidad)}
  `;

  // Logo y Nombre del Club Actual
  const currentClubObj = findClubData(player.clubActual);
  if (currentClubObj) {
    DOM.idClubLogo.src = getLogoUrl(currentClubObj.logo);
    DOM.idClubLogo.style.display = 'block';
  } else {
    DOM.idClubLogo.style.display = 'none';
  }
  DOM.idClubVal.textContent = player.clubActual;

  // Acumular y mostrar totales históricos en el panel izquierdo
  let totalPj  = player.pj;
  let totalGls = player.gls;
  let totalAst = player.ast;

  player.careerHistory.forEach(h => {
    totalPj  += h.pj;
    totalGls += h.gls;
    totalAst += h.ast;
  });

  DOM.pjVal.textContent  = totalPj;
  DOM.glsVal.textContent = totalGls;
  DOM.astVal.textContent = totalAst;

  // Adaptar etiquetas de estadísticas según posición (Portero usa PAR/P0)
  const col1Lbl  = document.getElementById('stat-col1-lbl');
  const col2Lbl  = document.getElementById('stat-col2-lbl');
  const col1Icon = document.getElementById('stat-col1-icon');
  const col2Icon = document.getElementById('stat-col2-icon');
  if (col1Lbl && col2Lbl) {
    if (player.posicion === 'POR') {
      col1Lbl.textContent  = 'PAR';
      col2Lbl.textContent  = 'P0';
      if (col1Icon) col1Icon.textContent = '🧤';
      if (col2Icon) { col2Icon.textContent = '🔒'; col2Icon.className = 'stat-icon'; }
    } else {
      col1Lbl.textContent  = 'GLS';
      col2Lbl.textContent  = 'AST';
      if (col1Icon) col1Icon.textContent = '⚽';
      if (col2Icon) { col2Icon.textContent = '👟'; col2Icon.className = 'stat-icon text-yellow'; }
    }
  }

  // Vitrina de Trofeos Dinámica
  renderTrophies(totalPj, totalGls);

  // Renderizar la grilla de Historial / Timeline (Derecha) por bloques de 2 años
  renderTimelineList();

  if (!player.valorMarketMax || player.valorMercado > player.valorMarketMax) {
    player.valorMarketMax = player.valorMercado;
  }
}

/**
 * Dibuja la grilla de la línea de tiempo por contratos de 2 años (16-18, 18-20, 20-22, 22-24, 24-26, 26-28)
 */
function renderTimelineList() {
  DOM.timelineList.innerHTML = '';

  const ageBlocks = [
    { start: 16, end: 18 },
    { start: 18, end: 20 },
    { start: 20, end: 22 },
    { start: 22, end: 24 },
    { start: 24, end: 26 },
    { start: 26, end: 28 }
  ];

  ageBlocks.forEach(block => {
    const row = document.createElement('div');
    row.className = 'timeline-row';

    const record = player.careerHistory.find(h => h.edad === block.start);

    if (record) {
      // Bloque completado
      row.classList.add('completed');
      const isGK = player.posicion === 'POR';
      const col1Label = isGK ? '🧤' : '⚽';
      const col2Label = isGK ? '🔒' : '👟';

      row.innerHTML = `
        <span class="tl-age-box">${block.start}-${block.end}</span>
        <div class="tl-club-box">
          <img src="${getLogoUrl(record.logo)}" alt="" class="tl-club-logo" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'">
          <span>${record.club}</span>
        </div>
        <span class="tl-ovr-pill">${record.media}</span>
        <span class="tl-stat-num">🏟️ ${record.pj}</span>
        <span class="tl-stat-num">${col1Label} ${record.gls}</span>
        <span class="tl-stat-num">${col2Label} ${record.ast}</span>
      `;
    } else if (player.edad === block.start) {
      // Bloque actual activo
      row.classList.add('active');
      const isGK = player.posicion === 'POR';
      const col1Label = isGK ? '🧤' : '⚽';
      const col2Label = isGK ? '🔒' : '👟';
      
      if (player.phase === 'market') {
        row.innerHTML = `
          <span class="tl-age-box">${block.start}-${block.end}</span>
          <div class="tl-club-box">
            <span class="tl-club-placeholder">❓ Eligiendo contrato...</span>
          </div>
          <span class="tl-ovr-pill" style="background:#475569;">-</span>
          <span class="tl-stat-num">-</span>
          <span class="tl-stat-num">-</span>
          <span class="tl-stat-num">-</span>
        `;
      } else {
        const currentClubObj = findClubData(player.clubActual);
        const logoSrc = currentClubObj ? currentClubObj.logo : '';
        row.innerHTML = `
          <span class="tl-age-box">${block.start}-${block.end}</span>
          <div class="tl-club-box">
            <img src="${getLogoUrl(logoSrc)}" alt="" class="tl-club-logo" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'">
            <span>${player.clubActual}</span>
          </div>
          <span class="tl-ovr-pill">${player.media}</span>
          <span class="tl-stat-num">🏟️ ${player.pj}</span>
          <span class="tl-stat-num">${col1Label} ${player.gls}</span>
          <span class="tl-stat-num">${col2Label} ${player.ast}</span>
        `;
      }
    } else {
      // Bloque futuro vacío
      row.classList.add('empty');
      row.innerHTML = `
        <span class="tl-age-box">${block.start}-${block.end}</span>
        <div class="tl-club-box">
          <span class="tl-club-placeholder">-</span>
        </div>
        <span class="tl-ovr-pill" style="background:#1f2937; color:#475569;">-</span>
        <span class="tl-stat-num">-</span>
        <span class="tl-stat-num">-</span>
        <span class="tl-stat-num">-</span>
      `;
    }

    DOM.timelineList.appendChild(row);
  });
}

/**
 * Otorga copas dinámicas según el rendimiento para poblar la vitrina
 */
function renderTrophies(pj, gls) {
  DOM.trophyCabinet.innerHTML = '';
  const trophies = [];

  if (player.media >= 83) {
    trophies.push({ emoji: '🏆', name: 'Champions League' });
  }
  if (player.media >= 75 && pj >= 50) {
    trophies.push({ emoji: '🥇', name: 'Copa de la Liga' });
  }
  if (gls >= 30) {
    trophies.push({ emoji: '👟', name: 'Bota de Oro del Club' });
  }

  if (trophies.length > 0) {
    trophies.forEach(t => {
      const span = document.createElement('span');
      span.className = 'trophy-item';
      span.title = t.name;
      span.textContent = t.emoji;
      DOM.trophyCabinet.appendChild(span);
    });
  } else {
    DOM.trophyCabinet.innerHTML = '<span class="empty-cabinet">🏆 VITRINA VACÍA</span>';
  }
}

/**
 * Utilidad de búsqueda de club por nombre
 */
function findClubData(clubName) {
  for (const tier in careerClubs) {
    const found = careerClubs[tier].find(c => c.name === clubName);
    if (found) return found;
  }
  return null;
}

// Persiste el Modo Carrera
export function saveCareerProgress() {
  localStorage.setItem('truji_career_progress', JSON.stringify(player));
}

export function getCareerProgress() {
  try {
    const raw = localStorage.getItem('truji_career_progress');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Error cargando el progreso de carrera:', e);
    return null;
  }
}

export function clearCareerProgress() {
  localStorage.removeItem('truji_career_progress');
}

// Traductores de banderas y códigos
function getCountryAbbr(nation) {
  const c = EUROPEAN_COUNTRIES.find(x => x.name === nation);
  if (!c) return 'ESP';
  return c.code.toUpperCase().replace('GB-', '');
}

function getCountryCodeForFlagCDN(nation) {
  const c = EUROPEAN_COUNTRIES.find(x => x.name === nation);
  return c ? c.code : 'es';
}

function formatEuro(value) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
}

// Bind early retirement/abandonment behavior
const retireEarlyBtn = document.getElementById('career-retire-early-btn');
if (retireEarlyBtn) {
  retireEarlyBtn.addEventListener('click', () => {
    clearCareerProgress();
    window.location.hash = '#/';
  });
}


