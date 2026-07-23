import { careerClubs, careerEvents } from './gamesData.js';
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

// Estado mutable del jugador en el Modo Carrera (con PJ, GLS, AST y carrera acumulada)
let player = {
  apellido: 'GARCÍA',
  numero: 10,
  piernaHabil: 'Derecha',
  nacionalidad: 'España',
  posicion: 'MCO',
  media: 62,
  valorMercado: 500000,
  clubActual: '',
  edad: 17,
  temporada: 1,
  historialClubes: [],
  
  // Estadísticas de la temporada activa
  pj: 0,
  gls: 0,
  ast: 0,

  // Historial completo temporada a temporada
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
  player.edad = 17;
  player.temporada = 1;
  player.historialClubes = [];
  player.pj = 0;
  player.gls = 0;
  player.ast = 0;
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
  DOM.dashboardSec.classList.add('hidden');
  DOM.marketSec.classList.add('hidden');
  DOM.retirementSec.classList.add('hidden');

  const inputName = document.getElementById('career-input-name');
  const inputNum = document.getElementById('career-input-num');
  const inputPos = document.getElementById('career-input-pos');
  const inputFoot = document.getElementById('career-input-foot');
  const inputNat = document.getElementById('career-input-nat');
  const startBtn = document.getElementById('career-start-btn');

  inputName.value = player.apellido;
  inputNum.value = player.numero;
  inputPos.value = player.posicion;
  inputFoot.value = player.piernaHabil;
  inputNat.value = player.nacionalidad;

  DOM.jerseyNum.textContent = player.numero;
  DOM.jerseyName.textContent = player.apellido.toUpperCase();

  const updateJersey = () => {
    DOM.jerseyNum.textContent = inputNum.value || '10';
    DOM.jerseyName.textContent = (inputName.value || 'GARCÍA').toUpperCase();
  };

  inputName.addEventListener('input', updateJersey);
  inputNum.addEventListener('input', updateJersey);

  startBtn.onclick = () => {
    player.apellido = (inputName.value || 'GARCÍA').trim().toUpperCase();
    player.numero = parseInt(inputNum.value) || 10;
    player.posicion = inputPos.value;
    player.piernaHabil = inputFoot.value;
    player.nacionalidad = inputNat.value;

    const t4Clubs = careerClubs.tier4;
    const randomClub = t4Clubs[Math.floor(Math.random() * t4Clubs.length)];
    player.clubActual = randomClub.name;
    player.historialClubes = [player.clubActual];
    player.pj = 0;
    player.gls = 0;
    player.ast = 0;

    player.phase = 'playing';
    DOM.onboardingSec.classList.add('hidden');
    DOM.dashboardSec.classList.remove('hidden');
    
    startSeason();
  };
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
  player.pj = 0;
  player.gls = 0;
  player.ast = 0;

  const shuffled = [...careerEvents].sort(() => 0.5 - Math.random());
  player.currentEvents = shuffled.slice(0, 3);

  updateDashboardUI();
  saveCareerProgress();

  DOM.eventSec.classList.remove('hidden');
  DOM.marketSec.classList.add('hidden');
  DOM.retirementSec.classList.add('hidden');

  loadEvent(0);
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
 * Resuelve la opción y simula progresión de partidos, goles y asistencias
 */
function chooseEventOption(option) {
  const prevMedia = player.media;
  const prevValue = player.valorMercado;

  player.media = Math.max(50, Math.min(99, player.media + option.effects.media));
  player.valorMercado = Math.max(50000, player.valorMercado + option.effects.valorMercado);

  // Simulación de partidos de liga tras cada dilema resuelto (ej. +12 partidos jugados)
  const addPj = 10 + Math.floor(Math.random() * 3);
  player.pj = Math.min(38, player.pj + addPj);

  // Goles y asistencias simulados según la posición del jugador
  let addGls = 0;
  let addAst = 0;

  if (player.posicion === 'DC') {
    addGls = Math.round(addPj * (player.media / 100) * (0.3 + Math.random() * 0.35));
    addAst = Math.round(addPj * (player.media / 100) * (0.05 + Math.random() * 0.1));
  } else if (player.posicion === 'MCO') {
    addGls = Math.round(addPj * (player.media / 100) * (0.08 + Math.random() * 0.12));
    addAst = Math.round(addPj * (player.media / 100) * (0.28 + Math.random() * 0.25));
  } else if (player.posicion === 'ED' || player.posicion === 'EI') {
    addGls = Math.round(addPj * (player.media / 100) * (0.16 + Math.random() * 0.18));
    addAst = Math.round(addPj * (player.media / 100) * (0.16 + Math.random() * 0.18));
  } else if (player.posicion === 'MC') {
    addGls = Math.round(addPj * (player.media / 100) * (0.04 + Math.random() * 0.08));
    addAst = Math.round(addPj * (player.media / 100) * (0.12 + Math.random() * 0.12));
  } else { // DFC
    addGls = Math.round(addPj * (player.media / 100) * (0.01 + Math.random() * 0.03));
    addAst = Math.round(addPj * (player.media / 100) * (0.01 + Math.random() * 0.02));
  }

  // Acumulamos las estadísticas en la temporada actual
  player.gls = Math.min(60, player.gls + addGls);
  player.ast = Math.min(40, player.ast + addAst);

  const mediaDiff = player.media - prevMedia;
  const valDiff = player.valorMercado - prevValue;
  const feedbackItems = [];

  if (mediaDiff !== 0) {
    const sign = mediaDiff > 0 ? '+' : '';
    const color = mediaDiff > 0 ? 'text-green' : 'text-red';
    feedbackItems.push(`<span class="${color}">${sign}${mediaDiff} Media</span>`);
  }
  if (valDiff !== 0) {
    const sign = valDiff > 0 ? '+' : '';
    const color = valDiff > 0 ? 'text-green' : 'text-red';
    feedbackItems.push(`<span class="${color}">${sign}${formatEuro(valDiff)}</span>`);
  }
  
  // Informamos de estadísticas en el toast si anotó o asistió
  if (addGls > 0 || addAst > 0) {
    feedbackItems.push(`<span class="text-yellow">⚽ +${addGls} GLS | 👟 +${addAst} AST</span>`);
  }

  showFloatingFeedback(option.feedback, feedbackItems);
  updateDashboardUI();

  const nextIndex = player.currentEventIndex + 1;
  loadEvent(nextIndex);
}

/**
 * Abre ventana de fichajes y consolida los resultados de la temporada
 */
function openTransferWindow() {
  player.phase = 'market';

  // Guardamos el año jugado en el historial antes de fichar o quedarse
  saveCurrentSeasonToHistory();

  saveCareerProgress();

  DOM.eventSec.classList.add('hidden');
  DOM.marketSec.classList.remove('hidden');

  renderOffers();
  updateDashboardUI();
}

/**
 * Guarda estadísticas consolidadas en el timeline histórico
 */
function saveCurrentSeasonToHistory() {
  // Comprobamos si ya tenemos guardada esta edad en el historial
  const existIdx = player.careerHistory.findIndex(h => h.edad === player.edad);
  
  const currentClubObj = findClubData(player.clubActual);
  const record = {
    edad: player.edad,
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
 * Renderiza el mercado de pases y el algoritmo de filtrado por Tiers
 */
function renderOffers() {
  DOM.marketSec.innerHTML = '';

  const ovr = player.media;
  let tierKey = 'tier4';
  let leagueName = '2ª División';
  let flagHTML = `<img src="https://flagcdn.com/w20/es.png" alt="España" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.3);">`;

  if (ovr >= 83) {
    tierKey = 'tier1';
    leagueName = 'Liga de Campeones';
    flagHTML = `<img src="https://flagcdn.com/w20/eu.png" alt="Europa" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.3);">`;
  } else if (ovr >= 75) {
    tierKey = 'tier2';
    leagueName = '1ª División (Europa)';
    flagHTML = `<img src="https://flagcdn.com/w20/eu.png" alt="Europa" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.3);">`;
  } else if (ovr >= 66) {
    tierKey = 'tier3';
    leagueName = '1ª División (Media)';
    flagHTML = `<img src="https://flagcdn.com/w20/es.png" alt="España" style="width: 16px; height: 11px; vertical-align: middle; margin-right: 4px; border-radius: 1px; box-shadow: 0 1px 2px rgba(0,0,0,0.3);">`;
  }

  const eligibleClubs = careerClubs[tierKey].filter(c => c.name !== player.clubActual);
  const shuffled = [...eligibleClubs].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 2);

  const title = document.createElement('h3');
  title.className = 'market-title';
  title.id = 'career-market-title';
  title.textContent = '¡Ventana de Fichajes Abierta!';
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
    const offerType = isLoan ? 'Salida a préstamo' : 'Fichaje definitivo';
    const offerPrice = isLoan ? 'Cesión de 1 año' : `${formatEuro(Math.round(player.valorMercado * 1.15))}`;

    card.innerHTML = `
      <div class="offer-club-header" style="align-items: center; text-align: center;">
        <span class="offer-badge-type">${offerType}</span>
        <img class="offer-card-emblem" src="${getLogoUrl(club.logo)}" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'" alt="" style="width: 45px; height: 45px; margin: 0.5rem 0; object-fit: contain;">
        <h4 class="offer-club-name">${club.name}</h4>
      </div>
      <div class="offer-details" style="text-align: center;">
        <p><strong>Condiciones:</strong> ${offerPrice}</p>
        <p><strong>Competición:</strong> ${flagHTML} ${leagueName}</p>
      </div>
      <button class="btn-primary btn-accept-offer" style="width: 100%;">Fichar por el club</button>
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
      <span class="offer-badge-type" style="background:#475569;">Permanencia</span>
      <div style="width: 45px; height: 45px; margin: 0.5rem 0; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">🤝</div>
      <h4 class="offer-club-name">Quedarse en tu club</h4>
    </div>
    <div class="offer-details" style="text-align: center;">
      <p>Decides rechazar todas las ofertas para jugar una temporada más en el <strong>${player.clubActual}</strong>.</p>
    </div>
    <button class="btn-secondary btn-reject-offers" style="width: 100%;">Permanecer aquí</button>
  `;
  rejectCard.querySelector('.btn-reject-offers').onclick = () => {
    rejectAllOffers();
  };

  grid.appendChild(rejectCard);
  DOM.marketSec.appendChild(grid);
}

/**
 * Acepta e ingresa al nuevo club
 */
function acceptOffer(clubName) {
  player.clubActual = clubName;
  player.historialClubes.push(clubName);
  
  showFloatingFeedback(`¡Traspaso confirmado! Fichaste por el ${clubName}.`, [`<span class="text-green">Nuevo contrato firmado</span>`]);
  advanceSeason();
}

/**
 * Sigue en el mismo club
 */
function rejectAllOffers() {
  showFloatingFeedback(`Sigues en el ${player.clubActual}.`, [`<span class="text-yellow">Permanencia de contrato</span>`]);
  advanceSeason();
}

/**
 * Avanza temporada y edad
 */
function advanceSeason() {
  player.edad += 1;
  player.temporada += 1;

  if (player.temporada > 6) {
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
      return `<span class="timeline-club">${logoTag}${h.club} (${h.edad} años - ${h.gls} GLS)</span>`;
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
          🏟️ ${totalPj} PJ | ⚽ ${totalGls} GLS | 👟 ${totalAst} AST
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
  DOM.idAgeVal.textContent = player.edad;
  DOM.idVal.textContent = formatEuro(player.valorMercado);
  
  // Apellido
  const surnameEl = document.getElementById('id-jersey-name');
  if (surnameEl) surnameEl.textContent = player.apellido;

  // Abreviación de País (ESP, ARG, etc.)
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
  let totalPj = player.pj;
  let totalGls = player.gls;
  let totalAst = player.ast;

  player.careerHistory.forEach(h => {
    totalPj += h.pj;
    totalGls += h.gls;
    totalAst += h.ast;
  });

  DOM.pjVal.textContent = totalPj;
  DOM.glsVal.textContent = totalGls;
  DOM.astVal.textContent = totalAst;

  // Vitrina de Trofeos Dinámica
  renderTrophies(totalPj, totalGls);

  // Renderizar la grilla de Historial / Timeline (Derecha)
  renderTimelineList();

  if (!player.valorMarketMax || player.valorMercado > player.valorMarketMax) {
    player.valorMarketMax = player.valorMercado;
  }
}

/**
 * Dibuja la grilla de la línea de tiempo cronológica por edad (Ages 17-22)
 */
function renderTimelineList() {
  DOM.timelineList.innerHTML = '';

  // Renderizamos de los 17 a los 22 años (6 temporadas)
  for (let age = 17; age <= 22; age++) {
    const row = document.createElement('div');
    row.className = 'timeline-row';

    // Buscamos si hay historial guardado para esta edad
    const record = player.careerHistory.find(h => h.edad === age);

    if (record) {
      // Edad completada (Pasada o recién consolidada)
      row.classList.add('completed');
      row.innerHTML = `
        <span class="tl-age-box">${age}</span>
        <div class="tl-club-box">
          <img src="${getLogoUrl(record.logo)}" alt="" class="tl-club-logo" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'">
          <span>${record.club}</span>
        </div>
        <span class="tl-ovr-pill">${record.media}</span>
        <span class="tl-stat-num">🏟️ ${record.pj}</span>
        <span class="tl-stat-num">⚽ ${record.gls}</span>
        <span class="tl-stat-num">👟 ${record.ast}</span>
      `;
    } else if (player.edad === age) {
      // Edad actual activa (Jugando o en Mercado)
      row.classList.add('active');
      
      if (player.phase === 'market') {
        // En mercado de pases eligiendo club
        row.innerHTML = `
          <span class="tl-age-box">${age}</span>
          <div class="tl-club-box">
            <span class="tl-club-placeholder">❓ Eligiendo club...</span>
          </div>
          <span class="tl-ovr-pill" style="background:#475569;">-</span>
          <span class="tl-stat-num">-</span>
          <span class="tl-stat-num">-</span>
          <span class="tl-stat-num">-</span>
        `;
      } else {
        // Jugando dilemas en su actual club
        const currentClubObj = findClubData(player.clubActual);
        const logoSrc = currentClubObj ? currentClubObj.logo : '';
        row.innerHTML = `
          <span class="tl-age-box">${age}</span>
          <div class="tl-club-box">
            <img src="${getLogoUrl(logoSrc)}" alt="" class="tl-club-logo" onerror="window.handleLogoError ? window.handleLogoError(this) : this.style.display='none'">
            <span>${player.clubActual}</span>
          </div>
          <span class="tl-ovr-pill">${player.media}</span>
          <span class="tl-stat-num">🏟️ ${player.pj}</span>
          <span class="tl-stat-num">⚽ ${player.gls}</span>
          <span class="tl-stat-num">👟 ${player.ast}</span>
        `;
      }
    } else {
      // Edad futura vacía
      row.classList.add('empty');
      row.innerHTML = `
        <span class="tl-age-box">${age}</span>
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
  }
}

/**
 * Otorga copas dinámicas según el rendimiento para poblar la vitrina
 */
function renderTrophies(pj, gls) {
  DOM.trophyCabinet.innerHTML = '';
  const trophies = [];

  // Requisitos ficticios pero inmersivos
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

// Traductores
function getCountryAbbr(nation) {
  switch (nation) {
    case 'España': return 'ESP';
    case 'Argentina': return 'ARG';
    case 'Brasil': return 'BRA';
    case 'Francia': return 'FRA';
    case 'Italia': return 'ITA';
    case 'Portugal': return 'POR';
    default: return 'ESP';
  }
}

function getCountryCodeForFlagCDN(nation) {
  switch (nation) {
    case 'España': return 'es';
    case 'Argentina': return 'ar';
    case 'Brasil': return 'br';
    case 'Francia': return 'fr';
    case 'Italia': return 'it';
    case 'Portugal': return 'pt';
    default: return 'es';
  }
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

