const sound = document.querySelector("audio");

async function playSound(retryAfterLoad = false) {
  if (!sound.paused || sound.ended) return;

  try {
    await sound.play();
  } catch (error) {
    if (error.name !== "NotAllowedError") {
      console.warn("Не удалось воспроизвести звук", error);
      return;
    }
    if (!retryAfterLoad) return;

    // Браузер может сообщить о блокировке уже после события load.
    if (document.readyState === "complete") {
      retry();
    } else {
      window.addEventListener("load", retry, { once: true });
    }
  }
}

function retry() {
  playSound();
}

if (sound.paused && !sound.ended) {
  document.addEventListener("click", retry);
  document.addEventListener("keydown", retry);
  sound.addEventListener("playing", () => {
    window.removeEventListener("load", retry);
    document.removeEventListener("click", retry);
    document.removeEventListener("keydown", retry);
  }, { once: true });
  playSound(true);
}
