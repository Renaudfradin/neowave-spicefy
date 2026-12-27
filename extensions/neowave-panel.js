// NAME: NeoWave Panel
// AUTHOR: Renaud
// DESCRIPTION: Réduit la Bibliothèque et ferme la vue En cours de lecture au démarrage.

(function NeoWavePanel() {
  const HIDE_LABEL = /Masquer la vue|Hide now playing view|Masquer la file|Hide queue/i;
  const TOGGLE_LABEL = /Vue\s*En cours de lecture|Now playing view/i;
  const LIBRARY_COLLAPSE_LABEL =
    /Réduire la Bibliothèque|Collapse Your Library|Collapse library/i;
  const LAUNCH_SETTLE_MS = 2000;
  const bootAt = Date.now();
  let closedOnLaunch = false;
  let libraryCollapsedOnLaunch = false;
  let watching = false;
  let closedWidthLocked = false;
  let closedMeasureTimer = 0;
  let syncTimer = 0;

  function panel() {
    return document.querySelector(".Root__right-sidebar");
  }

  function isOpen() {
    return !!document.querySelector(".Root__right-sidebar-expanded");
  }

  function libraryHeader() {
    return document.querySelector(".main-yourLibraryX-header");
  }

  function isLibraryCollapsed() {
    return !!document.querySelector(".main-yourLibraryX-headerIsCollapsed");
  }

  function libraryCollapseButton() {
    return [...document.querySelectorAll(".Root__nav-bar button, .main-yourLibraryX-header button")].find(
      (button) => LIBRARY_COLLAPSE_LABEL.test(button.getAttribute("aria-label") || "")
    );
  }

  function syncWidth() {
    const host = panel();
    if (!host) return false;

    const view = host.querySelector(".main-nowPlayingView-container");
    const inline = view?.style?.width;
    if (inline) host.style.setProperty("--neowave-right-width", inline);

    if (!isOpen() && !closedWidthLocked) {
      clearTimeout(closedMeasureTimer);
      closedMeasureTimer = setTimeout(() => {
        const current = panel();
        if (!current || isOpen() || closedWidthLocked) return;
        const closed = Math.round(current.getBoundingClientRect().width);
        if (closed > 0 && closed < 80) {
          current.style.setProperty("--neowave-right-closed", `${closed}px`);
          closedWidthLocked = true;
        }
      }, 520);
    }
    return true;
  }

  function closeButton() {
    const buttons = [...document.querySelectorAll("button")];
    return (
      buttons.find((button) => HIDE_LABEL.test(button.getAttribute("aria-label") || "")) ||
      buttons.find((button) => TOGGLE_LABEL.test(button.getAttribute("aria-label") || ""))
    );
  }

  function closeOnLaunch() {
    if (closedOnLaunch) return true;
    if (!panel()) return false;
    if (!isOpen()) {
      closedOnLaunch = true;
      syncWidth();
      return true;
    }
    const button = closeButton();
    if (!button) return false;
    button.click();
    if (!isOpen()) {
      closedOnLaunch = true;
      syncWidth();
      return true;
    }
    return false;
  }

  function collapseLibraryOnLaunch() {
    if (libraryCollapsedOnLaunch) return true;
    if (!libraryHeader()) return false;

    if (!isLibraryCollapsed()) {
      const button = libraryCollapseButton();
      if (button) button.click();
    }

    if (Date.now() - bootAt >= LAUNCH_SETTLE_MS && isLibraryCollapsed()) {
      libraryCollapsedOnLaunch = true;
      return true;
    }
    return false;
  }

  function watch() {
    const host = panel();
    if (!host) return false;
    if (watching) return true;
    watching = true;
    const observer = new MutationObserver(() => {
      if (syncTimer) return;
      syncTimer = setTimeout(() => {
        syncTimer = 0;
        syncWidth();
      }, 80);
    });
    observer.observe(host, {
      attributes: true,
      subtree: true,
      childList: true,
      attributeFilter: ["class", "style"],
    });
    syncWidth();
    return true;
  }

  function boot() {
    const tick = () => {
      const readyClosed = closeOnLaunch();
      const readyLibrary = collapseLibraryOnLaunch();
      const readyWatch = watch();
      return readyClosed && readyLibrary && readyWatch;
    };

    if (tick()) return;
    const wait = setInterval(() => {
      if (tick()) clearInterval(wait);
    }, 200);
  }

  boot();
})();
