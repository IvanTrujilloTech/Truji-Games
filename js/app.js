import { gamesCatalog, gamesData } from './gamesData.js';
import { loadGame, getSavedProgress } from './gameEngine.js';
import { illustrations } from './illustrations.js';

// Elementos globales del DOM que controlamos desde la app principal
const DOM = {
  hub: document.getElementById('hub-view'),
  engine: document.getElementById('engine-view'),
  errorView: document.getElementById('error-view'),
  catalogGrid: document.getElementById('catalog-grid'),
  continueBtn: document.getElementById('hero-continue-btn'),
  exploreBtn: document.getElementById('hero-explore-btn')
};

// Al cargar el documento, iniciamos el enrutador y dibujamos el Hub
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

/**
 * Pone a punto la aplicación, cargando el catálogo y configurando rutas
 */
function initApp() {
  // Renderizar las cards de juegos deportivos en el catálogo
  renderCatalog();

  // Comprobar si el usuario dejó una partida colgada en localStorage
  checkActiveSession();

  // Configurar el enrutador basado en hashes
  window.addEventListener('hashchange', router);
  
  // Ejecutamos el router la primera vez por si entran directo con un enlace compartido
  router();

  // Botón Explorar del Hero: te manda al césped (el catálogo)
  DOM.exploreBtn.addEventListener('click', () => {
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });

  // Botón Continuar del Hero: retoma la partida colgada
  DOM.continueBtn.addEventListener('click', () => {
    const saved = getSavedProgress();
    if (saved) {
      loadGame(saved.gameId, saved);
    }
  });
}

/**
 * Revisa el Hash de la URL para saber si mostrar el Hub o cargar el juego
 */
function router() {
  const hash = window.location.hash;

  if (hash.startsWith('#/juego/')) {
    // Si la ruta pide juego, extraemos el ID del juego (ej: #/juego/debut -> debut)
    const gameId = hash.replace('#/juego/', '');
    
    // Si no está cargado ya en el motor, lo levantamos
    // Esto permite que al recargar (F5) en la pantalla de juego, se cargue de nuevo
    const saved = getSavedProgress();
    
    if (saved && saved.gameId === gameId) {
      // Si hay progreso guardado de este juego específico, lo restauramos
      loadGame(gameId, saved);
    } else {
      // Si no, iniciamos una partida limpia desde el vestuario
      loadGame(gameId);
    }
  } else {
    // Para cualquier otro hash (o si está vacío/en #/), mostramos el Hub principal
    DOM.hub.classList.remove('hidden');
    DOM.engine.classList.add('hidden');
    DOM.errorView.classList.add('hidden');
    
    // Limpiamos el hash para mantenerlo prolijo en el home
    if (window.location.hash !== '#/' && window.location.hash !== '') {
      window.location.hash = '#/';
    }

    // Re-checkear sesión activa al volver al Hub (por si terminó un juego)
    checkActiveSession();
  }
}

/**
 * Renderiza de forma dinámica las tarjetas de juegos disponibles
 */
function renderCatalog() {
  DOM.catalogGrid.innerHTML = '';

  gamesCatalog.forEach((game) => {
    const card = document.createElement('article');
    card.className = 'game-card';
    
    // Buscamos la portada SVG correspondiente
    const svgRenderer = illustrations[game.image] || illustrations['stadium-entrance'];

    // Contenido HTML de la tarjeta
    card.innerHTML = `
      <div class="card-cover">
        ${svgRenderer()}
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="badge badge-difficulty ${game.difficultyClass}">${game.difficulty}</span>
          <span class="badge badge-duration">${game.duration}</span>
        </div>
        <h3 class="card-title">${game.title}</h3>
        <p class="card-desc">${game.description}</p>
        <div class="card-footer">
          ${
            game.playable
              ? `<button class="btn-play" data-game="${game.id}">Jugar Ahora</button>`
              : `<button class="btn-disabled" disabled>Próxima Jornada</button>`
          }
        </div>
      </div>
    `;

    DOM.catalogGrid.appendChild(card);
  });

  // Asignamos listeners a los botones de "Jugar Ahora" creados dinámicamente
  const playButtons = DOM.catalogGrid.querySelectorAll('.btn-play');
  playButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const gameId = e.currentTarget.getAttribute('data-game');
      // Redirigir usando el hash activa el enrutador automáticamente
      window.location.hash = `#/juego/${gameId}`;
    });
  });
}

/**
 * Revisa el almacenamiento del navegador para ver si mostramos el botón
 * de "Continuar Partida" en la sección de bienvenida
 */
function checkActiveSession() {
  const saved = getSavedProgress();
  if (saved && gamesData[saved.gameId]) {
    // Si hay progreso y el juego existe, habilitamos el botón en el Hero
    DOM.continueBtn.classList.remove('hidden');
    // Le inyectamos el nombre del juego para que el usuario sepa qué va a retomar
    const game = gamesData[saved.gameId];
    DOM.continueBtn.innerHTML = `
      <span class="btn-icon">⚽</span> 
      Seguir jugando: ${game.title.split(':')[1] || game.title}
    `;
  } else {
    // Si no hay partidas previas, ocultamos el botón
    DOM.continueBtn.classList.add('hidden');
  }
}
