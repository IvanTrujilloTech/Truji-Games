import { gamesData } from './gamesData.js';
import { illustrations } from './illustrations.js';

// Guardamos el estado del juego en un objeto simple.
let state = {
  gameId: null,
  activeGame: null,
  currentSceneId: null,
  stats: {
    fama: 0,
    dinero: 0,
    fisico: 0,
    paciencia: 0
  }
};

// Referencias a los elementos del DOM que vamos a manipular seguido.
const DOM = {
  hub: document.getElementById('hub-view'),
  engine: document.getElementById('engine-view'),
  errorView: document.getElementById('error-view'),
  // Stats
  statFama: document.getElementById('stat-fama-bar'),
  statFamaVal: document.getElementById('stat-fama-val'),
  statDinero: document.getElementById('stat-dinero-bar'),
  statDineroVal: document.getElementById('stat-dinero-val'),
  statFisico: document.getElementById('stat-fisico-bar'),
  statFisicoVal: document.getElementById('stat-fisico-val'),
  statPaciencia: document.getElementById('stat-paciencia-bar'),
  statPacienciaVal: document.getElementById('stat-paciencia-val'),
  // Contenedores del juego
  gameTitle: document.getElementById('game-active-title'),
  sceneTitle: document.getElementById('scene-title'),
  illustration: document.getElementById('scene-illustration-container'),
  narrativeText: document.getElementById('scene-narrative-text'),
  choicesContainer: document.getElementById('scene-choices-container'),
  feedbackContainer: document.getElementById('feedback-overlay')
};

/**
 * Arranca un juego desde cero o restaura una partida guardada.
 * Si le pasamos 'restoreState', saltamos directo a esa escena.
 */
export function loadGame(gameId, restoreState = null) {
  const game = gamesData[gameId];
  if (!game) {
    showErrorScreen(gameId, 'inicio', 'El juego seleccionado no existe en los datos del sistema.');
    return;
  }

  state.gameId = gameId;
  state.activeGame = game;

  if (restoreState) {
    // Si viene una partida previa, recuperamos estadísticas y posición
    state.currentSceneId = restoreState.currentSceneId;
    state.stats = { ...restoreState.stats };
  } else {
    // Si es partida nueva, inicializamos con los valores por defecto del JSON
    state.currentSceneId = 'inicio';
    state.stats = { ...game.initialStats };
    clearProgress(); // Limpiamos cualquier rastro viejo del storage
  }

  // Intercambiamos pantallas con una transición visual rápida
  DOM.hub.classList.add('hidden');
  DOM.engine.classList.remove('hidden');
  DOM.errorView.classList.add('hidden');

  // Actualizamos el hash de la URL para que el historial funcione como SPA
  window.location.hash = `#/juego/${gameId}`;

  // Título del juego en la barra superior
  DOM.gameTitle.textContent = game.title;

  // Dibujamos la escena actual
  renderScene(state.currentSceneId);
}

/**
 * Dibuja la escena en el HTML, actualizando textos, botones e ilustraciones.
 * Aquí manejamos el foco para accesibilidad y la tolerancia a fallos.
 */
export function renderScene(sceneId) {
  const scene = state.activeGame.scenes[sceneId];

  // ¡Tolerancia a fallos! Si el ID de la escena no existe en el JSON
  if (!scene) {
    showErrorScreen(state.gameId, sceneId, `No pudimos iniciar la jugada. La escena "${sceneId}" no está definida en el árbol de decisiones del juego.`);
    return;
  }

  state.currentSceneId = sceneId;

  // Actualizamos las barras de estadísticas (postureo, pasta, fuelle, míster)
  updateStatsUI();

  // Ponemos el título de la escena y le metemos el foco para lectores de pantalla
  DOM.sceneTitle.textContent = `Paso actual: ${getFriendlySceneName(sceneId)}`;
  DOM.sceneTitle.focus();

  // Renderizar ilustración SVG dinámica
  const svgRenderer = illustrations[scene.image] || illustrations['tactical-play'];
  DOM.illustration.innerHTML = svgRenderer();

  // Cargamos la narrativa en el contenedor que tiene aria-live="polite"
  DOM.narrativeText.textContent = scene.text;

  // Limpiamos los botones anteriores para meter los nuevos
  DOM.choicesContainer.innerHTML = '';

  if (scene.isEnding) {
    // Si es un final de juego, mostramos los detalles finales y opciones de reinicio
    renderEnding(scene);
  } else {
    // Si es una escena normal, dibujamos sus botones de decisión
    scene.options.forEach((option) => {
      const button = document.createElement('button');
      button.className = 'choice-btn';
      button.innerHTML = `
        <span class="choice-text">${option.text}</span>
        <span class="choice-arrow">→</span>
      `;
      button.addEventListener('click', () => makeChoice(option));
      DOM.choicesContainer.appendChild(button);
    });
  }
}

/**
 * Procesa la opción elegida por el jugador:
 * Aplica consecuencias, muestra alertas en pantalla y avanza a la siguiente escena.
 */
function makeChoice(option) {
  // Aplicar efectos a las estadísticas numéricas si existen
  if (option.effects) {
    const feedbackItems = [];
    
    Object.keys(option.effects).forEach((key) => {
      const change = option.effects[key];
      if (change !== 0) {
        // Aseguramos que los valores se mantengan siempre entre 0 y 100
        const prevValue = state.stats[key];
        state.stats[key] = Math.max(0, Math.min(100, state.stats[key] + change));
        
        // Creamos una etiqueta visual para el aviso de cambio (ej: "+15 Fuelle")
        const actualChange = state.stats[key] - prevValue;
        if (actualChange !== 0) {
          const sign = actualChange > 0 ? '+' : '';
          const name = getStatFriendlyName(key);
          const colorClass = actualChange > 0 ? 'text-green' : 'text-red';
          feedbackItems.push(`<span class="${colorClass}">${sign}${actualChange} en ${name}</span>`);
        }
      }
    });

    // Mostramos un mensajito flotante (Toast) sobre lo que acaba de pasar
    if (feedbackItems.length > 0) {
      showFloatingFeedback(option.feedback || 'Tu decisión ha causado impacto en la plantilla.', feedbackItems);
    }
  }

  // Verificamos si alguna estadística llegó a un extremo catastrófico (0 o 100)
  const thresholdEnding = checkStatThresholds();
  if (thresholdEnding) {
    // Si saltó un fin de juego por estadística vacía/llena, renderizamos ese final del sistema
    clearProgress();
    renderSystemEnding(thresholdEnding);
    return;
  }

  // Si todo sigue normal, avanzamos de escena y guardamos progreso
  saveProgress();
  renderScene(option.nextScene);
}

/**
 * Renderiza la pantalla final del juego según los datos del JSON
 */
function renderEnding(scene) {
  clearProgress(); // Limpiamos la partida guardada porque el juego ya terminó

  // Determinamos clase de borde según el tipo de final
  let borderClass = 'border-neutral';
  let badgeText = 'RESULTADO';
  if (scene.endingType === 'victory') {
    borderClass = 'border-victory';
    badgeText = '¡VICTORIA!';
  } else if (scene.endingType === 'gameover') {
    borderClass = 'border-gameover';
    badgeText = '¡GAME OVER!';
  }

  const endingCard = document.createElement('div');
  endingCard.className = `ending-card ${borderClass}`;
  endingCard.innerHTML = `
    <div class="ending-badge">${badgeText}</div>
    <p class="ending-desc">${scene.textEnding}</p>
  `;
  DOM.choicesContainer.appendChild(endingCard);

  // Agregamos botones para volver a jugar o ir al hub
  const actionContainer = document.createElement('div');
  actionContainer.className = 'ending-actions';
  
  const restartBtn = document.createElement('button');
  restartBtn.className = 'btn-primary';
  restartBtn.textContent = 'Jugar de nuevo';
  restartBtn.addEventListener('click', () => {
    loadGame(state.gameId);
  });

  const lobbyBtn = document.createElement('button');
  lobbyBtn.className = 'btn-secondary';
  lobbyBtn.textContent = 'Volver al vestuario';
  lobbyBtn.addEventListener('click', () => {
    window.location.hash = '#/';
  });

  actionContainer.appendChild(restartBtn);
  actionContainer.appendChild(lobbyBtn);
  DOM.choicesContainer.appendChild(actionContainer);
}

/**
 * Maneja finales automáticos cuando una estadística llega a 0 o 100.
 * Retorna la clave del final si aplica, o null.
 */
function checkStatThresholds() {
  if (state.stats.fisico <= 0) return 'fisico_0';
  if (state.stats.paciencia <= 0) return 'paciencia_0';
  if (state.stats.fama <= 0) return 'fama_0';
  if (state.stats.dinero <= 0) return 'dinero_0';
  
  if (state.stats.fama >= 100) return 'fama_100';
  if (state.stats.paciencia >= 100) return 'paciencia_100';

  return null;
}

/**
 * Renderiza finales del sistema gatillados por desborde de estadísticas
 */
function renderSystemEnding(type) {
  let text = '';
  let endingType = 'gameover';
  let svgName = 'gameover-bars';

  switch (type) {
    case 'fisico_0':
      text = "¡Colapso Físico! Te has quedado sin fuelle. Has sufrido un tirón muscular a mitad de carrera y has tenido que salir en camilla con asistencia médica. El míster te manda a rehabilitación y te pierdes la mitad de la temporada.";
      svgName = 'red-card';
      break;
    case 'paciencia_0':
      text = "¡El míster se ha hartado! La paciencia del entrenador llegó a cero. Tus desplantes y falta de disciplina colmaron el vaso. Coge tus botas y entrena con el filial indefinidamente.";
      svgName = 'red-card';
      break;
    case 'fama_0':
      text = "¡El Olvido! Te convertiste en un jugador invisible. La grada no te conoce, la prensa no te hace entrevistas y tu representante te ha bloqueado en WhatsApp. Nadie se acuerda de tu debut.";
      break;
    case 'dinero_0':
      text = "¡Bancarrota Total! Te has gastado los pocos billetes del debut en caprichos innecesarios y multas del club. No tienes dinero ni para el abono transporte ni para la gasolina. Te toca pedirle prestado al utillero.";
      break;
    case 'fama_100':
      text = "¡Postureo Cósmico! Tu fama llegó al 100%. Te has convertido en una celebridad mundial instantánea. Tienes más contratos de marcas de ropa que minutos jugados, pero el dinero y el éxito te sonríen.";
      endingType = 'victory';
      svgName = 'victory-selfish';
      break;
    case 'paciencia_100':
      text = "¡El ojito derecho del míster! Te ganaste la confianza total del entrenador. Te trata como a un hijo, te consulta las tácticas antes de los partidos y tienes el brazalete de capitán asegurado.";
      endingType = 'victory';
      svgName = 'victory-team';
      break;
  }

  // Forzamos actualización visual de barras en 0 o 100
  updateStatsUI();

  // Cargamos ilustración de fin
  const svgRenderer = illustrations[svgName] || illustrations['gameover-bars'];
  DOM.illustration.innerHTML = svgRenderer();

  DOM.narrativeText.textContent = text;
  DOM.choicesContainer.innerHTML = '';

  renderEnding({
    isEnding: true,
    endingType: endingType,
    textEnding: text
  });
}

/**
 * Actualiza el ancho y los colores de las barras de estadísticas.
 * Si están muy bajas, se ponen rojas para alertar al jugador.
 */
function updateStatsUI() {
  const bars = [
    { el: DOM.statFama, valEl: DOM.statFamaVal, val: state.stats.fama },
    { el: DOM.statDinero, valEl: DOM.statDineroVal, val: state.stats.dinero },
    { el: DOM.statFisico, valEl: DOM.statFisicoVal, val: state.stats.fisico },
    { el: DOM.statPaciencia, valEl: DOM.statPacienciaVal, val: state.stats.paciencia }
  ];

  bars.forEach((bar) => {
    bar.el.style.width = `${bar.val}%`;
    bar.valEl.textContent = `${bar.val}%`;

    // Lógica visual de colores de alerta táctica
    bar.el.classList.remove('bg-red', 'bg-yellow', 'bg-green');
    if (bar.val < 25) {
      bar.el.classList.add('bg-red'); // Alerta roja, ¡al banquillo!
    } else if (bar.val < 50) {
      bar.el.classList.add('bg-yellow'); // Cuidado, estás al límite
    } else {
      bar.el.classList.add('bg-green'); // Todo en orden, pisando firme
    }
  });
}

/**
 * Crea una notificación flotante arriba de la pantalla con los cambios de estadísticas.
 */
export function showFloatingFeedback(message, changes) {
  const container = document.getElementById('feedback-overlay');
  if (!container) return;
  
  // Eliminamos cualquier toast anterior para no acumular basura
  const existing = document.querySelector('.floating-feedback');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'floating-feedback';
  toast.innerHTML = `
    <p class="feedback-msg">${message}</p>
    <div class="feedback-changes">${changes.join(' | ')}</div>
  `;

  container.appendChild(toast);

  // Lo borramos automáticamente después de 3.5 segundos con animación de salida
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('transitionend', () => toast.remove());
  }, 3500);
}

/**
 * Muestra una pantalla elegante en caso de errores en la carga de escenas del JSON.
 */
export function showErrorScreen(gameId, sceneId, details) {
  DOM.hub.classList.add('hidden');
  DOM.engine.classList.add('hidden');
  DOM.errorView.classList.remove('hidden');

  const errorTitle = document.getElementById('error-title');
  const errorDetails = document.getElementById('error-details');
  const errorLobbyBtn = document.getElementById('error-lobby-btn');

  errorTitle.textContent = '¡TARJETA ROJA AL JSON!';
  errorDetails.innerHTML = `
    Hubo un error al intentar cargar la escena <strong>"${sceneId}"</strong> de la partida: <em>"${gameId}"</em>.
    <br><br>
    <strong>Detalles técnicos:</strong> ${details}
  `;

  // Aseguramos que el botón de volver al inicio limpie el storage fallido
  errorLobbyBtn.addEventListener('click', () => {
    clearProgress();
    window.location.hash = '#/';
  });
}

// ==========================================
// PERSISTENCIA (localStorage)
// ==========================================

export function saveProgress() {
  const data = {
    gameId: state.gameId,
    currentSceneId: state.currentSceneId,
    stats: state.stats
  };
  localStorage.setItem('truji_games_progress', JSON.stringify(data));
}

export function getSavedProgress() {
  try {
    const raw = localStorage.getItem('truji_games_progress');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Error cargando el localStorage:', e);
    return null;
  }
}

export function clearProgress() {
  localStorage.removeItem('truji_games_progress');
}

// ==========================================
// TRADUCCIONES Y FORMATEO
// ==========================================

function getStatFriendlyName(key) {
  switch (key) {
    case 'fama': return 'Postureo';
    case 'dinero': return 'Pasta';
    case 'fisico': return 'Fuelle';
    case 'paciencia': return 'Lupa del Míster';
    default: return key;
  }
}

function getFriendlySceneName(id) {
  switch (id) {
    case 'inicio': return 'El Debut';
    case 'posicionamiento': return 'Banda Derecha';
    case 'tribuna_encendida': return 'Grada Encendida';
    case 'remate_arco': return 'Cara a Cara';
    case 'centro_asistencia': return 'Pase de la Muerte';
    default: return 'El Vestuario';
  }
}
