# NeoWave

[Français](#français) · [English](#english)

Thème Spicetify rétro néo-wave : fond bleu nuit, grille, horizon, scanlines et liserés néon.  
Retro neo-wave Spicetify theme: night-blue backdrop, grid, horizon, scanlines, and neon edges.

## Captures / Screenshots

### Accueil · Home — SunsetDrive

![Accueil NeoWave, palette SunsetDrive](screenshots/accueil-sunset.png)

### Playlist — SunsetDrive

![Playlist NeoWave, palette SunsetDrive](screenshots/playlist-sunset.png)

### Palettes

![Playlist NeoWave, palette MidnightGrid](screenshots/playlist-midnight.png)

![Playlist NeoWave, palette VHSPink](screenshots/playlist-vhs.png)

## Français

La police [Orbitron](https://fonts.google.com/specimen/Orbitron) (licence OFL, voir `assets/fonts/OFL.txt`) s’applique aux titres et à l’horloge. Le texte courant reste celui de Spotify.

### Palettes

Définies dans `color.ini` :

- **SunsetDrive** — marine, magenta, orange
- **MidnightGrid** — noir-bleu, cyan
- **VHSPink** — violet, rose

Le bouton Palette dans la barre du haut enchaîne les trois sans relancer Spotify. Le choix est mémorisé.

Pour fixer une palette au démarrage, avant que l’extension ne la remplace :

```bash
spicetify config color_scheme MidnightGrid
spicetify apply
```

### Extensions

| Fichier | Rôle |
| --- | --- |
| `three.min.js` | Bibliothèque three.js utilisée par le fond animé |
| `neowave-stage.js` | Ciel, soleil, montagnes et grille derrière Spotify |
| `neowave-palette.js` | Change les variables `--spice-*` |
| `neowave-queue.js` | Affiche les prochains titres déjà dans la file |
| `neowave-clock.js` | Heure dans la barre du haut |
| `neowave-history.js` | Titres lancés depuis l’ouverture, avec copie du texte |
| `neowave-tint.js` | Teinte l’horizon (`--neowave-horizon-a` et `--neowave-horizon-b`) d’après la pochette |
| `neowave-offers.js` | Ferme la fenêtre d’offre Premium dès qu’elle s’ouvre |
| `neowave-panel.js` | Réduit la Bibliothèque et ferme la vue En cours de lecture au démarrage |

La file et l’historique affichent et copient. Ils ne relancent pas un titre et ne réordonnent pas la lecture.

### Installation depuis le Marketplace

1. Ouvre Spotify, puis **Marketplace** → **Themes**.
2. Cherche **NeoWave** (trie par Newest si le thème vient d’être publié).
3. Installe-le, puis redémarre Spotify pour charger les scripts.

### Installation locale

Le dépôt est lié dans `~/.config/spicetify/Themes/NeoWave`. Les extensions sont liées dans `~/.config/spicetify/Extensions/`. `overwrite_assets` est activé pour copier la police dans Spotify.

```bash
spicetify config current_theme NeoWave color_scheme SunsetDrive
spicetify config extensions three.min.js neowave-stage.js neowave-palette.js neowave-queue.js neowave-clock.js neowave-history.js neowave-tint.js neowave-offers.js neowave-panel.js
spicetify config overwrite_assets 1
spicetify apply
```

Pour revenir au thème précédent :

```bash
spicetify config current_theme marketplace
spicetify config extensions ""
spicetify apply
```

## English

The [Orbitron](https://fonts.google.com/specimen/Orbitron) typeface (OFL license, see `assets/fonts/OFL.txt`) is used for titles and the clock. Body text stays Spotify’s own.

### Palettes

Defined in `color.ini`:

- **SunsetDrive** — navy, magenta, orange
- **MidnightGrid** — blue-black, cyan
- **VHSPink** — purple, pink

The Palette button in the top bar cycles through the three schemes without restarting Spotify. The choice is remembered.

To lock a palette at startup, before the extension replaces it:

```bash
spicetify config color_scheme MidnightGrid
spicetify apply
```

### Extensions

| File | Role |
| --- | --- |
| `three.min.js` | three.js library used by the animated backdrop |
| `neowave-stage.js` | Sky, sun, mountains, and grid behind Spotify |
| `neowave-palette.js` | Switches the `--spice-*` variables |
| `neowave-queue.js` | Shows the next tracks already in the queue |
| `neowave-clock.js` | Clock in the top bar |
| `neowave-history.js` | Tracks played since launch, with copy-to-clipboard |
| `neowave-tint.js` | Tints the horizon (`--neowave-horizon-a` and `--neowave-horizon-b`) from the cover art |
| `neowave-offers.js` | Closes the Premium offer dialog as soon as it opens |
| `neowave-panel.js` | Collapses the Library and closes the Now Playing view at startup |

The queue and history views display and copy. They do not start a track or reorder playback.

### Install from Marketplace

1. Open Spotify, then **Marketplace** → **Themes**.
2. Search for **NeoWave** (sort by Newest if the theme was just published).
3. Install it, then restart Spotify so the scripts load.

### Local install

The repository is linked at `~/.config/spicetify/Themes/NeoWave`. Extensions are linked in `~/.config/spicetify/Extensions/`. `overwrite_assets` is enabled so the font is copied into Spotify.

```bash
spicetify config current_theme NeoWave color_scheme SunsetDrive
spicetify config extensions three.min.js neowave-stage.js neowave-palette.js neowave-queue.js neowave-clock.js neowave-history.js neowave-tint.js neowave-offers.js neowave-panel.js
spicetify config overwrite_assets 1
spicetify apply
```

To restore the previous theme:

```bash
spicetify config current_theme marketplace
spicetify config extensions ""
spicetify apply
```
