/* ==========================================================================
   Validación del formulario de contacto y cálculo en vivo del presupuesto.
   El importe se recalcula con cada cambio sin botones ni recarga de página.
   ========================================================================== */

"use strict";

const SOLO_LETRAS = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ ]+[A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;
const SOLO_NUMEROS = /^\d{1,9}$/;
const CORREO_VALIDO = /^[A-Za-z0-9_.-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formulario-presupuesto");

  if (!formulario) {
    return;
  }

  const nombre = document.getElementById("nombre");
  const apellidos = document.getElementById("apellidos");
  const telefono = document.getElementById("telefono");
  const correo = document.getElementById("correo");
  const producto = document.getElementById("producto");
  const plazo = document.getElementById("plazo");
  const condiciones = document.getElementById("condiciones");
  const total = document.getElementById("presupuesto-final");
  const detalle = document.getElementById("detalle-descuento");
  const mensaje = document.getElementById("mensaje-envio");

  /* Devuelve el descuento aplicable según los meses solicitados. */
  function descuentoPorPlazo(meses) {
    if (meses >= 7) { return 0.15; }
    if (meses >= 4) { return 0.10; }
    if (meses >= 2) { return 0.05; }
    return 0;
  }

  /* Recalcula el importe total cada vez que cambia cualquier opción. */
  function calcularPresupuesto() {
    const precioBase = Number(producto.value) || 0;
    const meses = Number(plazo.value);
    const descuento = Number.isFinite(meses) && meses > 0 ? descuentoPorPlazo(meses) : 0;
    let sumaExtras = 0;

    document.querySelectorAll("input[name^='extra_']:checked").forEach(function (extra) {
      sumaExtras += Number(extra.value) || 0;
    });

    const subtotal = precioBase + sumaExtras;
    const importe = subtotal * (1 - descuento);
    total.value = importe.toFixed(2).replace(".", ",") + " €";

    if (meses > 0) {
      detalle.textContent = "Producto: " + precioBase.toFixed(2).replace(".", ",") +
        " € · Extras: " + sumaExtras.toFixed(2).replace(".", ",") +
        " € · Descuento por plazo (" + meses + " meses): " + Math.round(descuento * 100) + "%";
    } else {
      detalle.textContent = "Indica un plazo de 1 a 24 meses para calcular el descuento.";
    }
  }

  /* Valida un campo de texto y muestra el mensaje de error correspondiente. */
  function validarCampo(campo, expresion, maximo, mensajeError) {
    const valor = campo.value.trim();
    const error = document.getElementById("error-" + campo.id);
    let valido = true;

    if (valor === "") {
      mensajeError = "Este campo es obligatorio.";
      valido = false;
    } else if (valor.length > maximo) {
      mensajeError = "Máximo " + maximo + " caracteres.";
      valido = false;
    } else if (!expresion.test(valor)) {
      valido = false;
    }

    if (error) {
      error.textContent = valido ? "" : mensajeError;
    }
    campo.classList.toggle("invalido", !valido);
    campo.setAttribute("aria-invalid", valido ? "false" : "true");
    return valido;
  }

  function validarTodo() {
    const okNombre = validarCampo(nombre, SOLO_LETRAS, 15, "Solo se permiten letras.");
    const okApellidos = validarCampo(apellidos, SOLO_LETRAS, 40, "Solo se permiten letras.");
    const okTelefono = validarCampo(telefono, SOLO_NUMEROS, 9, "Solo se permiten números (máximo 9 dígitos).");
    const okCorreo = validarCampo(correo, CORREO_VALIDO, 254, "Introduce un correo electrónico válido.");

    const errorPlazo = document.getElementById("error-plazo");
    const meses = Number(plazo.value);
    const okPlazo = plazo.value !== "" && Number.isInteger(meses) && meses >= 1 && meses <= 24;
    if (errorPlazo) {
      errorPlazo.textContent = okPlazo ? "" : "Indica un plazo entero entre 1 y 24 meses.";
    }
    plazo.classList.toggle("invalido", !okPlazo);

    const errorCondiciones = document.getElementById("error-condiciones");
    const okCondiciones = condiciones.checked;
    if (errorCondiciones) {
      errorCondiciones.textContent = okCondiciones ? "" : "Debes aceptar las condiciones de privacidad.";
    }

    return okNombre && okApellidos && okTelefono && okCorreo && okPlazo && okCondiciones;
  }

  /* Validación en vivo al escribir o abandonar cada campo de contacto. */
  const reglas = [
    [nombre, SOLO_LETRAS, 15, "Solo se permiten letras."],
    [apellidos, SOLO_LETRAS, 40, "Solo se permiten letras."],
    [telefono, SOLO_NUMEROS, 9, "Solo se permiten números (máximo 9 dígitos)."],
    [correo, CORREO_VALIDO, 254, "Introduce un correo electrónico válido."]
  ];

  reglas.forEach(function (regla) {
    const campo = regla[0];
    campo.addEventListener("input", function () {
      validarCampo(campo, regla[1], regla[2], regla[3]);
    });
    campo.addEventListener("blur", function () {
      validarCampo(campo, regla[1], regla[2], regla[3]);
    });
  });

  /* Cualquier cambio en producto, plazo o extras actualiza el presupuesto. */
  formulario.addEventListener("change", calcularPresupuesto);
  formulario.addEventListener("input", calcularPresupuesto);

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (validarTodo()) {
      mensaje.textContent = "Presupuesto enviado correctamente: " + total.value +
        " para " + nombre.value.trim() + " " + apellidos.value.trim() +
        ". Nos pondremos en contacto contigo en " + correo.value.trim() + ".";
      mensaje.classList.add("visible");
    } else {
      mensaje.classList.remove("visible");
      const primerInvalido = formulario.querySelector(".invalido");
      if (primerInvalido) {
        primerInvalido.focus();
      } else {
        condiciones.focus();
      }
    }
  });

  /* Al restablecer el formulario se limpian errores y se recalcula el total. */
  formulario.addEventListener("reset", function () {
    mensaje.classList.remove("visible");
    document.querySelectorAll(".error").forEach(function (e) { e.textContent = ""; });
    document.querySelectorAll(".invalido").forEach(function (e) {
      e.classList.remove("invalido");
      e.setAttribute("aria-invalid", "false");
    });
    /* El evento reset se dispara antes de restaurar los valores por defecto. */
    window.setTimeout(calcularPresupuesto, 0);
  });

  calcularPresupuesto();
});
