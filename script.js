const sound = document.querySelector("audio");

async function playSound() {
  try {
    await sound.play();
  } catch (error) {
    if (error.name !== "NotAllowedError") {
      console.warn("Не удалось воспроизвести звук", error);
    }
  }
}

// При запрете автозапуска повторяем попытку только до начала воспроизведения.
if (sound.paused && !sound.ended) {
  document.addEventListener("click", playSound);
  document.addEventListener("keydown", playSound);
  sound.addEventListener("playing", () => {
    document.removeEventListener("click", playSound);
    document.removeEventListener("keydown", playSound);
  }, { once: true });
  playSound();
}
