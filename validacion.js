document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formularioid");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita el envío automático

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const comentarios = document.getElementById("comentarios").value.trim();

    // --- VALIDACIONES ---

    // Validar nombre
    if (nombre === "") {
      alert("Por favor, ingresa tu nombre.");
      document.getElementById("nombre").focus();
      return;
    }

    // Validar correo (solo Gmail válido)
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (email === "") {
      alert("Por favor, ingresa tu correo electrónico.");
      document.getElementById("email").focus();
      return;
    } else if (!email.includes("@")) {
      alert("El correo debe contener '@'.");
      document.getElementById("email").focus();
      return;
    } else if (!gmailRegex.test(email)) {
      alert("El correo debe ser válido y terminar en '@gmail.com'.");
      document.getElementById("email").focus();
      return;
    }

    // Validar comentarios
    if (comentarios === "") {
      alert("Por favor, ingresa tus comentarios o solicitud.");
      document.getElementById("comentarios").focus();
      return;
    }

    // --- SI TODO ESTÁ BIEN ---
    alert("¡Formulario enviado con éxito!");
    form.reset();
  });
});
