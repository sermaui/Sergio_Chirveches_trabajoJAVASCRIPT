# Chirveches Watches — Trabajo Final de JavaScript Avanzado

Sitio web de una empresa ficticia de relojería artesanal realizado con HTML5, CSS3,
JavaScript, Ajax (JSON) y Leaflet/OpenStreetMap.

## Enlaces obligatorios de la entrega

- **Repositorio público de GitHub:** https://github.com/sermaui/Sergio_Chirveches_trabajoJAVASCRIPT
- **Dirección del sitio en GitHub Pages:** https://sermaui.github.io/Sergio_Chirveches_trabajoJAVASCRIPT/

> Ambas direcciones se indican también en el campo de observaciones de la entrega.
> El repositorio es **público** y GitHub Pages se publica desde la rama `main`
> (raíz del repositorio).

## Estructura del proyecto

```text
Sergio_Chirveches_trabajoJAVASCRIPT/
├── index.html          Portada: 5 secciones, noticias cargadas por Ajax desde JSON
├── galeria.html        Galería dinámica con filtros y visor ampliado
├── presupuesto.html    Formulario de contacto + presupuesto recalculado en vivo
├── contacto.html       Datos de la empresa + mapa dinámico y cálculo de ruta
├── css/estilos.css     Estilos comunes, barra fija y pie de página
├── js/noticias.js      Carga asíncrona de data/noticias.json (Ajax / XMLHttpRequest)
├── js/galeria.js       Generación y filtrado del catálogo
├── js/presupuesto.js   Validación y cálculo instantáneo del presupuesto
├── js/mapa.js          Leaflet + OpenStreetMap + ruta con OSRM
├── data/noticias.json  Archivo externo de noticias
├── img/                Logotipo, banner, relojes e iconos de redes (SVG propios)
└── README.md           Este archivo
```

## Características principales

- **Paleta:** azul marino (`#14293D`), dorado (`#C59045`) y gris azulado
  (`#4F6D7A`), además de blanco y negro.
- **Elementos comunes en las cuatro páginas:** logotipo y nombre, barra de
  navegación fija al hacer scroll con la página activa resaltada, y pie de página
  con redes sociales, dirección y aviso legal.
- **Presupuesto:** nombre (letras, máx. 15), apellidos (letras, máx. 40),
  teléfono (dígitos, máx. 9) y correo válido; producto con 4 opciones y precio,
  plazo en meses con descuento progresivo, extras acumulables, total actualizado
  sin botones y validación completa antes del envío.
- **Contacto:** mapa con la tienda marcada en Gran Vía 28 (Madrid) y ruta hasta la
  ubicación del cliente (geolocalización o coordenadas manuales).

## Visualización en local

Las noticias se cargan con `fetch`, por lo que conviene servir la carpeta mediante
un servidor web(local o GitHub Pages) en lugar de abrir `index.html` con `file://`:

```bash
python -m http.server 8000
```

Y visitar `http://localhost:8000/`.
