// NAME: NeoWave Offers
// AUTHOR: Renaud
// DESCRIPTION: Ferme la fenêtre d'offre Premium dès qu'elle s'ouvre.

(function NeoWaveOffers() {
  const LABEL = "In-App Message Modal";

  function dismiss(dialog) {
    const propKey = Object.keys(dialog).find((key) => key.startsWith("__reactProps"));
    const onKeyDown = propKey && dialog[propKey]?.onKeyDown;
    if (typeof onKeyDown !== "function") return false;
    onKeyDown({
      code: "Escape",
      key: "Escape",
      keyCode: 27,
      stopPropagation() {},
      preventDefault() {},
    });
    return true;
  }

  function close(dialog) {
    if (dismiss(dialog)) return;
    requestAnimationFrame(() => dismiss(dialog));
  }

  function sweep(nodes) {
    for (const node of nodes) {
      if (!(node instanceof Element)) continue;
      if (node.getAttribute("aria-label") === LABEL) {
        close(node);
        continue;
      }
      const dialog = node.querySelector?.(`[aria-label="${LABEL}"]`);
      if (dialog) close(dialog);
    }
  }

  sweep(document.querySelectorAll(`[aria-label="${LABEL}"]`));

  const pending = [];
  let flushTimer = 0;

  function flush() {
    flushTimer = 0;
    const nodes = pending.splice(0, pending.length);
    sweep(nodes);
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) pending.push(node);
    }
    if (!flushTimer) flushTimer = setTimeout(flush, 50);
  });
  observer.observe(document.body || document.documentElement, { childList: true, subtree: true });
})();
