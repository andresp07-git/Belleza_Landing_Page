const SALON_WHATSAPP = "573001234567";
const SALON_NAME = "Diva Bella";

function whatsappUrl(message) {
  return `https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  const message = `Hola, ${SALON_NAME}. Vi su página web y quisiera información para agendar una cita.`;
  link.href = whatsappUrl(message);
});

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("preferredDate").value;

  if (!name || !service) {
    alert("Completa tu nombre y selecciona un servicio.");
    return;
  }

  const message = [
    `Hola, ${SALON_NAME}. Quisiera solicitar una cita.`,
    `Nombre: ${name}`,
    `Servicio: ${service}`,
    `Fecha preferida: ${date || "Por confirmar"}`
  ].join("\n");

  window.open(whatsappUrl(message), "_blank", "noopener");
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();