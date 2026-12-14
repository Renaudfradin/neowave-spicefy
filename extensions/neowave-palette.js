// NAME: NeoWave Palette
// AUTHOR: Renaud
// DESCRIPTION: Enchaîne les palettes NeoWave sans relancer Spotify.

(function NeoWavePalette() {
  if (!Spicetify?.Topbar || !Spicetify?.LocalStorage) {
    setTimeout(NeoWavePalette, 100);
    return;
  }

  const STORAGE_KEY = "neowave:palette";
  const ORDER = ["SunsetDrive", "MidnightGrid", "VHSPink"];
  const SCHEMES = {
    SunsetDrive: {
      text: "F7E7FF",
      subtext: "C9A6D8",
      main: "0B0620",
      "main-elevated": "140A2E",
      highlight: "2A1248",
      "highlight-elevated": "3A1860",
      sidebar: "070414",
      player: "070414",
      card: "1A0B32",
      shadow: "000000",
      "selected-row": "FF2BD6",
      button: "FF2BD6",
      "button-active": "2DE2E6",
      "button-disabled": "5A3A68",
      "tab-active": "FF6B2B",
      notification: "2DE2E6",
      "notification-error": "FF4D6A",
      misc: "FF6B2B",
    },
    MidnightGrid: {
      text: "E8FBFF",
      subtext: "8FCBD6",
      main: "041018",
      "main-elevated": "071820",
      highlight: "0C2A36",
      "highlight-elevated": "123848",
      sidebar: "02080E",
      player: "02080E",
      card: "0A1C26",
      shadow: "000000",
      "selected-row": "2DE2E6",
      button: "2DE2E6",
      "button-active": "7AF0FF",
      "button-disabled": "1E4A56",
      "tab-active": "2DE2E6",
      notification: "2DE2E6",
      "notification-error": "FF4D6A",
      misc: "7AF0FF",
    },
    VHSPink: {
      text: "FFE6F4",
      subtext: "E7A8C8",
      main: "140414",
      "main-elevated": "1E0820",
      highlight: "3A1038",
      "highlight-elevated": "521450",
      sidebar: "0C020E",
      player: "0C020E",
      card: "240818",
      shadow: "000000",
      "selected-row": "FF4D9A",
      button: "FF4D9A",
      "button-active": "C77DFF",
      "button-disabled": "6A3058",
      "tab-active": "FF4D9A",
      notification: "C77DFF",
      "notification-error": "FF3355",
      misc: "C77DFF",
    },
  };

  const ICON = `<svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="5" cy="8" r="3"/><circle cx="11" cy="5" r="2.2" opacity="0.75"/><circle cx="11" cy="11" r="2.2" opacity="0.5"/></svg>`;

  function hexToRgb(hex) {
    const value = parseInt(hex, 16);
    const red = (value >> 16) & 255;
    const green = (value >> 8) & 255;
    const blue = value & 255;
    return `${red},${green},${blue}`;
  }

  function currentName() {
    const saved = Spicetify.LocalStorage.get(STORAGE_KEY);
    return SCHEMES[saved] ? saved : "SunsetDrive";
  }

  function applyScheme(name) {
    const colors = SCHEMES[name];
    const root = document.documentElement;
    for (const [key, hex] of Object.entries(colors)) {
      root.style.setProperty(`--spice-${key}`, `#${hex}`);
      root.style.setProperty(`--spice-rgb-${key}`, hexToRgb(hex));
    }
    Spicetify.LocalStorage.set(STORAGE_KEY, name);
    if (button) button.label = `Palette ${name}`;
  }

  function nextScheme() {
    const index = ORDER.indexOf(currentName());
    const name = ORDER[(index + 1) % ORDER.length];
    applyScheme(name);
    Spicetify.showNotification(name);
  }

  const button = new Spicetify.Topbar.Button("Palette SunsetDrive", ICON, nextScheme, false, true);
  applyScheme(currentName());
})();
