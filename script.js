const main = document.querySelector("main");
const openButton = document.querySelector("#open");
const gift = document.querySelector("#gift");
const sound = document.querySelector("#gift-sound");

openButton.addEventListener("click", async () => {
  main.hidden = true;
  gift.hidden = false;
  gift.focus();
  sound.currentTime = 0;
  sound.play().catch(error => {
    if (error.name !== "AbortError") console.warn("Не удалось воспроизвести звук", error);
  });

  if (document.fullscreenEnabled) {
    try {
      await gift.requestFullscreen();
    } catch {
      // Если браузер отклонил запрос, картинка уже занимает всё окно.
    }
  }
});

function closeGift() {
  if (gift.hidden) return;
  sound.pause();
  if (document.fullscreenElement === gift) document.exitFullscreen();
  gift.hidden = true;
  main.hidden = false;
  openButton.focus();
}

gift.addEventListener("click", closeGift);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeGift();
});
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) closeGift();
});
