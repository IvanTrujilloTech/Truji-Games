/**
 * Catálogo de minijuegos e información de escenas para el motor.
 * Adaptado al castellano de España con jerga futbolera ibérica.
 * Base de datos de clubes ampliada a las primeras y segundas divisiones, con logos verificados de FotMob CDN.
 */
export const gamesCatalog = [
  // Juegos Completos
  {
    id: 'carrera',
    title: 'Modo Carrera: Hazte Leyenda',
    description: 'Crea tu futbolista, entrena duro, toma decisiones en el vestuario y negocia traspasos con grandes clubes europeos hasta llegar a la cima.',
    difficulty: 'Clásico de domingo',
    difficultyClass: 'difficulty-medium',
    duration: 'Carrera completa',
    image: 'tactical-play',
    playable: true,
    isDemo: false
  },
  // Demos
  {
    id: 'debut',
    title: 'Conviértete en Leyenda: El Debut',
    description: 'Minuto 75. Entras al campo con el partido empatado. El míster te señala y la grada arde. ¡Una demo interactiva de tu primer partido profesional!',
    difficulty: 'Pachanga de barrio',
    difficultyClass: 'difficulty-easy',
    duration: 'Primera parte',
    image: 'stadium-entrance',
    playable: true,
    isDemo: true
  },
  {
    id: 'penales',
    title: 'Tensión en los Penaltis: La Copa',
    description: '120 minutos de juego y el marcador sigue 1-1. Definición desde los once metros en la gran final de copa. Controla tus pulsaciones y dale el título a tu club.',
    difficulty: 'Final de Champions',
    difficultyClass: 'difficulty-hard',
    duration: 'Primera parte',
    image: 'goal-shot',
    playable: true,
    isDemo: true
  }
];

// Base de datos de clubes clasificados por Tiers según Media (OVR) con logos transparentes nítidos de FotMob
export const careerClubs = {
  tier4: [ // Media 50-65 (Segundas Divisiones o ligas menores de España, Inglaterra, Alemania e Italia)
    // España
    { name: 'Málaga CF', badgeColor: '#00a0e3', requirement: [50, 65], logo: 'Spain - LaLiga/Málaga CF.png' },
    { name: 'RC Deportivo', badgeColor: '#0055a5', requirement: [50, 65], logo: 'Spain - LaLiga/Deportivo A Coruña.png' },
    { name: 'Levante UD', badgeColor: '#003a94', requirement: [50, 65], logo: 'Spain - LaLiga/Levante UD.png' },
    { name: 'Elche CF', badgeColor: '#009543', requirement: [50, 65], logo: 'Spain - LaLiga/Elche CF.png' },
    { name: 'Racing de Santander', badgeColor: '#009543', requirement: [50, 65], logo: 'Spain - LaLiga/Racing Santander.png' },
    
    // Inglaterra
    { name: 'Leeds United', badgeColor: '#ffcc00', requirement: [50, 65], logo: 'England - Premier League/Leeds United.png' },
    { name: 'Sunderland AFC', badgeColor: '#ff0000', requirement: [50, 65], logo: 'England - Premier League/Sunderland AFC.png' },
    { name: 'Coventry City', badgeColor: '#87ceeb', requirement: [50, 65], logo: 'England - Premier League/Coventry City.png' },
    { name: 'Hull City', badgeColor: '#ff9900', requirement: [50, 65], logo: 'England - Premier League/Hull City.png' },
    
    // Alemania
    { name: 'Schalke 04', badgeColor: '#004c99', requirement: [50, 65], logo: 'Germany - Bundesliga/FC Schalke 04.png' },
    { name: 'Hamburgo SV', badgeColor: '#00529f', requirement: [50, 65], logo: 'Germany - Bundesliga/Hamburger SV.png' },
    
    // Italia
    { name: 'Cagliari Calcio', badgeColor: '#002f6c', requirement: [50, 65], logo: 'Italy - Serie A/Cagliari Calcio.png' },
    { name: 'Como 1907', badgeColor: '#003366', requirement: [50, 65], logo: 'Italy - Serie A/Como 1907.png' },
    { name: 'Venezia FC', badgeColor: '#000000', requirement: [50, 65], logo: 'Italy - Serie A/Venezia FC.png' }
  ],
  tier3: [ // Media 66-74 (Mediatabla de Primeras Divisiones de Europa)
    // España
    { name: 'Getafe CF', badgeColor: '#003a94', requirement: [66, 74], logo: 'Spain - LaLiga/Getafe CF.png' },
    { name: 'Rayo Vallecano', badgeColor: '#e30613', requirement: [66, 74], logo: 'Spain - LaLiga/Rayo Vallecano.png' },
    { name: 'CA Osasuna', badgeColor: '#ab1c24', requirement: [66, 74], logo: 'Spain - LaLiga/CA Osasuna.png' },
    { name: 'RC Celta de Vigo', badgeColor: '#00a0e3', requirement: [66, 74], logo: 'Spain - LaLiga/Celta de Vigo.png' },
    { name: 'Deportivo Alavés', badgeColor: '#004c99', requirement: [66, 74], logo: 'Spain - LaLiga/Deportivo Alavés.png' },
    { name: 'RCD Espanyol', badgeColor: '#0095ff', requirement: [66, 74], logo: 'Spain - LaLiga/RCD Espanyol Barcelona.png' },
    
    // Inglaterra
    { name: 'Crystal Palace', badgeColor: '#003a94', requirement: [66, 74], logo: 'England - Premier League/Crystal Palace.png' },
    { name: 'Everton FC', badgeColor: '#004c99', requirement: [66, 74], logo: 'England - Premier League/Everton FC.png' },
    { name: 'Brentford FC', badgeColor: '#e30613', requirement: [66, 74], logo: 'England - Premier League/Brentford FC.png' },
    { name: 'Nottingham Forest', badgeColor: '#e30613', requirement: [66, 74], logo: 'England - Premier League/Nottingham Forest.png' },
    
    // Alemania
    { name: 'Werder Bremen', badgeColor: '#009543', requirement: [66, 74], logo: 'Germany - Bundesliga/SV Werder Bremen.png' },
    { name: 'FC Augsburg', badgeColor: '#005f33', requirement: [66, 74], logo: 'Germany - Bundesliga/FC Augsburg.png' }
  ],
  tier2: [ // Media 75-82 (Puestos Europeos / Zona Alta de Primeras Divisiones)
    // España
    { name: 'Real Betis', badgeColor: '#009543', requirement: [75, 82], logo: 'Spain - LaLiga/Real Betis Balompié.png' },
    { name: 'Real Sociedad', badgeColor: '#00529f', requirement: [75, 82], logo: 'Spain - LaLiga/Real Sociedad.png' },
    { name: 'Villarreal CF', badgeColor: '#ffcc00', requirement: [75, 82], logo: 'Spain - LaLiga/Villarreal CF.png' },
    { name: 'Sevilla FC', badgeColor: '#d81e05', requirement: [75, 82], logo: 'Spain - LaLiga/Sevilla FC.png' },
    { name: 'Valencia CF', badgeColor: '#ff6600', requirement: [75, 82], logo: 'Spain - LaLiga/Valencia CF.png' },
    { name: 'Athletic Club', badgeColor: '#e30613', requirement: [75, 82], logo: 'Spain - LaLiga/Athletic Bilbao.png' },
    
    // Inglaterra
    { name: 'Aston Villa', badgeColor: '#941c44', requirement: [75, 82], logo: 'England - Premier League/Aston Villa.png' },
    { name: 'Newcastle United', badgeColor: '#1a1a1a', requirement: [75, 82], logo: 'England - Premier League/Newcastle United.png' },
    { name: 'Tottenham Hotspur', badgeColor: '#132257', requirement: [75, 82], logo: 'England - Premier League/Tottenham Hotspur.png' },
    { name: 'Brighton & Hove Albion', badgeColor: '#0057b8', requirement: [75, 82], logo: 'England - Premier League/Brighton & Hove Albion.png' },
    
    // Alemania
    { name: 'Eintracht Frankfurt', badgeColor: '#e30613', requirement: [75, 82], logo: 'Germany - Bundesliga/Eintracht Frankfurt.png' },
    { name: 'SC Freiburg', badgeColor: '#e30613', requirement: [75, 82], logo: 'Germany - Bundesliga/SC Freiburg.png' },
    
    // Italia
    { name: 'AS Roma', badgeColor: '#ab1c24', requirement: [75, 82], logo: 'Italy - Serie A/AS Roma.png' },
    { name: 'Lazio Roma', badgeColor: '#6caddf', requirement: [75, 82], logo: 'Italy - Serie A/SS Lazio.png' },
    { name: 'Atalanta Bérgamo', badgeColor: '#00529f', requirement: [75, 82], logo: 'Italy - Serie A/Atalanta BC.png' }
  ],
  tier1: [ // Media 83+ (Gigantes de Europa / Candidatos a Champions)
    // España
    { name: 'Real Madrid CF', badgeColor: '#533c94', requirement: [83, 99], logo: 'Spain - LaLiga/Real Madrid.png' },
    { name: 'FC Barcelona', badgeColor: '#a50044', requirement: [83, 99], logo: 'Spain - LaLiga/FC Barcelona.png' },
    { name: 'Atlético de Madrid', badgeColor: '#e30613', requirement: [83, 99], logo: 'Spain - LaLiga/Atlético de Madrid.png' },
    
    // Inglaterra
    { name: 'Manchester City', badgeColor: '#6cabdd', requirement: [83, 99], logo: 'England - Premier League/Manchester City.png' },
    { name: 'Arsenal FC', badgeColor: '#e30613', requirement: [83, 99], logo: 'England - Premier League/Arsenal FC.png' },
    { name: 'Liverpool FC', badgeColor: '#c8102e', requirement: [83, 99], logo: 'England - Premier League/Liverpool FC.png' },
    { name: 'Manchester United', badgeColor: '#da291c', requirement: [83, 99], logo: 'England - Premier League/Manchester United.png' },
    
    // Alemania
    { name: 'Bayern de Múnich', badgeColor: '#dc052d', requirement: [83, 99], logo: 'Germany - Bundesliga/Bayern Munich.png' },
    { name: 'Borussia Dortmund', badgeColor: '#fde100', requirement: [83, 99], logo: 'Germany - Bundesliga/Borussia Dortmund.png' },
    { name: 'Bayer Leverkusen', badgeColor: '#e30613', requirement: [83, 99], logo: 'Germany - Bundesliga/Bayer 04 Leverkusen.png' },
    
    // Italia
    { name: 'Inter de Milán', badgeColor: '#001489', requirement: [83, 99], logo: 'Italy - Serie A/Inter Milan.png' },
    { name: 'AC Milan', badgeColor: '#e30613', requirement: [83, 99], logo: 'Italy - Serie A/AC Milan.png' },
    { name: 'Juventus FC', badgeColor: '#1a1a1a', requirement: [83, 99], logo: 'Italy - Serie A/Juventus FC.png' },
    
    // Francia
    { name: 'Paris Saint-Germain', badgeColor: '#002c5c', requirement: [83, 99], logo: 'France - Ligue 1/Paris Saint-Germain.png' }
  ]
};

// Catálogo de Dilemas/Eventos del Modo Carrera
export const careerEvents = [
  {
    id: 'entrenamiento_pretemporada',
    text: "Pretemporada exigente en el barro. El preparador físico te propone un plan de entrenamiento doble muy duro para ganar potencia de cara al inicio de liga, pero corres el riesgo de sobrecarga.",
    image: 'tactical-play',
    options: [
      {
        text: "¡A muerte! Machacarse a doble sesión y quedarse tirando faltas tras el entreno.",
        effects: { media: 3, valorMercado: 75000 },
        feedback: "¡Te duele todo pero tu técnica y potencia suben! Tu valor aumenta."
      },
      {
        text: "Cumplir el plan normal and marcharte a descansar con tus compañeros de vestuario.",
        effects: { media: 1, valorMercado: 20000 },
        feedback: "Mantienes el físico a tono y estrechas lazos en el vestuario."
      }
    ]
  },
  {
    id: 'declaraciones_prensa',
    text: "La prensa deportiva te rodea tras el entrenamiento. Un periodista de un programa nocturno te pregunta agresivamente por los rumores que te vinculan con un club extranjero.",
    image: 'confrontation',
    options: [
      {
        text: "Declarar tu amor al club actual: 'Estoy muy feliz aquí y solo pienso en el próximo partido'.",
        effects: { media: 1, valorMercado: 40000 },
        feedback: "La afición te adora por tu lealtad y el míster confía más en ti."
      },
      {
        text: "Dejar la puerta abierta: 'El fútbol da muchas vueltas y el mercado está para escuchar ofertas'.",
        effects: { media: -1, valorMercado: 120000 },
        feedback: "Despiertas el enfado del vestuario, pero tu cotización en el mercado se dispara."
      }
    ]
  },
  {
    id: 'patrocinador_botas',
    text: "Tu representante te trae dos ofertas de patrocinios deportivos de botas para la temporada. Tienes que elegir qué marca lucir en tus pies.",
    image: 'stadium-entrance',
    options: [
      {
        text: "Firmar con la multinacional Nike/Adidas: máximo márketing y diseño llamativo.",
        effects: { media: 0, valorMercado: 150000 },
        feedback: "Tus redes sociales explotan de postureo y tu valor comercial sube."
      },
      {
        text: "Firmar con una marca clásica de cuero: excelente ergonomía y enfocada en el rendimiento.",
        effects: { media: 2, valorMercado: 50000 },
        feedback: "Tus pies te lo agradecen. Ganas precisión de golpeo sobre el césped."
      }
    ]
  },
  {
    id: 'posicion_cambio',
    text: "Varios defensas se lesionan antes del derbi. El míster te pide en su despacho que juegues de lateral/central defensivo, una posición en la que no te sientes cómodo.",
    image: 'tactical-play',
    options: [
      {
        text: "Míster, donde usted me diga. Me sacrifico por el equipo y ayudo al grupo.",
        effects: { media: 2, valorMercado: 30000 },
        feedback: "Demuestras un gran compromiso táctico. Te ganas el respeto del club."
      },
      {
        text: "Explicar que prefieres mantenerte en tu puesto natural donde aportas más peligro.",
        effects: { media: 1, valorMercado: 60000 },
        feedback: "Mantienes tu progresión en ataque, pero el míster te mira con recelo."
      }
    ]
  },
  {
    id: 'salida_nocturna',
    text: "Quedan tres días para el derbi decisivo. Unos amigos del barrio te invitan a salir de copas para celebrar un cumpleaños importante. ¿Qué decides hacer?",
    image: 'confrontation',
    options: [
      {
        text: "Quedarse en el piso descansando, cenar sano y repasar tácticas en vídeo.",
        effects: { media: 3, valorMercado: 40000 },
        feedback: "Llegas fresco al partido. Metes un gol y tu valor progresa con fuerza."
      },
      {
        text: "Salir un par de horas con los amigos. 'Un día es un día, no se va a enterar nadie'.",
        effects: { media: -3, valorMercado: 60000 },
        feedback: "Te fotografía un aficionado y te cae una multa económica. Pierdes ritmo de juego."
      }
    ]
  },
  {
    id: 'renovacion_contrato',
    text: "Tu contrato está a punto de expirar. El director deportivo te propone una renovación a la baja para poder fichar a un delantero centro estrella que os haga ganar títulos.",
    image: 'stadium-entrance',
    options: [
      {
        text: "Aceptar la rebaja: priorizas el proyecto deportivo y la posibilidad de campeonar.",
        effects: { media: 2, valorMercado: -30000 },
        feedback: "Llega el goleador estrella y tu juego progresa al estar mejor acompañado."
      },
      {
        text: "Exigir tu valor real de mercado: 'Los goles se pagan caros y yo valgo lo mío'.",
        effects: { media: -1, valorMercado: 180000 },
        feedback: "Tu representante te saca un contrato millonario. Tu pasta sube pero el equipo se debilita."
      }
    ]
  },
  {
    id: 'discusion_veterano',
    text: "Durante un partido de entrenamiento, el capitán del equipo te recrimina a gritos un mal pase. El vestuario entero observa la escena en silencio esperando tu respuesta.",
    image: 'confrontation',
    options: [
      {
        text: "Tragar saliva, pedir disculpas por el pase y seguir entrenando al máximo.",
        effects: { media: 1, valorMercado: 15000 },
        feedback: "El vestuario aplaude tu humildad y respeto hacia los capitanes."
      },
      {
        text: "No callarse: plantarle cara al capitán y decirle que él también comete fallos.",
        effects: { media: -2, valorMercado: 80000 },
        feedback: "Ambiente tenso. Eres portada de los diarios deportivos, pero el capitán te pone la cruz."
      }
    ]
  }
];

// Datos para el motor tradicional de historias lineales
export const gamesData = {
  // 1. EL DEBUT (DEMO)
  debut: {
    title: 'Conviértete en Leyenda: El Debut',
    description: 'Tu primer partido en primera división. El míster te mira, el estadio ruge y tienes la oportunidad de tu vida.',
    initialStats: {
      fama: 30,      // Rango 0-100. Jerga: "El Postureo"
      dinero: 10,    // Rango 0-100. Jerga: "La Pasta"
      fisico: 80,    // Rango 0-100. Jerga: "El Fuelle"
      paciencia: 50  // Rango 0-100. Jerga: "La Lupa del Míster"
    },
    scenes: {
      inicio: {
        text: "Minuto 75. El partido está atascado en un espeso 1-1. El entrenador se da la vuelta, te clava la mirada con los ojos inyectados en sangre y te señala: 'Es hoy, chaval. Entras por la banda derecha. Revienta esa banda y demuéstrame lo que vales'. El rugido de la grada hace que te tiemblen las piernas.",
        image: 'stadium-entrance',
        options: [
          {
            text: 'Entrar concentrado, santiguarse y correr directo a cumplir la orden táctica del míster.',
            nextScene: 'posicionamiento',
            effects: { paciencia: 15, fisico: -10 },
            feedback: '¡El míster asiente con la cabeza! Has perdido algo de fuelle por el esprint inicial.'
          },
          {
            text: 'Calentar a la grada con los brazos para encender el estadio antes de pisar el césped.',
            nextScene: 'tribuna_encendida',
            effects: { fama: 20, paciencia: -15, fisico: -5 },
            feedback: '¡La grada estalla con tu actitud! Al míster no le ha hecho ninguna gracia tu numerito.'
          }
        ]
      },
      posicionamiento: {
        text: "Te colocas en el extremo derecho. A los dos minutos, el mediocentro te pone un pase preciso y te queda botando con espacio para encarar. Ves al delantero centro pidiendo el balón a gritos en el área, rodeado de dos centrales gigantescos. ¿Qué haces?",
        image: 'tactical-play',
        options: [
          {
            text: '¡Jugada individual! Recortar hacia dentro, dejar sentado al lateral y buscar la portería.',
            nextScene: 'remate_arco',
            effects: { fama: 10, fisico: -15, paciencia: -10 },
            feedback: 'Te la has jugado solo. El desgaste físico pasa factura y el míster te grita desde la banda.'
          },
          {
            text: 'Poner un centro templado al corazón del área buscando la cabeza del delantero centro.',
            nextScene: 'centro_asistencia',
            effects: { paciencia: 15, fisico: -10, fama: 5 },
            feedback: 'Has jugado para el equipo. El míster aplaude tu compañerismo.'
          }
        ]
      },
      tribuna_encendida: {
        text: "La grada ruge y ya corean tu nombre, pero el míster te pega unos gritos bárbaros desde el área técnica: '¡Eh, chaval, que esto no es para TikTok!'. En el primer balón que tocas, el rústico lateral rival te sale al cruce con una entrada salvaje a la altura de la rodilla. Consigues esquivarla a medias. ¿Cómo reaccionas?",
        image: 'confrontation',
        options: [
          {
            text: 'Ignorar la provocación, saltar la patada y continuar la jugada tocando hacia atrás.',
            nextScene: 'posicionamiento',
            effects: { fisico: -15, paciencia: 15 },
            feedback: 'Has demostrado tener la cabeza fría. El míster respira aliviado al ver tu madurez.'
          },
          {
            text: 'Frenarte en seco, levantarte caliente y empujar al rival en el pecho delante del árbitro.',
            nextScene: 'expulsion_pelea',
            effects: { fama: 15, paciencia: -35, fisico: -20 },
            feedback: '¡Se ha montado una tangana monumental en el centro del campo!'
          }
        ]
      },
      remate_arco: {
        text: "Le haces una bicicleta preocesa al lateral rival y lo dejas clavado. Te perfilas para tu pierna hábil justo en la frontal del área. El portero da dos pasos adelante achicando el primer palo. Todo el estadio contiene el aliento. ¿Cómo defines?",
        image: 'goal-shot',
        options: [
          {
            text: 'Reventar la portería: disparo potente y raso al primer palo para sorprenderle.',
            nextScene: 'atajada_arquero',
            effects: { fisico: -10, fama: -5, paciencia: -10 },
            feedback: 'Le diste con alma y vida, pero el portero cubría bien su palo.'
          },
          {
            text: 'Ajustarla con sutileza al segundo palo, buscando la escuadra más lejana.',
            nextScene: 'golazo_victoria',
            effects: { fama: 35, dinero: 25, fisico: -10, paciencia: 25 },
            feedback: '¡Qué pedazo de definición! El estadio se viene abajo.'
          }
        ]
      },
      centro_asistencia: {
        text: "Tu centro va medido y supera milimétricamente por arriba al central. El delantero centro se eleva majestuoso y mete un testarazo violento que rompe la red... ¡GOOOL! Todos corren a abrazarlo. ¿Qué haces tú?",
        image: 'goal-celebration',
        options: [
          {
            text: 'Correr a abrazar al goleador y celebrar señalando al banquillo para agradecérselo al míster.',
            nextScene: 'victoria_colectiva',
            effects: { paciencia: 25, fama: 15, dinero: 10 },
            feedback: 'El vestuario valora tu humildad y el míster toma nota de tu perfil profesional.'
          },
          {
            text: 'Correr solo hacia el banderín de córner para hacer un baile viral de TikTok delante de la cámara.',
            nextScene: 'victoria_individual',
            effects: { fama: 35, paciencia: -20, dinero: 15 },
            feedback: 'Te has hecho viral en cinco minutos, pero en el banquillo te miran con desaprobación.'
          }
        ]
      },
      atajada_arquero: {
        text: "El portero vuela de palo a palo como un felino y desvía la pelota a córner con la punta de los dedos. Se pita el final del partido inmediatamente después del saque. 1-1 definitivo. En el vestuario, el míster te da una palmada fría: 'Buen intento, chaval, pero si la pones atrás era gol seguro'. Te queda mucho por remar.",
        image: 'draw-ending',
        isEnding: true,
        endingType: 'neutral',
        textEnding: "Debut Discreto. Sumaste tus primeros minutos y mostraste destellos, pero la falta de compañerismo te costó la victoria y el enfado del míster. ¡A entrenar duro durante la semana!"
      },
      golazo_victoria: {
        text: "¡EL BALÓN SE CLAVA EN LA ESCUADRA! Golazo espectacular para sellar el 2-1 definitivo. El estadio se viene abajo, tus compañeros te suben a hombros como si fueras el héroe de la jornada y en la rueda de prensa te llueven elogios de todos los medios. ¡Debut soñado!",
        image: 'victory-hero',
        isEnding: true,
        endingType: 'victory',
        textEnding: "¡Héroe del Debut! Marcaste el gol de la victoria en tu primer partido oficial. Tu fama se dispara, tu representante ya te busca patrocinios premium y el míster te tiene como titular indiscutible."
      },
      victoria_colectiva: {
        text: "El partido termina 2-1 con victoria a vuestro favor gracias a tu asistencia perfecta. En el vestuario la música está a tope y los veteranos te felicitan por tu sacrificio. El míster declara en rueda de prensa: 'El chaval jugó para el equipo y demostró que está listo para grandes retos'. Te ganaste el respeto del grupo.",
        image: 'victory-team',
        isEnding: true,
        endingType: 'victory',
        textEnding: "Debut Profesional de Oro. Tu juego solidario le dio la victoria al club. Demostraste una madurez impropia para tu edad y el cuerpo técnico confía plenamente en ti para la próxima jornada."
      },
      victoria_individual: {
        text: "El partido termina 2-1. Tu bailecito es tendencia número uno en redes sociales y ganas cien mil seguidores en una hora. Pero al entrar al vestuario se corta la música. El capitán te mira serio y el míster te frena los pies: 'Aquí se juega por el escudo, no por tus redes'. Tienes fama, pero estás en la cuerda floja.",
        image: 'victory-selfish',
        isEnding: true,
        endingType: 'neutral',
        textEnding: "Estrella de Redes. Explotaste tu marca personal y tu fama vuela, pero tu relación con el cuerpo técnico y los pesos pesados del vestuario ha quedado muy desgastada. ¿Vas a jugar al fútbol o a hacer vídeos?"
      },
      expulsion_pelea: {
        text: "Te encaras con el lateral rival y le das un empujón tremendo. Se desata una tangana tremenda con empujones y manotazos de ambos bandos. El árbitro llega corriendo y te saca la ROJA DIRECTA sin dudarlo. Te marchas al vestuario abucheado por la mitad de la grada y con el míster esperándote de brazos cruzados con cara de pocos amigos.",
        image: 'red-card',
        isEnding: true,
        endingType: 'gameover',
        textEnding: "¡Expulsado por Calentón! Tu irresponsabilidad dejó al equipo con diez hombres en pleno debut y agotó la paciencia del entrenador. Te espera una sanción grave del comité y verás los partidos desde la grada una buena temporada."
      }
    }
  },

  // 2. TENSIÓN EN LOS PENALTIS: LA COPA
  penales: {
    title: 'Tensión en los Penaltis: La Copa',
    description: 'La gran final de copa se decide desde los once metros. Controla tus pulsaciones, toma decisiones críticas y dale el trofeo a tu equipo.',
    initialStats: {
      fama: 40,      // El Postureo
      dinero: 20,    // La Pasta
      fisico: 60,    // El Fuelle (cansado tras la prórroga)
      paciencia: 70  // La Lupa del Míster
    },
    scenes: {
      inicio: {
        text: "120 minutos de batalla física sobre el campo y el marcador sigue atascado en un agónico 1-1. Las piernas te queman, la boca está seca y el pulso te va a mil por hora. El míster os reúne a todos en círculo sobre el césped: 'Señores, estoy orgulloso. Toca definir el título en los penaltis. ¿Quién quiere asumir la responsabilidad y tirar el primero?'",
        image: 'tactical-play',
        options: [
          {
            text: 'Míster, yo tiro el primero. Abro la tanda y marco el camino de la victoria.',
            nextScene: 'primer_penal',
            effects: { paciencia: 15, fisico: -10 },
            feedback: '¡El míster confía en tu valentía! Te colocas al frente de la fila.'
          },
          {
            text: 'Prefiero el quinto penalti. Me guardo para el momento decisivo y la gloria final.',
            nextScene: 'quinto_penal',
            effects: { fama: 15, fisico: -5 },
            feedback: 'Decides asumir la máxima presión final. El estadio te observará.'
          }
        ]
      },
      primer_penal: {
        text: "Caminas lentamente hacia la portería. Los pitos ensordecedores de la afición rival hacen temblar el estadio. El portero contrario da saltitos rápidos sobre la línea, tocando el larguero y estirando los brazos para parecer gigantesco. Te mira fijo. ¿Cómo ejecutas el tiro?",
        image: 'confrontation',
        options: [
          {
            text: 'Asegurar: disparo raso, fuerte y colocado al poste derecho del portero.',
            nextScene: 'tanda_desarrollo',
            effects: { fama: 10, fisico: -10, paciencia: 10 },
            feedback: '¡GOL! El portero adivinó la trayectoria pero tu disparo iba demasiado ajustado.'
          },
          {
            text: 'Potencia: reventar el balón fuerte por el centro y arriba.',
            nextScene: 'tanda_desarrollo_fuerte',
            effects: { fama: 5, fisico: -15, paciencia: 5 },
            feedback: '¡GOL! El guardameta se venció hacia un lado y el balón entró rozando el larguero.'
          }
        ]
      },
      tanda_desarrollo: {
        text: "Abriste la tanda con éxito. La definición avanza bajo una tensión terrible: vuestro portero ataja uno, pero tu compañero manda el suyo al palo. Llegamos al cuarto penalti del rival. Si marcan, se ponen por delante. El míster te grita desde el centro del campo que le hagas señas a tu portero para orientarle.",
        image: 'tactical-play',
        options: [
          {
            text: 'Hacerle señas exageradas de que se tire a la izquierda (donde suele chutar ese rival).',
            nextScene: 'senas_acierto',
            effects: { paciencia: 15, fama: 5 },
            feedback: 'Vuestro portero te mira desde el arco y asiente con la cabeza.'
          },
          {
            text: 'Mantener la calma, no decirle nada y confiar plenamente en su instinto bajo palos.',
            nextScene: 'senas_fallo',
            effects: { paciencia: -5 },
            feedback: 'Decides mantenerte al margen y no meterle más presión a tu compañero.'
          }
        ]
      },
      tanda_desarrollo_fuerte: {
        text: "El cañonazo por el centro entró limpio. Al regresar al centro del campo con el resto del equipo, el central rival te choca con el hombro intencionadamente y te susurra un insulto al oído para picarte. El árbitro está de espaldas. ¿Cómo reaccionas?",
        image: 'confrontation',
        options: [
          {
            text: 'Ignorarle por completo, sonreír y chocar las manos con tus compañeros.',
            nextScene: 'tanda_templanza',
            effects: { paciencia: 15, fama: 5 },
            feedback: 'Cabeza de acero. El míster aplaude tu madurez desde el área técnica.'
          },
          {
            text: 'Revolverte caliente, gritarle en la cara y meterle un empujón en el pecho.',
            nextScene: 'tanda_caliente',
            effects: { fama: 15, paciencia: -25 },
            feedback: '¡Se monta una tangana en el campo! El árbitro corre y te saca tarjeta amarilla.'
          }
        ]
      },
      tanda_templanza: {
        text: "Tus compañeros valoran tu serenidad. La tanda sigue muy reñida. Llegamos al quinto penalti del rival: si marcan, ganan el trofeo; si fallan, seguimos vivos. El portero rival (sí, su propio guardameta) coge el balón para chutar el penalti decisivo. Tu portero te mira pidiendo apoyo.",
        image: 'confrontation',
        options: [
          {
            text: 'Gritarle con todo al portero rival desde el círculo central para ponerle nervioso.',
            nextScene: 'provocacion_exito',
            effects: { fama: 10, paciencia: -10 },
            feedback: 'Le gritas ' + "'¡la vas a tirar fuera!'" + ' con todas tus fuerzas.'
          },
          {
            text: 'Mantener un silencio respetuoso y transmitirle calma con gestos a tu portero.',
            nextScene: 'provocacion_fallo',
            effects: { paciencia: 15 },
            feedback: 'Cruzas los dedos en silencio confiando en la suerte copera.'
          }
        ]
      },
      tanda_caliente: {
        text: "La tangana se disuelve pero el ambiente es un polvorín. El marcador va 4-4 en la tanda y entramos en la muerte súbita. ¡Te toca chutar de nuevo porque la lista dio la vuelta completa! La presión es insoportable y el míster tiene cara de infarto. ¿Cómo ejecutas?",
        image: 'goal-shot',
        options: [
          {
            text: 'Chutar fuerte y cruzado a media altura, al poste izquierdo.',
            nextScene: 'muerte_subita_fallo',
            effects: { fisico: -15, fama: -10 },
            feedback: 'Tomas carrerilla con rabia y golpeas con todas tus fuerzas.'
          },
          {
            text: 'Arriesgar al máximo: vaselina sutil a lo Panenka por el centro.',
            nextScene: 'muerte_subita_panenka',
            effects: { fama: 35, dinero: 20, paciencia: 15 },
            feedback: 'El estadio entero enmudece mientras el balón se eleva suavemente.'
          }
        ]
      },
      senas_acierto: {
        text: "¡VUESTRO PORTERO TE HACE CASO! Se estira de forma espectacular hacia su izquierda y desvía el balón con la punta de los dedos. ¡Parada antológica! Todo el banquillo salta de alegría. Ahora tu compañero tiene en sus botas el gol del campeonato... ¡Y lo marca con un disparo raso! ¡CAMPEONES DE COPA!",
        image: 'victory-team',
        isEnding: true,
        endingType: 'victory',
        textEnding: "¡Campeones de Copa! Tu lectura táctica desde el centro del campo salvó el penalti clave. La afición celebra en las calles, el vestuario te adora y el míster te abraza como a un hijo sobre el césped."
      },
      senas_fallo: {
        text: "El delantero rival chuta cruzado y raso al otro palo, engañando por completo a tu guardameta. Gol. En el penalti definitivo de tu equipo, tu compañero resbala y manda el balón a las nubes. El rival se abraza celebrando el título.",
        image: 'draw-ending',
        isEnding: true,
        endingType: 'gameover',
        textEnding: "¡Subcampeones! La suerte de los penaltis os dio la espalda en el momento decisivo. La plantilla está hundida y el míster lamenta las oportunidades perdidas durante la prórroga."
      },
      provocacion_exito: {
        text: "Tus gritos desconcentran al guardameta rival. Chuta de forma horrible... ¡y el balón se estrella en el poste! Vuestro portero recoge el rebote, asume el chute decisivo de tu equipo y lo marca reventando la red. ¡CAMPEONES DE COPA!",
        image: 'goal-celebration',
        isEnding: true,
        endingType: 'victory',
        textEnding: "¡Gloria Copera! Tu juego psicológico descentró al rival y vuestro portero no falló. Has demostrado que en las finales también se juega con la cabeza."
      },
      provocacion_fallo: {
        text: "El guardameta rival ni se inmuta ante tus gritos. Chuta con una tranquilidad pasmosa y la clava en la escuadra. En el siguiente turno vuestro delantero falla su tiro. Os quedáis a las puertas del trofeo.",
        image: 'draw-ending',
        isEnding: true,
        endingType: 'gameover',
        textEnding: "Derrota en la Tanda. El silencio no ayudó y el rival estuvo infalible desde los once metros. Toca asimilar la derrota, levantar la cabeza y felicitar al campeón."
      },
      muerte_subita_fallo: {
        text: "Le pegas con alma y vida, pero el balón golpea con violencia el poste derecho y sale despedido fuera del campo. Te tapes la cara con la camiseta de la impotencia. El rival no perdona su tiro y se corona campeón.",
        image: 'red-card',
        isEnding: true,
        endingType: 'gameover',
        textEnding: "¡Tragedia en la Muerte Súbita! El poste escupió tu disparo y el rival se llevó el título. Te esperan semanas difíciles de críticas, pero de los errores también se aprende."
      },
      muerte_subita_panenka: {
        text: "¡QUÉ AUTÉNTICA LOCURA! El portero rival se vence por completo a su derecha y el balón entra flotando suavemente por el centro de la portería. ¡GOLAZO HISTÓRICO! El estadio explota, tus compañeros te arrollan en una montaña humana. ¡LA COPA ES VUESTRA!",
        image: 'victory-hero',
        isEnding: true,
        endingType: 'victory',
        textEnding: "¡Leyenda Eterna de la Copa! Has definido una final con un penalti a lo Panenka en muerte súbita. Tu audacia te mete directo en la historia del club, tu cotización sube como la espuma y el míster te nombra capitán."
      },
      quinto_penal: {
        text: "Llegamos al quinto penalti de la tanda. El marcador va 4-4. Si marcas, levantáis la copa de campeones; si fallas, nos vamos a la muerte súbita. La presión sobre tus hombros pesa toneladas. Te colocas frente al balón. El portero rival te señala con descaro su poste izquierdo diciendo 'tírala ahí'. ¿Qué decides?",
        image: 'confrontation',
        options: [
          {
            text: 'Chutar fuerte al poste derecho, ignorando por completo su provocación.',
            nextScene: 'quinto_derecho',
            effects: { fama: 20, dinero: 10, paciencia: 15 },
            feedback: 'Decides asegurar tu disparo cruzado a su palo derecho.'
          },
          {
            text: 'Aceptar el duelo: chutar suave al poste izquierdo, intentando batirle por donde te retó.',
            nextScene: 'quinto_izquierdo',
            effects: { fama: 30, dinero: 15, paciencia: -10 },
            feedback: 'Decides jugártela al duelo psicológico cara a cara.'
          }
        ]
      },
      quinto_derecho: {
        text: "¡GOL! El portero se tiró a su izquierda (hacia su señal) y tu disparo entró limpio pegado al palo derecho. ¡GOOOL! ¡LA COPA ES VUESTRA!",
        image: 'goal-celebration',
        isEnding: true,
        endingType: 'victory',
        textEnding: "¡Héroe de la Final! Marcaste el quinto penalti definitivo con una sangre fría impecable. Levantáis la copa de campeones y el club te prepara una oferta de renovación millonaria."
      },
      quinto_izquierdo: {
        text: "El portero rival no se movió de su sitio. Se quedó parado y atrapó tu disparo suave sin esfuerzo. Te mira sonriendo con el balón en las manos. El rival anota el siguiente penalti y os quedáis sin copa.",
        image: 'draw-ending',
        isEnding: true,
        endingType: 'gameover',
        textEnding: "¡Fallo en el Momento Clave! Caíste en el juego psicológico del guardameta rival y tu disparo fue demasiado blando y predecible. El míster está muy enfadado con tu exceso de confianza."
      }
    }
  }
};
