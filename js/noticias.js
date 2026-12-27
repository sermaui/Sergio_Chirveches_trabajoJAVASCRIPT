/* ==========================================================================
   Carga de noticias externas mediante Ajax (XMLHttpRequest) en la portada.
   El archivo externo data/noticias.json se solicita de forma asíncrona y se
   transforma en tarjetas HTML sin recargar la página.
   ========================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.getElementById("lista-noticias");

  if (!contenedor) {
    return;
  }

  const cargando = document.createElement("p");
  cargando.className = "estado-carga";
  cargando.textContent = "Cargando noticias desde el archivo externo JSON...";
  contenedor.appendChild(cargando);

  /* Petición Ajax asíncrona al archivo JSON externo */
  const peticion = new XMLHttpRequest();
  peticion.open("GET", "data/noticias.json", true);
  peticion.setRequestHeader("Accept", "application/json");

  peticion.onload = function () {
    contenedor.innerHTML = "";
    if (peticion.status < 200 || peticion.status >= 300) {
      mostrarError("No se pudo leer el archivo de noticias (código " + peticion.status + ").");
      return;
    }

    try {
      const noticias = JSON.parse(peticion.responseText);
      noticias.forEach(function (noticia) {
        const articulo = document.createElement("article");
        articulo.className = "noticia";

        const fecha = document.createElement("span");
        fecha.className = "fecha";
        fecha.textContent = noticia.fecha;

        const titulo = document.createElement("h3");
        titulo.textContent = noticia.titulo;

        const texto = document.createElement("p");
        texto.textContent = noticia.texto;

        articulo.appendChild(fecha);
        articulo.appendChild(titulo);
        articulo.appendChild(texto);
        contenedor.appendChild(articulo);
      });
    } catch (error) {
      mostrarError("El archivo JSON no tiene un formato válido.");
    }
  };

  peticion.onerror = function () {
    contenedor.innerHTML = "";
    mostrarError("No se ha podido conectar con el archivo externo. Abre el sitio a través de un servidor web (por ejemplo GitHub Pages).");
  };

  function mostrarError(mensaje) {
    const aviso = document.createElement("p");
    aviso.className = "estado-carga";
    aviso.textContent = mensaje;
    contenedor.appendChild(aviso);
  }

  peticion.send();
});
