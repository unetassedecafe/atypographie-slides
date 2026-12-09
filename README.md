# Atypographie : deck Rikiki

Présentation de 20 min sur l'atypographie, construite avec le moteur
[rikiki](https://rikiki.tordu-jardin.fr) (`rikiki-deck@0.7.2`, Web Components Lit,
zéro build). Toutes les images sont dans `assets/`, le runtime est vendorisé dans
`rikiki/` : aucune connexion requise à l'ouverture.

## Lancer

Les modules ES ont besoin d'un serveur HTTP (pas de double-clic sur `index.html`) :

```bash
cd atypographie-deck
npx serve .            # ou python3 -m http.server 8000
# puis http://localhost:8000
```

En ligne : https://unetassedecafe.github.io/atypographie-slides/

Pour un fichier unique ouvrable depuis `file://` (USB, mail) :
`npm i -D rolldown && npx rikiki bundle index.html index.bundle.html`

## Contrôles (moteur rikiki)

| Touche | Action |
|---|---|
| `→` `↓` `Espace` `PgDn` | avancer (étape suivante, sinon slide suivante) |
| `←` `↑` `PgUp` | retour |
| `Home` / `End` | première / dernière slide |
| `O` | vue d'ensemble (grille cliquable) |
| `P` | mode présentateur (notes `<deck-notes>`, timer, slide suivante ; plein écran sur 2e écran) |
| `?` ou `H` | aide clavier |
| `B` / `W` | écran noir / blanc |
| clic / molette / swipe | navigation souris et tactile |
| `Ctrl+molette` / `+` `-` `0` | zoom sur la slide active |

L'URL reflète la slide (`index.html#9`, 1-based) : rechargeable, bookmarkable.

## Export PDF

Impression navigateur (Ctrl/Cmd+P) : une slide par page 16:9, fonds conservés,
chrome masqué, notes exclues. Ou en CLI : `npx rikiki export index.html --output deck.pdf`.

## Thèmes (deck principal + variantes de test)

- Deck principal : `rikiki/themes/atype.css` — papier clair, Unbounded en display, grille hairline,
  filet magenta 6px, cartes/figures en brutaliste doux (bordure 3px + ombre dure 12px).
  Fond clair pour la projection ; slides 2 (rouge) et 27 rethémées localement via `style="..."`.
- Variantes structurellement différentes dans `tests/` (mêmes 31 slides, autre peau) :
  - `tests/editorial.html` → `atype-editorial.css` : serif **Fraunces** italique, titres en minuscules,
    à plat (pas d'ombre, filets fins), marges larges, fond uni
  - `tests/poster.html` → `atype-poster.css` : fond jaune #f2c230, Unbounded 900 géant,
    bords 5px + ombres 16px, cartes inclinées en alternance, grille épaisse, images contrastées
  - `tests/noir.html` → `atype-noir.css` : style terminal, fond sombre, display en JetBrains Mono,
    scanlines, accent vert, images en niveaux de gris, à plat
- Polices auto-hébergées dans `rikiki/fonts/` : Unbounded (500/700/900), Fraunces (normal/italique),
  + Source Sans Pro / JetBrains Mono (thème siliceum).
- Pour régénérer une page de test après modif de `index.html` : changer le <link> du thème
  et préfixer les chemins de `../` (voir `tests/*.html`).

## Vidéos

N'importe quelle cellule peut embarquer une vidéo (auto-fit) :

```html
<deck-grid cols="2" gap="3">
  <deck-cell plain><video controls src="assets/ma-video.mp4"></video></deck-cell>
  <deck-md>…</deck-md>
</deck-grid>
```

## Contenu (31 slides : 27 contenus + 4 intertitres de chapitre)

Titre (logo Chat Kimi) · « Ne lisez pas ce texte » (slide rouge plein écran) ·
trop de bruit · pull not push · raisons d'exister (image Ad Creep) ·
avant-propos Zelda/Sennaar/Tunic · déchiffrage en 3 slides (brut, lignes, grille) ·
définition (image atype) · règle du jeu · frontière (codes : Dotsies, shorthand) ·
manifeste · 6 principes · 5 familles (images du manuel) · galerie · ancêtres ·
le leurre (p. 183–184) · Vacua · variantes Vacua · Orbitale · lire Orbitale ·
texte→objet · méthode · pièges · ressources · fin.

Les notes du présentateur (`<deck-notes>`, touche `P`) portent les timings 0:00–20:00.

## Assets (`assets/`)

- `manual-p*.png` : pages rendues du User Manual Atypography 1.0 (PDF 207 p.)
- `fam-*.jpg`, `decoy-*.jpg` : extraits recadrés du manuel (familles, leurre)
- `atype-*.jpg` : vignettes du site atypography.com
- `vacua-*.png`, `vacua-og.png` : galerie du repo github.com/qjoly/vacua + og:image
- `orbitale-og.png` : og:image de une-tasse-de-cafe.tngl.io/Orbital/
- `zelda-sheikah.png` : alphabet Sheikah (Wikimedia Commons)
- `sennaar-journal.jpg`, `tunic-trunic.jpg` : Chants of Sennaar, Tunic (renardien)
- `logo-chat-kimi.svg` : logo Chat Kimi (slides 1 et 27)
- `ad-creep.jpg` : visuel « Ad Creep » (slide Raisons)
- `dechiffre-*.png` : séquence de déchiffrage d'un texte atype (slides 7–9)

## Historique

- `archive/` : le premier deck 100 % HTML/CSS/JS maison (avant portage rikiki)
- `rikiki/` : runtime vendorisé (`rikiki-deck@0.7.2` · dist + vendor lit/marked +
  thèmes + fonts) ; ne pas modifier, écrasé à la mise à jour du moteur

Le PDF du User Manual 1.0 est dans le repo séparé
`unetassedecafe/atype-user-manual`.
