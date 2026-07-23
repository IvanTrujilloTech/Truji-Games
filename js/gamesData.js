/**
 * Catálogo de minijuegos e información de escenas para el motor.
 * Adaptado al castellano de España con jerga futbolera ibérica.
 */
export const gamesCatalog = [
  {
    id: 'debut',
    title: 'Conviértete en Leyenda: El Debut',
    description: 'Minuto 75. Entras al campo con el partido empatado. El míster te mira fijo y la grada arde. ¿Te conviertes en héroe o te mandan a limpiar botas?',
    difficulty: 'Pachanga de barrio', // Fácil (España)
    difficultyClass: 'difficulty-easy',
    duration: 'Primera parte',       // Corto (España)
    image: 'stadium-entrance',
    playable: true
  },
  {
    id: 'fichaje',
    title: 'El Laberinto del Fichaje',
    description: 'Tu representante te ha conseguido una oferta millonaria de Arabia, pero los aficionados de tu club te acusan de mercenario. Negocia tu futuro sin perder el honor.',
    difficulty: 'Derbi de domingo',   // Medio (España)
    difficultyClass: 'difficulty-medium',
    duration: 'Partido completo',     // Medio-Largo (España)
    image: 'tactical-play',
    playable: false
  },
  {
    id: 'penales',
    title: 'Tensión en los Penaltis: La Copa',
    description: 'Estadio abarrotado. Definición desde los once metros en la final de la copa. Controla tus pulsaciones, decide dónde chutar y hazte eterno.',
    difficulty: 'Final de Champions',  // Difícil (España)
    difficultyClass: 'difficulty-hard',
    duration: 'Primera parte',
    image: 'goal-shot',
    playable: false
  }
];

export const gamesData = {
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
        text: "Le haces una bicicleta preciosa al lateral rival y lo dejas clavado. Te perfilas para tu pierna hábil justo en la frontal del área. El portero da dos pasos adelante achicando el primer palo. Todo el estadio contiene el aliento. ¿Cómo defines?",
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
  }
};
