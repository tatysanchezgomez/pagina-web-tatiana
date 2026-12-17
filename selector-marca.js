/* Selector temporal de la marca de la cabecera. */
(function () {
  var NOMBRES = ["Original (Tatiana.)", "Editorial (Erode)", "Clash Display, mayúsculas", "Dos líneas (Fraunces + Satoshi)", "Firma (Allura)", "Monograma TS (Cabinet Grotesk)"];
  var clave = "marca-elegida", actual = "5";
  try { actual = localStorage.getItem(clave) || "5"; } catch (e) {}
  if (!NOMBRES[+actual]) actual = "5";
  var h = document.documentElement;
  h.setAttribute("data-marca", actual);
  document.addEventListener("DOMContentLoaded", function () {
    var caja = document.createElement("div");
    caja.className = "sel-marca sel-fuente";
    caja.innerHTML = '<div><b>Cabecera</b> · <span class="nombre"></span></div><div class="fila"></div>';
    var fila = caja.querySelector(".fila"), nom = caja.querySelector(".nombre");
    NOMBRES.forEach(function (n, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = i === 0 ? "Orig." : String(i); b.title = n;
      b.addEventListener("click", function () {
        actual = String(i); h.setAttribute("data-marca", actual);
        try { localStorage.setItem(clave, actual); } catch (e) {}
        pintar();
      });
      fila.appendChild(b);
    });
    function pintar() {
      nom.textContent = NOMBRES[+actual];
      Array.prototype.forEach.call(fila.children, function (b, i) { b.setAttribute("aria-pressed", String(i === +actual)); });
    }
    pintar();
    document.body.appendChild(caja);
  });
})();
