// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Feliz navidad", time: 15 },
  { text: "Espero la estés pasando bien", time: 20 },
  { text: "No sabia que regaalar asi que hice esto", time: 25 },
  { text: "Pasala bien,espero todo te salga bien", time: 29 },
  { text: "Ten más confianza en tí misma", time: 34 },
  { text: "Yo creo en tí", time: 39 },
  { text: "Y sé que puedes lograrlo", time: 44 },
  { text: "Es cosa que te esfuerces", time: 49 },
  { text: "Aunque no sea de gran ayuda la mayoría del tiempo", time: 59 },
  { text: "Yo seguiré ahí apoyandote", time: 64 },
  { text: "Y ya me quedé sin ideas wa", time: 69 },
  { text: "Es todo, pasala bien y cuidate", time: 74 },
  { text: "Se te quiere mucho", time: 79 },
  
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