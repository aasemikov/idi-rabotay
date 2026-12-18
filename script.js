const main = document.querySelector("main");
const openButton = document.querySelector("#open");
const gift = document.querySelector("#gift");

openButton.addEventListener("click", async () => {
  main.hidden = true;
  gift.hidden = false;
  gift.focus();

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
