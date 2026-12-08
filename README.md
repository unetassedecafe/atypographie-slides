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

## Thème

`rikiki/themes/atype.css` : dérivé du thème Siliceum (papier clair, Source Sans Pro
auto-hébergée), palette propre au projet : papier `#f5efe3`, encre `#17150f`,
magenta `#d81b7a`, sage `#5d786a`, jaune `#e3b505`. Fond clair pensé pour la
projection. Une slide se rethème localement via des tokens en `style="..."`
(exemples : slides 2 rouge et 27 fin).

## Vidéos

N'importe quelle cellule peut embarquer une vidéo (auto-fit) :

```html
<deck-grid cols="2" gap="3">
  <deck-cell plain><video controls src="assets/ma-video.mp4"></video></deck-cell>
  <deck-md>…</deck-md>
</deck-grid>
```

## Contenu (27 slides)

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
