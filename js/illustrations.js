/**
 * Ilustraciones vectoriales (SVG) de Truji-Games.
 * Las exportamos como funciones que retornan el string HTML del SVG.
 * Esto evita depender de archivos de imagen externos y permite carga inmediata offline.
 */
export const illustrations = {
  // Ilustración para la entrada al estadio (minuto 75, debut)
  'stadium-entrance': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="skyGlow" cx="50%" cy="100%" r="100%">
          <stop offset="0%" stop-color="#1e3a2f" />
          <stop offset="100%" stop-color="#070d0a" />
        </radialGradient>
        <linearGradient id="pitchGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#10b981" />
          <stop offset="100%" stop-color="#047857" />
        </linearGradient>
        <linearGradient id="lightBeam" x1="0%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </linearGradient>
      </defs>
      <!-- Cielo oscuro de noche de partido -->
      <rect width="400" height="250" fill="url(#skyGlow)" />
      <!-- Luces del estadio (reflectores) -->
      <path d="M 20 0 L 80 250 L 150 250 Z" fill="url(#lightBeam)" />
      <path d="M 380 0 L 320 250 L 250 250 Z" fill="url(#lightBeam)" />
      <!-- Focos en las esquinas -->
      <circle cx="20" cy="10" r="15" fill="#fff" filter="drop-shadow(0 0 10px #10b981)" />
      <circle cx="380" cy="10" r="15" fill="#fff" filter="drop-shadow(0 0 10px #10b981)" />
      <!-- Estructura del estadio (Silueta) -->
      <path d="M 0 150 Q 200 100 400 150 L 400 180 L 0 180 Z" fill="#111827" opacity="0.9" />
      <!-- El césped -->
      <path d="M 0 160 Q 200 140 400 160 L 400 250 L 0 250 Z" fill="url(#pitchGrad)" />
      <!-- Líneas de cal blanca del área -->
      <path d="M 120 250 L 160 180 L 240 180 L 280 250" fill="none" stroke="#ffffff" stroke-width="3" stroke-opacity="0.6" />
      <!-- Túnel de salida del jugador (Silueta central) -->
      <path d="M 180 200 L 220 200 L 230 250 L 170 250 Z" fill="#030712" />
      <path d="M 180 200 Q 200 190 220 200" fill="none" stroke="#10b981" stroke-width="4" />
      <!-- Cartel del debut con glow -->
      <text x="200" y="70" font-family="'Outfit', sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle" letter-spacing="2" filter="drop-shadow(0 0 8px #10b981)">EL DEBUT</text>
      <text x="200" y="95" font-family="'Inter', sans-serif" font-size="11" fill="#10b981" text-anchor="middle" font-weight="bold" letter-spacing="4">INGRESO AL TÚNEL</text>
    </svg>
  `,

  // Ilustración para decisiones tácticas (posicionamiento, jugada asociada)
  'tactical-play': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Fondo pizarra táctica verde oscuro -->
      <rect width="400" height="250" fill="#062f1e" rx="4" />
      <!-- Líneas de tiza del campo -->
      <rect x="20" y="20" width="360" height="210" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity="0.4" />
      <line x1="200" y1="20" x2="200" y2="230" stroke="#ffffff" stroke-width="2" stroke-opacity="0.4" />
      <circle cx="200" cy="125" r="45" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity="0.4" />
      <circle cx="200" cy="125" r="4" fill="#ffffff" opacity="0.6" />
      <!-- Área derecha -->
      <path d="M 380 70 L 320 70 L 320 180 L 380 180" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity="0.4" />
      <!-- Jugadores atacantes (X en azul neón) -->
      <g stroke="#3b82f6" stroke-width="4" stroke-linecap="round" opacity="0.9">
        <!-- Delantero centro -->
        <line x1="290" y1="115" x2="305" y2="130" />
        <line x1="305" y1="115" x2="290" y2="130" />
        <!-- Vos (extremo derecho) con glow especial -->
        <g filter="drop-shadow(0 0 5px #10b981)">
          <line x1="260" y1="50" x2="275" y2="65" stroke="#10b981" stroke-width="5" />
          <line x1="275" y1="50" x2="260" y2="65" stroke="#10b981" stroke-width="5" />
        </g>
      </g>
      <!-- Defensores rivales (O en rojo/rosa) -->
      <g stroke="#f43f5e" stroke-width="4" fill="none" opacity="0.8">
        <circle cx="310" cy="100" r="8" />
        <circle cx="325" cy="140" r="8" />
        <circle cx="290" cy="65" r="8" />
      </g>
      <!-- Pelota táctica -->
      <circle cx="230" cy="80" r="6" fill="#fbbf24" filter="drop-shadow(0 0 5px #fbbf24)" />
      <!-- Flechas tácticas (toma de decisión) -->
      <path d="M 235 85 Q 260 115 285 120" fill="none" stroke="#fbbf24" stroke-dasharray="5 3" stroke-width="3" marker-end="url(#arrow)" />
      <path d="M 268 70 Q 300 80 340 100" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#arrow)" />
      <!-- Definición de marcador de flecha -->
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
        </marker>
      </defs>
      <!-- Texto -->
      <text x="35" y="45" font-family="'Outfit', sans-serif" font-size="14" fill="#fbbf24" font-weight="bold" letter-spacing="1">PIZARRA TÁCTICA</text>
    </svg>
  `,

  // Ilustración para conflicto / confrontación caliente con rival
  'confrontation': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="warmGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#450a0a" />
          <stop offset="100%" stop-color="#0f0505" />
        </linearGradient>
      </defs>
      <!-- Fondo tenso cálido oscuro -->
      <rect width="400" height="250" fill="url(#warmGrad)" />
      <!-- Rayos/líneas de choque en el fondo -->
      <path d="M 120 0 L 280 250 M 280 0 L 120 250" stroke="#ef4444" stroke-width="1.5" stroke-opacity="0.3" />
      <circle cx="200" cy="125" r="90" fill="none" stroke="#ef4444" stroke-width="2" stroke-opacity="0.1" />
      <!-- Silueta Jugador 1 (Vos) -->
      <path d="M 100 250 C 100 170 140 140 160 120 L 170 150 L 130 250 Z" fill="#1e293b" stroke="#3b82f6" stroke-width="2" />
      <!-- Silueta Jugador 2 (Rival encarando) -->
      <path d="M 300 250 C 300 170 260 140 240 120 L 230 150 L 270 250 Z" fill="#1e293b" stroke="#ef4444" stroke-width="2" />
      <!-- Relámpago o destello central -->
      <path d="M 200 60 L 185 130 L 210 120 L 195 190" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" filter="drop-shadow(0 0 8px #fbbf24)" />
      <!-- Textos tensos -->
      <text x="200" y="45" font-family="'Outfit', sans-serif" font-weight="900" font-size="22" fill="#ef4444" text-anchor="middle" letter-spacing="3" filter="drop-shadow(0 0 5px #ef4444)">TENSIÓN AL LÍMITE</text>
    </svg>
  `,

  // Ilustración para tiro al arco y posible gol
  'goal-shot': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="netGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#111827" />
          <stop offset="100%" stop-color="#022c22" />
        </radialGradient>
      </defs>
      <!-- Fondo arco verde-negro -->
      <rect width="400" height="250" fill="url(#netGlow)" />
      <!-- Red del arco (Líneas cruzadas) -->
      <path d="M 0 50 L 400 250 M 0 100 L 300 250 M 0 0 L 400 200 M 100 0 L 400 150 M 200 0 L 400 100 M 300 0 L 400 50" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.1" />
      <path d="M 400 50 L 0 250 M 400 100 L 100 250 M 400 0 L 0 200 M 300 0 L 0 150 M 200 0 L 0 100 M 100 0 L 0 50" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.1" />
      <!-- Postes y Travesaño del arco (Esquina superior izquierda o derecha) -->
      <path d="M 320 250 L 320 40 L 0 40" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="square" filter="drop-shadow(0 0 5px rgba(255,255,255,0.3))" />
      <!-- El balón entrando al ángulo con glow dinámico de fuego/estrellas -->
      <g filter="drop-shadow(0 0 10px #fbbf24)">
        <!-- Ráfagas de velocidad -->
        <path d="M 120 180 Q 200 130 270 85" fill="none" stroke="#fbbf24" stroke-width="6" stroke-linecap="round" />
        <path d="M 150 190 Q 220 145 280 95" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
        <!-- Balón clásico de pentágonos -->
        <circle cx="280" cy="80" r="22" fill="#ffffff" stroke="#111827" stroke-width="2" />
        <path d="M 280 58 Q 280 80 295 90 M 280 58 Q 280 80 265 90 M 280 102 Q 280 80 295 70 M 280 102 Q 280 80 265 70" stroke="#111827" stroke-width="1.5" fill="none" />
        <polygon points="280,72 288,78 285,88 275,88 272,78" fill="#111827" />
      </g>
      <!-- Texto -->
      <text x="50" y="210" font-family="'Outfit', sans-serif" font-weight="900" font-size="32" fill="#10b981" letter-spacing="1" filter="drop-shadow(0 0 8px #10b981)">¿AL ÁNGULO?</text>
    </svg>
  `,

  // Ilustración de festejo del golazo
  'goal-celebration': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="fieldLight" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#047857" />
          <stop offset="100%" stop-color="#061f14" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill="url(#fieldLight)" />
      <!-- Césped e hinchada desenfocada en el fondo -->
      <ellipse cx="200" cy="270" rx="300" ry="100" fill="#10b981" opacity="0.3" />
      <!-- Confeti cayendo -->
      <g opacity="0.7">
        <rect x="50" y="40" width="8" height="8" fill="#fbbf24" transform="rotate(45 50 40)" />
        <rect x="320" y="60" width="6" height="12" fill="#ef4444" transform="rotate(15 320 60)" />
        <circle cx="100" cy="80" r="4" fill="#3b82f6" />
        <circle cx="280" cy="110" r="5" fill="#10b981" />
        <rect x="150" y="30" width="10" height="5" fill="#ffffff" transform="rotate(60 150 30)" />
        <rect x="220" y="50" width="8" height="8" fill="#fbbf24" transform="rotate(30 220 50)" />
      </g>
      <!-- Silueta del jugador deslizándose de rodillas o gritando gol -->
      <g transform="translate(140, 60)" filter="drop-shadow(0 0 8px #10b981)">
        <!-- Cuerpo y camiseta -->
        <path d="M 60 120 C 50 100 45 70 60 50 C 75 30 85 40 90 50 C 95 75 90 100 80 120 Z" fill="#ffffff" />
        <!-- Brazos abiertos en gloria -->
        <path d="M 60 60 C 30 50 15 35 10 20 C 5 15 15 5 25 15 C 35 30 50 45 60 55" fill="#ffffff" stroke="#065f46" stroke-width="2" />
        <path d="M 85 60 C 110 50 125 35 130 20 C 135 15 125 5 115 15 C 105 30 90 45 85 55" fill="#ffffff" stroke="#065f46" stroke-width="2" />
        <!-- Pantalón y rodillas en el piso -->
        <path d="M 60 120 L 40 145 L 70 150 L 80 120" fill="#3b82f6" />
        <path d="M 80 120 L 100 145 L 70 150 L 60 120" fill="#3b82f6" />
        <!-- Cabeza con pelo en movimiento -->
        <circle cx="75" cy="30" r="14" fill="#fbbf24" />
        <path d="M 65 24 Q 75 12 85 24 Q 90 35 75 35 Q 60 35 65 24 Z" fill="#111827" />
      </g>
      <!-- Texto -->
      <text x="200" y="225" font-family="'Outfit', sans-serif" font-weight="900" font-size="36" fill="#fbbf24" text-anchor="middle" letter-spacing="4" filter="drop-shadow(0 0 8px #fbbf24)">¡GOOOLAZO!</text>
    </svg>
  `,

  // Ilustración de final regular (empate / debut regular)
  'draw-ending': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Fondo grisáceo / melancólico de vestuario apagado -->
      <rect width="400" height="250" fill="#1e293b" />
      <rect width="400" height="250" fill="#0f172a" opacity="0.5" />
      <!-- Silueta del silbato del árbitro (Fin del partido) -->
      <g transform="translate(150, 45)" stroke="#64748b" stroke-width="3" fill="none" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.4))">
        <!-- Cuerpo del silbato -->
        <path d="M 30 40 C 30 15 70 15 70 40 C 70 65 30 65 30 40 Z" fill="#94a3b8" />
        <rect x="70" y="30" width="30" height="20" fill="#94a3b8" />
        <circle cx="50" cy="40" r="10" fill="#64748b" />
        <!-- Cordón -->
        <path d="M 30 40 C 10 40 0 60 10 80 C 20 90 40 85 45 70" stroke="#475569" stroke-width="4" />
      </g>
      <!-- Marcador empatado virtual -->
      <rect x="130" y="150" width="140" height="45" fill="#020617" rx="6" stroke="#475569" stroke-width="2" />
      <text x="200" y="180" font-family="'Outfit', sans-serif" font-weight="bold" font-size="24" fill="#94a3b8" text-anchor="middle" letter-spacing="2">1 - 1</text>
      <!-- Texto -->
      <text x="200" y="225" font-family="'Inter', sans-serif" font-weight="bold" font-size="13" fill="#cbd5e1" text-anchor="middle" letter-spacing="1">PITAZO FINAL. SABOR A POCO</text>
    </svg>
  `,

  // Ilustración de final de victoria total (Héroe indiscutido, Copa)
  'victory-hero': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#0b130e" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill="url(#goldGlow)" />
      <!-- Rayos del sol naciente de fondo -->
      <path d="M 200 120 L 0 0 M 200 120 L 400 0 M 200 120 L 400 250 M 200 120 L 0 250 M 200 120 L 200 0 M 200 120 L 200 250 M 200 120 L 0 120 M 200 120 L 400 120" stroke="#fbbf24" stroke-opacity="0.15" stroke-width="4" />
      <!-- El Trofeo Dorado / Copa -->
      <g transform="translate(140, 30)" filter="drop-shadow(0 0 15px #fbbf24)">
        <!-- Base de mármol -->
        <rect x="35" y="110" width="50" height="25" fill="#1f2937" rx="3" />
        <rect x="42" y="100" width="36" height="10" fill="#374151" />
        <!-- Copa y asas -->
        <path d="M 30 20 L 90 20 L 80 80 Q 60 100 40 80 Z" fill="#fbbf24" />
        <path d="M 30 20 Q 10 35 25 55 Q 35 60 33 50" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" />
        <path d="M 90 20 Q 110 35 95 55 Q 85 60 87 50" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" />
        <!-- Corona o corona de laurel dorada -->
        <circle cx="60" cy="50" r="15" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 3" />
      </g>
      <!-- Estrellas doradas destellando -->
      <g fill="#ffffff">
        <path d="M 80 50 L 83 55 L 89 55 L 84 59 L 86 65 L 80 61 L 74 65 L 76 59 L 71 55 L 77 55 Z" />
        <path d="M 310 70 L 313 75 L 319 75 L 314 79 L 316 85 L 310 81 L 304 85 L 306 79 L 301 75 L 307 75 Z" transform="scale(0.8) translate(60, 10)" />
        <path d="M 200 20 L 202 24 L 207 24 L 203 27 L 205 32 L 200 29 L 195 32 L 197 27 L 193 24 L 198 24 Z" />
      </g>
      <!-- Textos finales -->
      <text x="200" y="195" font-family="'Outfit', sans-serif" font-weight="900" font-size="26" fill="#ffffff" text-anchor="middle" letter-spacing="3" filter="drop-shadow(0 0 5px rgba(255,255,255,0.5))">¡HÉROE DE LA JORNADA!</text>
      <text x="200" y="220" font-family="'Inter', sans-serif" font-weight="bold" font-size="11" fill="#fbbf24" text-anchor="middle" letter-spacing="4">CONSAGRACIÓN ABSOLUTA</text>
    </svg>
  `,

  // Ilustración de final de victoria táctica (Compañerismo, Equipo)
  'victory-team': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="teamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#064e3b" />
          <stop offset="100%" stop-color="#022c22" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#teamGrad)" />
      <!-- Redondas / balones de fondo -->
      <circle cx="200" cy="125" r="100" fill="none" stroke="#10b981" stroke-width="1.5" stroke-opacity="0.1" />
      <!-- Tres siluetas de jugadores abrazados, formando un bloque fuerte -->
      <g transform="translate(100, 60)" fill="#ffffff" filter="drop-shadow(0 0 10px #10b981)">
        <!-- Jugador Izquierda -->
        <path d="M 40 130 C 40 90 55 70 70 65 L 75 90 L 50 130 Z" fill="#3b82f6" />
        <circle cx="55" cy="50" r="10" fill="#fbbf24" />
        <!-- Jugador Derecha -->
        <path d="M 160 130 C 160 90 145 70 130 65 L 125 90 L 150 130 Z" fill="#3b82f6" />
        <circle cx="145" cy="50" r="10" fill="#fbbf24" />
        <!-- Jugador Centro (Abrazando a ambos) -->
        <path d="M 75 130 C 75 80 125 80 125 130 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="2" />
        <circle cx="100" cy="45" r="12" fill="#fbbf24" />
        <!-- Brazos interconectados (Silueta simplificada blanca) -->
        <path d="M 55 65 Q 100 55 145 65" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" />
      </g>
      <!-- Texto -->
      <text x="200" y="210" font-family="'Outfit', sans-serif" font-weight="900" font-size="24" fill="#ffffff" text-anchor="middle" letter-spacing="2">ESPÍRITU DE EQUIPO</text>
      <text x="200" y="230" font-family="'Inter', sans-serif" font-weight="bold" font-size="11" fill="#10b981" text-anchor="middle" letter-spacing="3">EL VESTUARIO TE RESPETA</text>
    </svg>
  `,

  // Ilustración de victoria egoísta (Viral en redes sociales, Baile en celular)
  'victory-selfish': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="instaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4f46e5" />
          <stop offset="50%" stop-color="#ec4899" />
          <stop offset="100%" stop-color="#eab308" />
        </linearGradient>
      </defs>
      <!-- Fondo gradiente llamativo de redes sociales -->
      <rect width="400" height="250" fill="url(#instaGrad)" />
      <rect width="400" height="250" fill="#000000" opacity="0.3" />
      <!-- Marco de un teléfono celular flotando -->
      <g transform="translate(140, 20)" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.5))">
        <!-- Cuerpo del teléfono -->
        <rect x="0" y="0" width="120" height="210" rx="15" fill="#18181b" stroke="#ffffff" stroke-width="3" />
        <!-- Pantalla interna -->
        <rect x="6" y="10" width="108" height="190" rx="10" fill="#09090b" />
        <!-- Cámara superior -->
        <circle cx="60" cy="5" r="3" fill="#3f3f46" />
        <!-- Contenido de red social (Corazones y avatar) -->
        <circle cx="25" cy="30" r="10" fill="#cbd5e1" />
        <rect x="40" y="23" width="50" height="6" rx="2" fill="#e4e4e7" />
        <rect x="40" y="32" width="30" height="4" rx="2" fill="#71717a" />
        <!-- Icono de corazón (Like) -->
        <path d="M 60 115 C 50 95 30 95 30 110 C 30 125 60 145 60 145 C 60 145 90 125 90 110 C 90 95 70 95 60 115 Z" fill="#ec4899" filter="drop-shadow(0 0 5px #ec4899)" />
        <!-- Barra de me gustas ficticios -->
        <text x="60" y="165" font-family="'Inter', sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">+1M LIKES</text>
        <text x="60" y="180" font-family="'Inter', sans-serif" font-size="8" fill="#10b981" text-anchor="middle">#TrendingTopic</text>
      </g>
      <!-- Burbujas flotantes de likes a los lados -->
      <g fill="#ffffff" opacity="0.8">
        <circle cx="60" cy="80" r="20" fill="#18181b" stroke="#ffffff" stroke-width="1.5" />
        <path d="M 60 76 C 56 68 49 68 49 74 C 49 80 60 88 60 88 C 60 88 71 80 71 74 C 71 68 64 68 60 76 Z" fill="#ec4899" />
        <circle cx="330" cy="140" r="25" fill="#18181b" stroke="#ffffff" stroke-width="1.5" />
        <!-- Icono de fuego -->
        <path d="M 330 125 Q 340 140 330 155 Q 320 140 330 125 Z" fill="#f97316" />
      </g>
      <!-- Texto -->
      <text x="200" y="242" font-family="'Outfit', sans-serif" font-weight="900" font-size="12" fill="#ffffff" text-anchor="middle" letter-spacing="3">VIRAL EN REDES - ¿Y EL VESTUARIO?</text>
    </svg>
  `,

  // Ilustración de expulsión directa por tarjeta roja (Furia, Tarjeta Roja)
  'red-card': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="redGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#7f1d1d" />
          <stop offset="100%" stop-color="#020617" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#redGrad)" />
      <!-- Rayas amarillas de peligro inclinadas en los bordes -->
      <line x1="-50" y1="250" x2="250" y2="-50" stroke="#fbbf24" stroke-width="25" stroke-opacity="0.1" />
      <line x1="150" y1="300" x2="450" y2="0" stroke="#fbbf24" stroke-width="25" stroke-opacity="0.1" />
      <!-- Mano silueta negra alzando la tarjeta roja -->
      <g filter="drop-shadow(0 0 12px #ef4444)">
        <!-- Brazo del árbitro -->
        <path d="M 180 250 L 195 140 L 220 140 L 230 250 Z" fill="#111827" />
        <!-- Puño -->
        <circle cx="205" cy="130" r="14" fill="#111827" />
        <!-- Tarjeta Roja gigante con bordes tiza -->
        <rect x="180" y="30" width="55" height="90" rx="6" fill="#ef4444" stroke="#ffffff" stroke-width="2" />
      </g>
      <!-- Destellos de furia / silbato -->
      <path d="M 160 70 L 140 60 M 165 90 L 145 95 M 255 70 L 275 60 M 250 90 L 270 95" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" />
      <!-- Texto -->
      <text x="200" y="195" font-family="'Outfit', sans-serif" font-weight="900" font-size="28" fill="#ef4444" text-anchor="middle" letter-spacing="3" filter="drop-shadow(0 0 5px #ef4444)">¡ROJA DIRECTA!</text>
      <text x="200" y="220" font-family="'Inter', sans-serif" font-weight="bold" font-size="11" fill="#fbbf24" text-anchor="middle" letter-spacing="4">AL VESTUARIO ANTES DE TIEMPO</text>
    </svg>
  `,

  // Ilustración de Game Over genérico (cuando una estadística llega a 0 o 100 y termina mal)
  'gameover-bars': () => `
    <svg viewBox="0 0 400 250" class="game-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="250" fill="#111827" />
      <!-- Líneas de pulso cardiaco que se vuelven planas -->
      <path d="M 0 125 L 120 125 L 130 90 L 145 160 L 160 110 L 175 140 L 185 125 L 400 125" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" filter="drop-shadow(0 0 5px #ef4444)" />
      <!-- Calavera o silbato roto -->
      <g transform="translate(180, 40)" opacity="0.8">
        <circle cx="20" cy="20" r="18" fill="none" stroke="#ef4444" stroke-width="3" />
        <line x1="8" y1="8" x2="32" y2="32" stroke="#ef4444" stroke-width="3" />
      </g>
      <!-- Cartelera -->
      <text x="200" y="190" font-family="'Outfit', sans-serif" font-weight="900" font-size="32" fill="#ef4444" text-anchor="middle" letter-spacing="4" filter="drop-shadow(0 0 8px #ef4444)">FIN DE LA PARTIDA</text>
      <text x="200" y="215" font-family="'Inter', sans-serif" font-size="11" fill="#6b7280" text-anchor="middle" font-weight="bold" letter-spacing="2">TUS ESTADÍSTICAS LLEGARON AL LÍMITE</text>
    </svg>
  `
};
