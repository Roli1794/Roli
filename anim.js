// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Disculapme por todo no soy perfecto pero intento ser mejor ", time: 15 },
  { text: "Quiero que crecer a tu lado", time: 18 },
  { text: "Te amoo", time: 27 },
  { text: "Amorsin", time: 32 },
  { text: "Todo lo que hago es por los 2 y por ti", time: 33 },
  { text: "Te amoo", time: 41 },
  { text: "Te amoo", time: 47 },
  { text: "Te amoo", time: 54 },
  { text: "Te amoo", time: 59 },
  { text: "Te amoo", time: 67 },
  { text: "Te amoo", time: 72 },
  { text: "todo te he explicado no quiero hacerte ningun daño", time: 78 },
  { text: "Te amoo", time: 83 },
  { text: "Te amoo", time: 91 },
  { text: "Te amoo", time: 97 },
  { text: "Te amoo", time: 104 },
  { text: "Te amoo", time: 108 },
  { text: "Te amoo", time: 144 },
  { text: "Te amoo", time: 148 },
  { text: "Te amoo", time: 153 },
  { text: "Te amoo", time: 158 },
  { text: "Te amoo", time: 164 },
  { text: "Te amoo", time: 169 },
  { text: "Te amoo", time: 176 },
  { text: "Te amoo", time: 183 },
  { text: "Te amoo", time: 188 },
  { text: "tu y yo una familia.", time: 140 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);
