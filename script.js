const player = document.querySelector("#work-player");
const activeTitle = document.querySelector("#active-title");
const cards = Array.from(document.querySelectorAll(".work-card"));

function playWork(card) {
  const src = card.dataset.src;
  const title = card.dataset.title;

  if (!player || !src || !title) {
    return;
  }

  cards.forEach((item) => {
    item.classList.toggle("is-active", item === card);
  });

  if (activeTitle) {
    activeTitle.textContent = title;
  }

  if (player.getAttribute("src") !== src) {
    player.setAttribute("src", src);
    player.load();
  }

  void player.play().catch(() => {
    // Some browsers still require the user to press play in the native controls.
  });
}

cards.forEach((card) => {
  card.addEventListener("click", () => playWork(card));
});
