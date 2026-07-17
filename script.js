const radioPlayer = document.getElementById("radio-player");
const playButton = document.getElementById("play-button");
const volumeControl = document.getElementById("volume-control");
const playerMessage = document.getElementById("player-message");
const whatsappButton = document.getElementById("whatsapp-button");

/*
Más adelante reemplazaremos este valor con el enlace
real generado por el servidor de transmisión.
Ejemplo:
const streamUrl = "https://servidor.com/radio.mp3";
*/

const streamUrl = "";

let isPlaying = false;

radioPlayer.volume = Number(volumeControl.value);

playButton.addEventListener("click", async () => {
    if (!streamUrl) {
        playerMessage.textContent =
            "Todavía falta conectar el servidor de transmisión 24/7.";

        return;
    }

    if (!isPlaying) {
        try {
            radioPlayer.src = streamUrl;

            await radioPlayer.play();

            isPlaying = true;
            playButton.textContent = "⏸ Pausar radio";
            playerMessage.textContent = "Estás escuchando la radio en vivo.";
        } catch (error) {
            console.error("No se pudo reproducir la radio:", error);

            playerMessage.textContent =
                "No se pudo conectar con la señal. Intenta nuevamente.";
        }
    } else {
        radioPlayer.pause();

        isPlaying = false;
        playButton.textContent = "▶ Escuchar radio";
        playerMessage.textContent = "La reproducción está pausada.";
    }
});

volumeControl.addEventListener("input", () => {
    radioPlayer.volume = Number(volumeControl.value);
});

/*
Reemplaza 51999999999 con tu número de WhatsApp.
Debe incluir el código del país, pero sin el signo +.
*/

const whatsappNumber = "51999999999";

const whatsappMessage =
    encodeURIComponent("Hola, estoy escuchando Radio Online.");

whatsappButton.href =
    `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";