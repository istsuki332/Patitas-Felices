// CONFIGURA AQUÍ LOS DATOS DE CONTACTO ANTES DE PUBLICAR LA PÁGINA.
// WhatsApp: escribe el número con código de país, solo números.
// Para México normalmente comienza con 52. Ejemplo ficticio: 521234567890.
// Facebook: pega la dirección pública de tu página.
const WHATSAPP_NUMBER = "523326077259";
const FACEBOOK_PAGE_URL = "https://www.facebook.com/share/1EbWP6j42i/";

const whatsappLink = document.getElementById("whatsappLink");
const facebookLink = document.getElementById("facebookLink");
const contactHint = document.getElementById("contactHint");

function setupContactLinks() {
  if (WHATSAPP_NUMBER.trim()) {
    const message = encodeURIComponent("¡Hola! Me interesa conocer la disponibilidad de un paseo para mi perrito con Patitas Felices. 🐾");
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${message}`;
    whatsappLink.target = "_blank";
  } else {
    whatsappLink.href = "#";
    whatsappLink.addEventListener("click", (event) => {
      event.preventDefault();
      alert("¡Falta configurar el número de WhatsApp! Abre script.js y escribe tu número con código de país.");
    });
  }

  if (FACEBOOK_PAGE_URL.trim()) {
    facebookLink.href = FACEBOOK_PAGE_URL.trim();
    facebookLink.target = "_blank";
  } else {
    facebookLink.href = "#";
    facebookLink.addEventListener("click", (event) => {
      event.preventDefault();
      alert("¡Falta agregar el enlace de tu página de Facebook en script.js!");
    });
  }

  if (WHATSAPP_NUMBER.trim() && FACEBOOK_PAGE_URL.trim()) {
    contactHint.textContent = "¡Contáctanos! Responderemos para confirmar disponibilidad.";
  } else {
    contactHint.textContent = "Los enlaces de WhatsApp y Facebook se activarán cuando agregues tus datos en script.js.";
  }
}

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
setupContactLinks();
