/* ==========================================================================
   Galería dinámica de relojes: filtrado por categoría y visor ampliado.
   Las tarjetas se generan con JavaScript a partir del catálogo.
   ========================================================================== */

"use strict";

const RELOJES = [
  { nombre: "Atlas Clásico", categoria: "Clásicos", imagen: "img/atlas.svg", precio: 189 },
  { nombre: "Minimalista Ámbar", categoria: "Clásicos", imagen: "img/minimal.svg", precio: 149 },
  { nombre: "Heritage Dorado", categoria: "Clásicos", imagen: "img/heritage.svg", precio: 329 },
  { nombre: "Cronógrafo Deportivo", categoria: "Deportivos", imagen: "img/cronografo.svg", precio: 249 },
  { nombre: "Chronos Azul", categoria: "Deportivos", imagen: "img/chronos.svg", precio: 279 },
  { nombre: "Edición Limitada 1984", categoria: "Limitadas", imagen: "img/limitada.svg", precio: 399 }
];

document.addEventListener("DOMContentLoaded", function () {
  const galeria = document.getElementById("galeria-dinamica");
  const filtros = document.querySelectorAll(".filtro");
  const ventana = document.getElementById("ventana-imagen");
  const imagenAmpliada = document.getElementById("imagen-ampliada");
  const pieAmpliado = document.getElementById("pie-ampliado");
  const botonCerrar = document.getElementById("cerrar-ventana");

  if (!galeria) {
    return;
  }

  function pintar(categoria) {
    galeria.innerHTML = "";
    const seleccionados = categoria === "Todos"
      ? RELOJES
      : RELOJES.filter(function (reloj) { return reloj.categoria === categoria; });

    seleccionados.forEach(function (reloj) {
      const tarjeta = document.createElement("figure");
      tarjeta.className = "foto";

      const imagen = document.createElement("img");
      imagen.src = reloj.imagen;
      imagen.alt = "Reloj " + reloj.nombre;
      imagen.tabIndex = 0;
      imagen.addEventListener("click", function () { abrir(reloj); });
      imagen.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          abrir(reloj);
        }
      });

      const pie = document.createElement("figcaption");
      const titulo = document.createElement("h3");
      titulo.textContent = reloj.nombre;
      const detalle = document.createElement("p");
      detalle.textContent = reloj.categoria + " · " + reloj.precio + " €";
      pie.appendChild(titulo);
      pie.appendChild(detalle);

      tarjeta.appendChild(imagen);
      tarjeta.appendChild(pie);
      galeria.appendChild(tarjeta);
    });
  }

  function abrir(reloj) {
    imagenAmpliada.src = reloj.imagen;
    imagenAmpliada.alt = "Vista ampliada del reloj " + reloj.nombre;
    pieAmpliado.textContent = reloj.nombre + " · " + reloj.categoria + " · " + reloj.precio + " €";
    ventana.classList.add("abierta");
    botonCerrar.focus();
  }

  function cerrar() {
    ventana.classList.remove("abierta");
  }

  filtros.forEach(function (boton) {
    boton.addEventListener("click", function () {
      filtros.forEach(function (otro) { otro.classList.remove("activo"); });
      boton.classList.add("activo");
      pintar(boton.dataset.categoria);
    });
  });

  botonCerrar.addEventListener("click", cerrar);
  ventana.addEventListener("click", function (evento) {
    if (evento.target === ventana) {
      cerrar();
    }
  });
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      cerrar();
    }
  });

  pintar("Todos");
});
