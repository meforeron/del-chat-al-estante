(function () {
  "use strict";

  var RUTAS = window.RUTAS || [];
  var CONFIG = window.CONFIG || {};

  var formulario = document.getElementById("formulario");
  var campo = document.getElementById("tema");
  var resultados = document.getElementById("resultados");
  var chips = document.getElementById("chips");

  // Quita tildes, mayúsculas y signos para comparar textos.
  function normalizar(t) {
    return String(t || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Crea elementos sin usar innerHTML (lo escrito por la persona nunca se interpreta como código).
  function el(etiqueta, atributos) {
    var nodo = document.createElement(etiqueta);
    for (var k in atributos || {}) {
      if (k === "class") nodo.className = atributos[k];
      else nodo.setAttribute(k, atributos[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var hijo = arguments[i];
      if (hijo == null || hijo === false) continue;
      nodo.appendChild(typeof hijo === "string" ? document.createTextNode(hijo) : hijo);
    }
    return nodo;
  }

  function buscarRuta(consulta) {
    var q = normalizar(consulta);
    if (!q) return null;
    var mejor = null, puntaje = 0;
    RUTAS.forEach(function (ruta) {
      [ruta.tema].concat(ruta.palabrasClave || []).forEach(function (termino) {
        var t = normalizar(termino);
        var p = 0;
        if (q === t) p = 3;
        else if ((" " + q + " ").indexOf(" " + t + " ") !== -1) p = 2;
        else if (q.length >= 4 && t.indexOf(q) !== -1) p = 1;
        if (p > puntaje) { puntaje = p; mejor = ruta; }
      });
    });
    return mejor;
  }

  function enlaceCatalogo(consulta) {
    var plantilla = (CONFIG.catalogo && CONFIG.catalogo.plantilla) || "";
    return plantilla.replace("{consulta}", encodeURIComponent(consulta.trim()));
  }

  function tarjetaCatalogo(consulta) {
    var nombre = (CONFIG.catalogo && CONFIG.catalogo.nombre) || "el catálogo";
    return el("article", { class: "tarjeta" },
      el("p", { class: "etiqueta" }, "1 · Catálogo"),
      el("h3", null, "Busca este tema en la biblioteca"),
      el("p", null, "Abre la búsqueda en " + nombre + ". Allí verás qué libros hay y si están disponibles."),
      el("a", { class: "boton", href: enlaceCatalogo(consulta), target: "_blank", rel: "noopener" },
        "Buscar «" + consulta.trim() + "» en el catálogo ↗")
    );
  }

  function tarjetaRuta(ruta) {
    var lista = el("ol", { class: "libros" });
    ruta.titulos.forEach(function (libro) {
      lista.appendChild(el("li", null,
        el("p", { class: "libro-titulo" }, libro.titulo),
        el("p", { class: "libro-autor" }, libro.autor + (libro.editorial ? " · " + libro.editorial : "")),
        el("dl", null,
          el("dt", null, "Lee"), el("dd", null, libro.capitulo),
          el("dt", null, "Dónde"), el("dd", null, libro.ubicacion)
        )
      ));
    });
    return el("article", { class: "tarjeta tarjeta-ruta", id: "ruta-" + ruta.id },
      el("p", { class: "etiqueta" }, "2 · Ruta de lectura"),
      ruta.esEjemplo ? el("p", { class: "aviso" }, "Ruta de ejemplo: todavía no la aprueba una persona bibliotecaria.") : null,
      el("h3", null, ruta.tema),
      el("p", { class: "porque" }, ruta.porQueElLibro),
      lista,
      el("p", { class: "meta" }, "Aprobada por: " + ruta.aprobadaPor + " · Revisión: " + ruta.fechaRevision)
    );
  }

  function tarjetaSinRuta() {
    var otros = el("div", { class: "chips" });
    llenarChips(otros);
    return el("article", { class: "tarjeta tarjeta-vacia" },
      el("p", { class: "etiqueta" }, "2 · Ruta de lectura"),
      el("h3", null, "Aún no hay una ruta curada para este tema"),
      el("p", null, "Usa la búsqueda en el catálogo de arriba. Si crees que este tema merece una ruta, propónselo al personal de la biblioteca."),
      RUTAS.length ? el("p", { class: "meta" }, "Rutas disponibles por ahora:") : null,
      otros
    );
  }

  function tarjetaVerificacion(ruta) {
    var preguntas = [
      "¿Quién lo afirma? ¿La IA nombra un autor o una institución?",
      "¿Hay una cita que puedas buscar (libro, artículo, página)?",
      "¿Coincide con lo que dice el libro?",
    ];
    var lista = el("ul", { class: "verificar" });
    preguntas.forEach(function (texto, i) {
      var id = "v" + i;
      lista.appendChild(el("li", null,
        el("input", { type: "checkbox", id: id }),
        el("label", { for: id }, texto)
      ));
    });
    return el("article", { class: "tarjeta" },
      el("p", { class: "etiqueta" }, "3 · Verifica lo que dijo la IA"),
      el("h3", null, "Antes de dar la respuesta por buena"),
      lista,
      ruta ? el("p", { class: "pregunta-ruta" }, ruta.preguntaVerificacion) : null,
      el("p", { class: "meta" }, "Si alguna respuesta es «no», el capítulo sugerido es el mejor lugar para comprobarlo.")
    );
  }

  function mostrar(consulta, rutaForzada) {
    var ruta = rutaForzada || buscarRuta(consulta);
    resultados.innerHTML = "";
    resultados.appendChild(el("h2", { class: "titulo-resultados" }, "Para «" + consulta.trim() + "»"));
    resultados.appendChild(tarjetaCatalogo(consulta));
    resultados.appendChild(ruta ? tarjetaRuta(ruta) : tarjetaSinRuta());
    resultados.appendChild(tarjetaVerificacion(ruta));
    resultados.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function llenarChips(contenedor) {
    RUTAS.forEach(function (ruta) {
      var b = el("button", { type: "button", class: "chip" }, ruta.tema);
      b.addEventListener("click", function () {
        campo.value = ruta.tema;
        history.replaceState(null, "", "?ruta=" + encodeURIComponent(ruta.id));
        mostrar(ruta.tema, ruta);
      });
      contenedor.appendChild(b);
    });
  }

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    var consulta = campo.value;
    if (!consulta.trim()) return;
    history.replaceState(null, "", "?tema=" + encodeURIComponent(consulta.trim()));
    mostrar(consulta);
  });

  document.getElementById("texto-grande").addEventListener("click", function () {
    var activo = document.documentElement.classList.toggle("grande");
    this.setAttribute("aria-pressed", activo ? "true" : "false");
  });

  llenarChips(chips);

  // Enlaces directos para los QR: ?ruta=termodinamica  o  ?tema=entropia
  var params = new URLSearchParams(location.search);
  var idRuta = params.get("ruta");
  var tema = params.get("tema");
  if (idRuta) {
    var r = RUTAS.filter(function (x) { return x.id === idRuta; })[0];
    if (r) { campo.value = r.tema; mostrar(r.tema, r); }
  } else if (tema) {
    campo.value = tema;
    mostrar(tema);
  }
})();
