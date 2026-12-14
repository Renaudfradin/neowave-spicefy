// NAME: NeoWave Queue
// AUTHOR: Renaud
// DESCRIPTION: Affiche les prochains titres déjà présents dans la file.

(function NeoWaveQueue() {
  if (!Spicetify?.Player || !Spicetify?.Playbar || !Spicetify?.PopupModal) {
    setTimeout(NeoWaveQueue, 100);
    return;
  }

  const ICON = `<svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M1 3h14v1.6H1zm0 4.2h14v1.6H1zm0 4.2h9v1.6H1z"/></svg>`;

  function labelOf(track) {
    if (!track) return "";
    const meta = track.metadata || track.contextTrack?.metadata || {};
    const nested = track.contextTrack || track;
    const title = nested.name || meta.title || "";
    const artists = Array.isArray(nested.artists) ? nested.artists.map((artist) => artist?.name).filter(Boolean).join(", ") : "";
    const artist = artists || meta.artist_name || meta["artist_name:1"] || "";
    if (!title) return "";
    return artist ? `${artist} — ${title}` : title;
  }

  function upcoming() {
    const fromPlayer = Spicetify.Player.data?.nextItems;
    if (Array.isArray(fromPlayer) && fromPlayer.length) {
      return fromPlayer.slice(0, 12).map(labelOf).filter(Boolean);
    }

    const fromQueue = Spicetify.Queue?.nextTracks;
    if (!Array.isArray(fromQueue)) return [];
    return fromQueue
      .slice(0, 12)
      .map((item) => labelOf(item?.contextTrack || item))
      .filter((line) => line && !line.includes("spotify:delimiter"));
  }

  function showQueue() {
    const lines = upcoming();
    const panel = document.createElement("div");
    panel.className = "neowave-panel";

    if (!lines.length) {
      const empty = document.createElement("p");
      empty.textContent = "Aucun titre dans la file.";
      panel.append(empty);
    } else {
      const list = document.createElement("ol");
      for (const line of lines) {
        const item = document.createElement("li");
        item.textContent = line;
        list.append(item);
      }
      panel.append(list);
    }

    Spicetify.PopupModal.display({
      title: "File",
      content: panel,
    });
  }

  new Spicetify.Playbar.Button("File néon", ICON, showQueue);
})();
