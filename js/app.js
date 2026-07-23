import { gamesCatalog, gamesData } from './gamesData.js';
import { loadGame, getSavedProgress } from './gameEngine.js';
import { loadCareer, getCareerProgress } from './careerEngine.js';
import { illustrations } from './illustrations.js';

// Elementos globales del DOM que controlamos desde la app principal
const DOM = {
  hub: document.getElementById('hub-view'),
  engine: document.getElementById('engine-view'),
  career: document.getElementById('career-view'),
  errorView: document.getElementById('error-view'),
  
  // Grillas separadas para juegos completos y demos
  gridComplete: document.getElementById('catalog-grid-complete'),
  gridDemo: document.getElementById('catalog-grid-demo'),
  
  // Botones de reanudación del Hero
  continueBtn: document.getElementById('hero-continue-btn'),
  continueCareerBtn: document.getElementById('hero-continue-career-btn'),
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

  // Comprobar si el usuario dejó alguna partida colgada en localStorage
  checkActiveSession();

  // Configurar el enrutador basado en hashes
  window.addEventListener('hashchange', router);
  
  // Ejecutamos el router la primera vez por si entran directo con un enlace compartido
  router();

  // Botón Explorar del Hero: te manda al césped (el catálogo)
  DOM.exploreBtn.addEventListener('click', () => {
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });

  // Botón Continuar del Hero para Historias Lineales
  DOM.continueBtn.addEventListener('click', () => {
    const saved = getSavedProgress();
    if (saved) {
      loadGame(saved.gameId, saved);
    }
  });

  // Botón Continuar del Hero para el Modo Carrera
  DOM.continueCareerBtn.addEventListener('click', () => {
    const saved = getCareerProgress();
    if (saved) {
      loadCareer(saved);
    }
  });
}

/**
 * Revisa el Hash de la URL para saber si mostrar el Hub, el juego lineal o el Modo Carrera
 */
function router() {
  const hash = window.location.hash;

  if (hash === '#/carrera') {
    // Modo Carrera activo
    DOM.hub.classList.add('hidden');
    DOM.engine.classList.add('hidden');
    DOM.errorView.classList.add('hidden');
    DOM.career.classList.remove('hidden');

    const saved = getCareerProgress();
    if (saved) {
      loadCareer(saved);
    } else {
      loadCareer();
    }
  } else if (hash.startsWith('#/juego/')) {
    // Juego Lineal activo (El Debut o La Copa)
    DOM.hub.classList.add('hidden');
    DOM.career.classList.add('hidden');
    DOM.errorView.classList.add('hidden');
    DOM.engine.classList.remove('hidden');

    const gameId = hash.replace('#/juego/', '');
    const saved = getSavedProgress();
    
    if (saved && saved.gameId === gameId) {
      loadGame(gameId, saved);
    } else {
      loadGame(gameId);
    }
  } else {
    // Hub / Landing principal activo
    DOM.hub.classList.remove('hidden');
    DOM.engine.classList.add('hidden');
    DOM.career.classList.add('hidden');
    DOM.errorView.classList.add('hidden');
    
    // Limpiamos el hash para mantenerlo prolijo en el home
    if (window.location.hash !== '#/' && window.location.hash !== '') {
      window.location.hash = '#/';
    }

    // Re-checkear sesiones activas al volver al Hub (por si terminaron o avanzaron un juego)
    checkActiveSession();
  }
}

/**
 * Renderiza las tarjetas dividiéndolas en Juegos Completos y Demos con pegatinas
 */
function renderCatalog() {
  DOM.gridComplete.innerHTML = '';
  DOM.gridDemo.innerHTML = '';

  gamesCatalog.forEach((game) => {
    const card = document.createElement('article');
    card.className = 'game-card';
    if (game.isDemo) {
      card.classList.add('demo-card');
    }
    
    // Buscamos la portada SVG correspondiente
    const svgRenderer = illustrations[game.image] || illustrations['stadium-entrance'];

    // Estructura HTML de la tarjeta con pegatina (Sticker) de DEMO si corresponde
    card.innerHTML = `
      <div class="card-cover">
        ${game.isDemo ? `<div class="demo-sticker">DEMO</div>` : ''}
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
              ? `<button class="btn-play" data-id="${game.id}" data-demo="${game.isDemo}">Jugar Ahora</button>`
              : `<button class="btn-disabled" disabled>Próxima Jornada</button>`
          }
        </div>
      </div>
    `;

    // Inyectamos en la grilla adecuada según sea juego completo o demo
    if (game.isDemo) {
      DOM.gridDemo.appendChild(card);
    } else {
      DOM.gridComplete.appendChild(card);
    }
  });

  // Asignamos listeners a los botones de "Jugar Ahora" creados dinámicamente
  const playButtons = document.querySelectorAll('.btn-play');
  playButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const isDemo = e.currentTarget.getAttribute('data-demo') === 'true';

      if (id === 'carrera') {
        window.location.hash = `#/carrera`;
      } else {
        window.location.hash = `#/juego/${id}`;
      }
    });
  });
}

/**
 * Revisa el almacenamiento del navegador para ver si mostramos los botones
 * de reanudación de partidas en el Hero
 */
function checkActiveSession() {
  // 1. Verificar partida lineal guardada (Demos)
  const savedGame = getSavedProgress();
  if (savedGame && gamesData[savedGame.gameId]) {
    DOM.continueBtn.classList.remove('hidden');
    const game = gamesData[savedGame.gameId];
    DOM.continueBtn.innerHTML = `
      <span class="btn-icon">⚽</span> 
      Reanudar Demo: ${game.title.split(':')[1] || game.title}
    `;
  } else {
    DOM.continueBtn.classList.add('hidden');
  }

  // 2. Verificar partida de carrera guardada
  const savedCareer = getCareerProgress();
  if (savedCareer && savedCareer.clubActual) {
    DOM.continueCareerBtn.classList.remove('hidden');
    DOM.continueCareerBtn.innerHTML = `
      <span class="btn-icon">🏆</span> 
      Reanudar Carrera: ${savedCareer.apellido} (${savedCareer.clubActual})
    `;
  } else {
    DOM.continueCareerBtn.classList.add('hidden');
  }
}
