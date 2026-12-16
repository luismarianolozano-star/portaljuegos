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
    ruta: "https://luismarianolozano-star.github.io/tutti-fruti/",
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
  }
];
