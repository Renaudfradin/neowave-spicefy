// NAME: NeoWave History
// AUTHOR: Renaud
// DESCRIPTION: Liste les titres lancés depuis l'ouverture de Spotify.

(function NeoWaveHistory() {
  if (!Spicetify?.Player || !Spicetify?.Topbar || !Spicetify?.PopupModal) {
    setTimeout(NeoWaveHistory, 100);
    return;
  }

  const MAX = 50;
  const entries = [];
  const ICON = `<svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 1 0 5.6 9.8l-1.3-.8A5 5 0 1 1 8 3V4.6L5.2 2.8 8 1v.5z"/><path d="M7.3 5h1.3v3.1l2.2 1.3-.7 1.1L7.3 8.8z"/></svg>`;

  function labelOf(track) {
    if (!track) return "";
    const meta = track.metadata || {};
    const title = track.name || meta.title || "";
    const artists = Array.isArray(track.artists) ? track.artists.map((artist) => artist?.name).filter(Boolean).join(", ") : "";
    const artist = artists || meta.artist_name || "";
    if (!title) return "";
    return artist ? `${artist} — ${title}` : title;
  }

  function remember(track) {
    const label = labelOf(track);
    const uri = track?.uri || "";
    if (!label) return;
    const last = entries[entries.length - 1];
    if (last && last.uri === uri && uri) return;
    entries.push({ uri, label });
    if (entries.length > MAX) entries.shift();
  }

  async function copyList() {
    const text = entries.map((entry) => entry.label).join("\n");
    if (!text) {
      Spicetify.showNotification("Historique vide", true);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      Spicetify.showNotification("Historique copié");
    } catch {
      Spicetify.showNotification("Copie impossible", true);
    }
  }

  function showHistory() {
    const panel = document.createElement("div");
    panel.className = "neowave-panel";

    if (!entries.length) {
      const empty = document.createElement("p");
      empty.textContent = "Aucun titre depuis l'ouverture.";
      panel.append(empty);
    } else {
      const list = document.createElement("ol");
      for (let index = entries.length - 1; index >= 0; index -= 1) {
        const item = document.createElement("li");
        item.textContent = entries[index].label;
        list.append(item);
      }
      panel.append(list);
    }

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "neowave-copy";
    copy.textContent = "Copier";
    copy.addEventListener("click", copyList);
    panel.append(copy);

    Spicetify.PopupModal.display({
      title: "Session",
      content: panel,
      isLarge: entries.length > 12,
    });
  }

  remember(Spicetify.Player.data?.item);
  Spicetify.Player.addEventListener("songchange", (event) => {
    remember(event?.data?.item || Spicetify.Player.data?.item);
  });

  new Spicetify.Topbar.Button("Historique de session", ICON, showHistory, false, true);
})();
