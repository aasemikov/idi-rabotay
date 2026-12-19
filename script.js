const sound = document.querySelector("audio");
const enableSound = document.querySelector("button");

async function playSound() {
  try {
    await sound.play();
    enableSound.hidden = true;
  } catch (error) {
    if (error.name === "NotAllowedError") {
      enableSound.hidden = false;
    } else {
      console.warn("Не удалось воспроизвести звук", error);
    }
  }
}

enableSound.addEventListener("click", playSound);
window.addEventListener("load", playSound, { once: true });
