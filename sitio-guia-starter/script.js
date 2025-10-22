
// Pequeña interacción JS para principiantes
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("saludoBtn");
  const out = document.getElementById("salidaSaludo");
  if (btn && out) {
    btn.addEventListener("click", () => {
      out.textContent = "¡Hola! Bienvenido/a a la Guía de Mi Ciudad 👋";
    });
  }

  const form = document.getElementById("contactoForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const nombre = data.get("nombre");
      alert(`Gracias, ${nombre}. ¡Tu mensaje fue enviado (simulado)!`);
      form.reset();
    });
  }
});
