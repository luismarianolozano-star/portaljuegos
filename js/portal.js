import { JUEGOS, AUTOR } from "./juegosData.js";

const $ = (id) => document.getElementById(id);

// 1. Pintar las tarjetas de cada juego
$("grilla-juegos").innerHTML = JUEGOS.map(
  (j) => `
  <article class="card-juego" data-id="${j.id}">
    <div class="card-icono">${j.icono}</div>
    <div class="card-info">
      <h3>${j.titulo}</h3>
      <p>${j.resumen}</p>
      <span class="pill-dorada">${j.badge}</span>
    </div>
    <span class="card-flecha">❯</span>
  </article>
`
).join("");

// 2. Abrir modal con explicación del juego al tocar una tarjeta
$("grilla-juegos").querySelectorAll(".card-juego").forEach((card) => {
  card.onclick = () => {
    const juego = JUEGOS.find((j) => j.id === card.dataset.id);
    if (!juego) return;

    $("modal-icono").textContent = juego.icono;
    $("modal-titulo").textContent = juego.titulo;
    $("modal-badge").textContent = juego.badge;
    $("modal-resumen").textContent = juego.resumen;
    $("modal-reglas").innerHTML = juego.reglas.map((r) => `<li>${r}</li>`).join("");
    $("btn-entrar-juego").href = juego.ruta;

    $("modal-juego").classList.remove("oculto");
  };
});

// 3. Cargar y abrir modal de Información del Creador
$("btn-info-autor").onclick = () => {
  $("autor-nombre").textContent = AUTOR.nombre;
  $("autor-rol").textContent = AUTOR.rol;
  $("autor-desc").textContent = AUTOR.descripcion;
  $("autor-anio").textContent = `Hecho con pasión • ${AUTOR.anio}`;
  $("modal-autor").classList.remove("oculto");
};

// 4. Cerrar modales (con la X o tocando fuera de la tarjeta)
$("cerrar-modal-juego").onclick = () => $("modal-juego").classList.add("oculto");
$("cerrar-modal-autor").onclick = () => $("modal-autor").classList.add("oculto");

$("modal-juego").onclick = (e) => {
  if (e.target === $("modal-juego")) $("modal-juego").classList.add("oculto");
};
$("modal-autor").onclick = (e) => {
  if (e.target === $("modal-autor")) $("modal-autor").classList.add("oculto");
};
