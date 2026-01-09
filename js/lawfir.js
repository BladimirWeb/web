console.log("lawfir.js cargado correctamente") //prueba en inspeccion: javascript esta corriendo
/* ===========================
   EMAILJS (solo si existe)
=========================== */
if (typeof emailjs !== "undefined") {
  emailjs.init("UrtGVeDXHWb8zWaAH");
}

// FUNCION PARA DOM 
document.addEventListener("DOMContentLoaded", function () {

  //CAPTURA DE clase .fomrulario-contacto
  const formularios = document.querySelectorAll(".formulario-contacto");

  formularios.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (typeof emailjs === "undefined") {
        alert("Servicio de correo no disponible");
        return;
      }

      const boton = form.querySelector(".btn-submit");
      boton.disabled = true;
      boton.textContent = "Enviando...";

      const nombre = form.querySelector('input[name="name"]');
      const mensaje = form.querySelector('textarea[name="message"]');

      if (nombre.value.length < 3) {
        alert("❌ El nombre debe tener al menos 3 caracteres");
        boton.disabled = false;
        boton.textContent = "Enviar";
        return;
      }

      if (mensaje.value.length < 10) {
        alert("❌ El mensaje debe tener al menos 10 caracteres");
        boton.disabled = false;
        boton.textContent = "Enviar";
        return;
      }

      emailjs.sendForm(
        "service_6f4z3us",
        "template_r9gxh0o",
        form
      )
      .then(() => {
        alert("✅ Mensaje enviado correctamente");
        form.reset();
      })
      .catch(() => {
        alert("❌ Error al enviar el mensaje");
      })
      .finally(() => {
        boton.disabled = false;
        boton.textContent = "Enviar";
      });
    });
  });

  /* ===========================SUBRAYADO EN MENU / LOCATION DE PAGINA =========================== */
  const menu = document.getElementById("menuPrincipal");
  if (menu) {
    const enlaces = menu.querySelectorAll("a");
    const paginaActual = window.location.pathname.split("/").pop() || "indexlaw.html";

    enlaces.forEach(enlace => {
      const href = enlace.getAttribute("href");
      if (!href) return;

      const archivo = href.split("/").pop();
      enlace.classList.toggle("active", archivo === paginaActual);
    });
  }

  /* ===========================IR HACIA ARRIBA=========================== */
  const btnArriba = document.getElementById("btn-arriba");
  if (btnArriba) {
    window.addEventListener("scroll", () => {
      btnArriba.classList.toggle("mostrar", window.scrollY > 200);
    });

    btnArriba.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

});