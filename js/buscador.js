/* Buscador y filtros de pages/buscar.html (sin librerías) */
(function () {
  var norm = function (t) {
    return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };
  var tarjetas = document.querySelectorAll(".tarjeta-busqueda");
  var vacio = document.getElementById("sin-resultados");
  var q = document.getElementById("q");
  var mov = document.getElementById("f-mov");
  var tec = document.getElementById("f-tec");

  function filtrar() {
    var texto = norm(q.value), m = norm(mov.value), t = norm(tec.value), visibles = 0;
    tarjetas.forEach(function (c) {
      var ok = (!texto || norm(c.dataset.titulo).includes(texto) || norm(c.dataset.artista).includes(texto)) &&
               (!m || norm(c.dataset.movimiento) === m) &&
               (!t || norm(c.dataset.tecnica) === t);
      c.hidden = !ok;
      if (ok) visibles++;
    });
    vacio.hidden = visibles !== 0;
  }
  ["form-busqueda", "form-filtros"].forEach(function (id) {
    document.getElementById(id).addEventListener("submit", function (e) { e.preventDefault(); filtrar(); });
  });
  q.addEventListener("input", filtrar);
})();
