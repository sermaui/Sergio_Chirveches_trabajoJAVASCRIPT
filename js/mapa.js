/* ==========================================================================
   Mapa dinámico con OpenStreetMap (Leaflet) y cálculo de ruta (OSRM).
   Marca la tienda y traza la ruta hasta la ubicación del cliente.
   ========================================================================== */

"use strict";

const TIENDA = { lat: 40.4203, lon: -3.7026, nombre: "Chirveches Watches · Gran Vía 28, Madrid" };

document.addEventListener("DOMContentLoaded", function () {
  const contenedor = document.getElementById("mapa");

  if (!contenedor || typeof L === "undefined") {
    const estado = document.getElementById("estado-ruta");
    if (estado) {
      estado.textContent = "No se ha podido cargar el mapa. Comprueba la conexión a Internet.";
    }
    return;
  }

  const mapa = L.map("mapa").setView([TIENDA.lat, TIENDA.lon], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(mapa);

  const marcadorTienda = L.marker([TIENDA.lat, TIENDA.lon]).addTo(mapa);
  marcadorTienda.bindPopup("<strong>" + TIENDA.nombre + "</strong>").openPopup();

  let marcadorCliente = null;
  let lineaRuta = null;

  const botonUbicacion = document.getElementById("ubicacion-cliente");
  const botonRuta = document.getElementById("calcular-ruta");
  const campoLat = document.getElementById("latitud");
  const campoLon = document.getElementById("longitud");
  const estado = document.getElementById("estado-ruta");

  /* Dibuja el punto del cliente y solicita la ruta por carretera a OSRM. */
  function trazarRuta(lat, lon) {
    if (marcadorCliente) {
      mapa.removeLayer(marcadorCliente);
    }
    marcadorCliente = L.marker([lat, lon]).addTo(mapa);
    marcadorCliente.bindPopup("Ubicación del cliente");

    if (lineaRuta) {
      mapa.removeLayer(lineaRuta);
    }

    const url = "https://router.project-osrm.org/route/v1/driving/" +
      lon + "," + lat + ";" + TIENDA.lon + "," + TIENDA.lat +
      "?overview=full&geometries=geojson";

    estado.textContent = "Calculando ruta hasta la tienda...";

    fetch(url)
      .then(function (respuesta) {
        if (!respuesta.ok) {
          throw new Error("Servicio de rutas no disponible");
        }
        return respuesta.json();
      })
      .then(function (datos) {
        if (!datos.routes || datos.routes.length === 0) {
          throw new Error("No se encontró ruta");
        }
        const ruta = datos.routes[0];
        const puntos = ruta.geometry.coordinates.map(function (par) {
          return [par[1], par[0]];
        });
        lineaRuta = L.polyline(puntos, { color: "#C59045", weight: 5 }).addTo(mapa);
        mapa.fitBounds(lineaRuta.getBounds());

        const km = (ruta.distance / 1000).toFixed(2).replace(".", ",");
        const minutos = Math.round(ruta.duration / 60);
        estado.textContent = "Ruta calculada: " + km + " km · " + minutos +
          " min en coche hasta Gran Vía 28, Madrid.";
      })
      .catch(function () {
        lineaRuta = L.polyline([[lat, lon], [TIENDA.lat, TIENDA.lon]],
          { color: "#4F6D7A", weight: 3, dashArray: "6, 8" }).addTo(mapa);
        mapa.fitBounds(lineaRuta.getBounds());
        estado.textContent = "Ruta directa trazada (el servicio de rutas por carretera no está disponible ahora).";
      });
  }

  botonUbicacion.addEventListener("click", function () {
    if (!navigator.geolocation) {
      estado.textContent = "Tu navegador no permite obtener la ubicación. Introduce latitud y longitud manualmente.";
      return;
    }
    estado.textContent = "Obteniendo tu ubicación...";
    navigator.geolocation.getCurrentPosition(
      function (posicion) {
        const lat = posicion.coords.latitude;
        const lon = posicion.coords.longitude;
        campoLat.value = lat.toFixed(5);
        campoLon.value = lon.toFixed(5);
        trazarRuta(lat, lon);
      },
      function () {
        estado.textContent = "No se ha podido obtener tu ubicación. Introduce latitud y longitud manualmente.";
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

  botonRuta.addEventListener("click", function () {
    const lat = Number(campoLat.value);
    const lon = Number(campoLon.value);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      estado.textContent = "Introduce coordenadas válidas (latitud entre -90 y 90, longitud entre -180 y 180).";
      return;
    }
    trazarRuta(lat, lon);
  });
});
