/* Selector temporal de fondos. Se incluye en <head> con data-paleta="azul" o "calm". */
(function () {
  var tag = document.currentScript, paleta = (tag && tag.getAttribute("data-paleta")) || "azul";
  var NOMBRES = {
    azul: ["Original", "Azul niebla", "Azul doble", "Azul y melocotón", "Cielo", "Azul abajo", "Degradado de tu imagen"],
    calm: ["Original", "Salvia niebla", "Salvia doble", "Salvia y melocotón", "Bruma verde", "Verde abajo"]
  }[paleta];
  var clave = "fondo-" + paleta, actual = "0";
  try { actual = localStorage.getItem(clave) || (paleta === "azul" ? "6" : "0"); } catch (e) { if (paleta === "azul") actual = "6"; }
  if (!NOMBRES[+actual]) actual = "0";
  var h = document.documentElement;
  h.setAttribute("data-paleta", paleta);
  h.setAttribute("data-fondo", actual);
  document.addEventListener("DOMContentLoaded", function () {
    var caja = document.createElement("div");
    caja.className = "sel-fondo";
    caja.innerHTML = '<div><b>Fondo</b> · <span class="nombre"></span></div><div class="fila"></div>';
    var fila = caja.querySelector(".fila"), nom = caja.querySelector(".nombre");
    NOMBRES.forEach(function (n, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = i === 0 ? "Orig." : String(i); b.title = n;
      b.addEventListener("click", function () {
        actual = String(i); h.setAttribute("data-fondo", actual);
        try { localStorage.setItem(clave, actual); } catch (e) {}
        pintar();
      });
      fila.appendChild(b);
    });
    function pintar() {
      nom.textContent = NOMBRES[+actual];
      Array.prototype.forEach.call(fila.children, function (b, i) { b.setAttribute("aria-pressed", String(i === +actual)); });
    }
    var ruta = location.pathname.split("/").pop() || "index.html";
    var otra = paleta === "azul" ? ruta.replace(/\.html$/, "_calm.html") : ruta.replace(/_calm\.html$/, ".html");
    var enl = document.createElement("a");
    enl.href = otra; enl.textContent = paleta === "azul" ? "Ver la versión verde →" : "Ver la versión azul →";
    enl.style.cssText = "color:#2c2a27;font-weight:700;text-decoration:underline;";
    caja.appendChild(enl);
    pintar();
    document.body.appendChild(caja);
  });
})();
