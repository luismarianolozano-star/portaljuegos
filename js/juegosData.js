export const AUTOR = {
  nombre: "Luis",
  rol: "Creador, Desarrollador y Profesor de Programación ",
  descripcion: "Colección de juegos de mesa clásicos multijugador P2P por Wi-Fi, diseñados para jugar desde el celular o la PC sin necesidad de servidores.",
  anio: "2026"
};

export const JUEGOS = [
  {
    id: "truco",
    titulo: "Truco Argentino",
    icono: "⚔️",
    badge: "2, 4 o 6 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/TRUCO-MG/",
    resumen: "El clásico duelo criollo a 30 puntos por equipos (1v1, 2v2 o 3v3) con opción Con o Sin Flor.",
    reglas: [
      "Cada jugador recibe 3 cartas españolas y se juega al mejor de 3 bazas.",
      "Podés cantar Envido, Real Envido, Falta Envido y Flor (si está activada) en la primera mano.",
      "Subí la apuesta con Truco, Retruco y Vale 4, o engañá al rival con señas y mentiras.",
      "Gana el primer equipo en llegar a 30 puntos (15 malas y 15 buenas)."
    ]
  },
  {
    id: "escoba",
    titulo: "Escoba de 15",
    icono: "🧹",
    badge: "2 a 4 Jugadores • 2v2",
    ruta: "https://luismarianolozano-star.github.io/ESCOBA-15/",
    resumen: "Sumá 15 exactos combinando una carta de tu mano con las del paño y barré la mesa.",
    reglas: [
      "Las cartas del 1 al 7 valen su número; Sota (10) vale 8, Caballo (11) vale 9 y Rey (12) vale 10.",
      "Si levantás todas las cartas de la mesa en un tiro, hacés ¡Escoba! (+1 punto directo).",
      "Al terminar el mazo se suman puntos extra por: 7 de Oro (Velo), mayoría de cartas, mayoría de oros y Setenta.",
      "Podés jugar todos contra todos o en parejas (2 vs 2) a 15 o 21 puntos."
    ]
  },
  {
    id: "tutti",
    titulo: "Tutti Frutti",
    icono: "✏️",
    badge: "2 a 10 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/tutti-fruti/",
    resumen: "Escribí rápido palabras con la letra sorteada antes de que alguien grite ¡Basta para mí!",
    reglas: [
      "Se sortea una letra aleatoria y todos completan las categorías elegidas en su teléfono.",
      "El primero en terminar toca '¡Basta para mí!' y bloquea al instante las hojas de los demás.",
      "Palabra única válida suma 10 puntos; palabra repetida con otro jugador suma 5 puntos.",
      "El sistema verifica automáticamente letra y diccionario, y permite anular palabras dudosas en grupo."
    ]
  },
   {
    id: "generala",
    titulo: "Generala",
    icono: "🎲",
    badge: "2 a 6 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/generala/",
    resumen: "Tirá los 5 dados hasta 3 veces por turno, guardá los que te sirvan y completá la planilla.",
    reglas: [
      "Tenés hasta 3 tiros por turno; después del primer tiro podés tocar dados para dejarlos guardados.",
      "Si sacás Escalera (20), Full (30) o Poker (40) en el primer tiro, sumás +5 puntos de Servida.",
      "Si sacás Generala Servida en el primer tiro, ganás la partida automáticamente.",
      "Si no formás jugada, podés anotar en números (1 al 6) o tachar una categoría en 0 puntos."
    ]
  },
  {
    id: "chinchon",
    titulo: "Chinchón",
    icono: "🃏",
    badge: "2 a 6 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/chinchon/",
    resumen: "Formá piernas y escaleras con tus 7 cartas, cortá con 5 puntos o menos, o ganá directo con Chinchón.",
    reglas: [
      "En cada turno robás una carta del mazo o del pozo de descarte y luego tirás una.",
      "Ligá grupos de 3 o 4 cartas del mismo número (piernas) o consecutivas del mismo palo (escaleras).",
      "Podés cortar cuando tus cartas sueltas sumen 5 puntos o menos; si ligás las 7 sin Chinchón restás -10 puntos.",
      "Si ligás las 7 cartas seguidas del mismo palo hacés Chinchón y ganás el partido al instante."
    ]
  },

    {
    id: "uno",
    titulo: "UNO Multijugador",
    icono: "🌈",
    badge: "2 a 8 Jugadores • 500 Pts",
    ruta: "https://luismarianolozano-star.github.io/UNO/",
    resumen: "Descartá todas tus cartas por color o número, tirá +2 y +4, y no te olvides de gritar ¡UNO!",
    reglas: [
      "Jugá una carta que coincida en color, número o símbolo con la del pozo.",
      "Antes de tirar tu anteúltima carta tocá '¡Gritar UNO!' o recibirás 2 cartas de penalización.",
      "Al quedarte sin cartas sumás los puntos de las manos rivales (20 las especiales, 50 los comodines).",
      "Gana la partida el primero en alcanzar los 500 puntos."
    ]
  },
  {
    id: "naval",
    titulo: "Batalla Naval",
    icono: "🚢",
    badge: "1 vs 1 • Tablero 10x10",
    ruta: "https://luismarianolozano-star.github.io/batallaNaval/",
    resumen: "Ubicá tus 5 barcos en secreto sin que se toquen y hundí la flota enemiga disparando por coordenadas.",
    reglas: [
      "Acomodá tus 5 barcos (de 2 a 5 casillas) dejando al menos 1 casilla de agua entre ellos.",
      "En tu turno tocá una coordenada del radar enemigo para disparar.",
      "Si hacés impacto ('Tocado' o 'Hundido'), volvés a disparar en el mismo turno.",
      "Gana el primero en hundir los 5 barcos del oponente."
    ]
  },
  {
    id: "ahorcado",
    titulo: "Ahorcado",
    icono: "🪢",
    badge: "2 a 8 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/ahorcado/",
    resumen: "Pensá una palabra secreta (o generá una de Internet por categoría) y desafiá a los demás antes de los 6 errores.",
    reglas: [
      "Por turnos, un jugador escribe una palabra secreta o la genera al azar por categoría.",
      "Los demás van tocando letras del teclado táctil; si aciertan siguen jugando.",
      "Podés arriesgar la palabra completa en tu turno para sumar +15 puntos (pero errar suma 2 errores).",
      "Al 6º error se completa el dibujo y el Pensador gana +15 puntos."
    ]
  },
    {
    id: "topo",
    titulo: "¿Quién es el Impostor?",
    icono: "🕵️",
    badge: "3 a 10 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/impostor/",
    resumen: "Todos reciben la misma palabra secreta menos El Topo. ¡Den pistas y descubran quién miente!",
    reglas: [
      "Cada jugador mira su rol secreto en su celular (tocando la tarjeta para abrir y cerrar).",
      "Por turnos dicen en voz alta una palabra relacionada sin regalar la palabra secreta.",
      "El Topo no sabe la palabra y debe disimular escuchando a los demás.",
      "Al terminar la ronda votan en secreto en sus teléfonos quién es el infiltrado."
    ]
  },
  {
    id: "ludo",
    titulo: "Ludo Clásico",
    icono: "🎲",
    badge: "2 a 4 Jugadores",
    ruta: "https://luismarianolozano-star.github.io/ludo/",
    resumen: "Llevá tus 4 fichas desde la base hasta la meta central antes que tus rivales.",
    reglas: [
      "Sacá un 6 para sacar una ficha de la base y ganar un tiro extra.",
      "Si caés sobre una ficha rival fuera de una estrella segura, la comés y vuelve a su base.",
      "Comer una ficha o meter una en la meta también te da un tiro extra.",
      "Gana el primero en llevar sus 4 fichas al centro."
    ]
  }


];

