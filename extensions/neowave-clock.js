// NAME: NeoWave Clock
// AUTHOR: Renaud
// DESCRIPTION: Affiche l'heure dans la barre du haut.

(function NeoWaveClock() {
  if (!Spicetify?.Player) {
    setTimeout(NeoWaveClock, 100);
    return;
  }

  const clock = document.createElement("span");
  clock.className = "neowave-clock";
  clock.setAttribute("aria-hidden", "true");

  function paint() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    clock.textContent = `${hours}:${minutes}`;
  }

  function mount() {
    const host = document.querySelector(".main-actionButtons, .main-globalNav-contentRight");
    if (!host) return false;
    if (clock.parentElement !== host) host.prepend(clock);
    return true;
  }

  function tick() {
    paint();
    mount();
    const delay = 60000 - (Date.now() % 60000) + 50;
    setTimeout(tick, delay);
  }

  paint();
  if (!mount()) {
    const wait = setInterval(() => {
      if (mount()) clearInterval(wait);
    }, 300);
    setTimeout(() => clearInterval(wait), 15000);
  }

  Spicetify.Player.addEventListener("appchange", mount);
  tick();
})();
