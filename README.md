# NeoWave

Thème Spicetify rétro néo-wave : fond bleu nuit, grille, horizon, scanlines et liserés néon. La police [Orbitron](https://fonts.google.com/specimen/Orbitron) (licence OFL, voir `assets/fonts/OFL.txt`) s’applique aux titres et à l’horloge. Le texte courant reste celui de Spotify.

## Palettes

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

## Extensions

| Fichier | Rôle |
| --- | --- |
| `neowave-palette.js` | Change les variables `--spice-*` |
| `neowave-queue.js` | Affiche les prochains titres déjà dans la file |
| `neowave-clock.js` | Heure dans la barre du haut |
| `neowave-history.js` | Titres lancés depuis l’ouverture, avec copie du texte |
| `neowave-tint.js` | Teinte l’horizon (`--neowave-horizon-a` et `--neowave-horizon-b`) d’après la pochette |
| `neowave-offers.js` | Ferme la fenêtre d’offre Premium dès qu’elle s’ouvre |

La file et l’historique affichent et copient. Ils ne relancent pas un titre et ne réordonnent pas la lecture.

## Installation

Le dépôt est lié dans `~/.config/spicetify/Themes/NeoWave`. Les extensions sont liées dans `~/.config/spicetify/Extensions/`. `overwrite_assets` est activé pour copier la police dans Spotify.

```bash
spicetify config current_theme NeoWave color_scheme SunsetDrive
spicetify config extensions neowave-palette.js neowave-queue.js neowave-clock.js neowave-history.js neowave-tint.js neowave-offers.js
spicetify config overwrite_assets 1
spicetify apply
```

Pour revenir au thème précédent :

```bash
spicetify config current_theme marketplace
spicetify config extensions ""
spicetify apply
```
