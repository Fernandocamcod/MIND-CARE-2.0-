function abrirSeccion(id) {
  document.querySelectorAll('.seccion').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

/* 💨 RESPIRACIÓN GUIADA */
function iniciarRespiracion() {
  const canvas = document.getElementById("breathCanvas");
  const ctx = canvas.getContext("2d");
  const gameText = document.getElementById("gameText");
  const minutos = parseInt(document.getElementById("duracion").value);
  const totalCiclos = minutos * 2;
  let ciclo = 0;

  const pasos = [
    {texto: "Inhala profundamente 🌬️", duracion: 4000},
    {texto: "Mantén el aire 🫁", duracion: 4000},
    {texto: "Exhala lentamente 🌿", duracion: 4000},
  ];

  function dibujar(progreso, color) {
    const centerX = 100, centerY = 100, radius = 80;
    ctx.clearRect(0, 0, 200, 200);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#caf0f8";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, -Math.PI/2, -Math.PI/2 + progreso * 2 * Math.PI);
    ctx.strokeStyle = color;
    ctx.lineWidth = 10;
    ctx.stroke();
  }

  function hablar(texto) {
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    speechSynthesis.speak(voz);
  }

  function siguientePaso(i) {
    if (i < pasos.length) {
      const paso = pasos[i];
      gameText.innerText = paso.texto;
      hablar(paso.texto);
      let start = Date.now();
      function frame() {
        let t = (Date.now() - start) / paso.duracion;
        dibujar(Math.min(t, 1), "#007bff");
        if (t < 1) requestAnimationFrame(frame);
        else siguientePaso(i + 1);
      }
      frame();
    } else {
      ciclo++;
      if (ciclo < totalCiclos) siguientePaso(0);
      else {
        gameText.innerText = "✅ Has completado la respiración. 🌸";
        hablar("Has completado la respiración. Muy bien hecho.");
      }
    }
  }
  siguientePaso(0);
}

/* 💬 ASISTENTE EMOCIONAL */
function responderEmocion() {
  const emocion = document.getElementById("emocion").value.toLowerCase();
  const respuesta = document.getElementById("respuesta");
  let mensaje = "";

  if (emocion.includes("triste")) mensaje = "Lo siento, pequeño corazón 💙. Todo estará bien.";
  else if (emocion.includes("estres")) mensaje = "Respira conmigo 🌬️. Estás haciendo lo mejor que puedes.";
  else if (emocion.includes("feliz")) mensaje = "Qué lindo saber eso 😄. ¡Sigue brillando!";
  else mensaje = "Gracias por compartirlo 💫. Estoy aquí contigo.";

  respuesta.innerText = mensaje;
  const voz = new SpeechSynthesisUtterance(mensaje);
  voz.lang = "es-ES";
  speechSynthesis.speak(voz);
}

/* 🎵 SONIDOS RELAJANTES */
function tocarSonido(tipo) {
  const player = document.getElementById("player");
  const sonidos = {
    mar: "https://cdn.pixabay.com/audio/2021/09/23/audio_2b6f63.mp3",
    bosque: "https://cdn.pixabay.com/audio/2021/10/21/audio_9b8962.mp3",
    lluvia: "https://cdn.pixabay.com/audio/2022/03/16/audio_c2d5b4.mp3",
    fuego: "103",
  };
  player.src = sonidos[tipo];
  player.play();
}

function detenerMusica() {
  const player = document.getElementById("player");
  player.pause();
  player.currentTime = 0;
}

/* 🗓️ CALENDARIO EMOCIONAL */
function guardarEstado() {
  const fecha = document.getElementById("fecha").value;
  const estado = document.getElementById("estado").value;
  if (!fecha) return alert("Selecciona una fecha");
  const lista = document.getElementById("listaEstados");
  const item = document.createElement("li");
  item.textContent = `${fecha}: ${estado}`;
  item.style.color = estado === "feliz" ? "green" : estado === "tranquilo" ? "blue" : "red";
  lista.appendChild(item);
  localStorage.setItem(fecha, estado);
}

/* 💖 GRATITUD */
function guardarGratitud() {
  const texto = document.getElementById("agradecidoPor").value;
  const lista = document.getElementById("listaGratitud");
  if (!texto) return;
  const li = document.createElement("li");
  li.textContent = "💖 " + texto;
  lista.appendChild(li);
  document.getElementById("agradecidoPor").value = "";
}
