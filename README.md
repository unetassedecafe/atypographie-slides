# Atypographie : deck autonome (sans Canva)

Présentation de 20 min sur l'atypographie, en HTML/CSS/JS pur, autonome (aucune
connexion requise à l'ouverture : toutes les images sont dans `assets/`).

## Lancer

Ouvrir `index.html` dans un navigateur (double-clic suffit), ou servir le dossier :

```bash
cd atypographie-deck
python3 -m http.server 8000   # puis http://localhost:8000
```

## Contrôles

| Touche | Action |
|---|---|
| `→` `Espace` `PgDn` | slide suivante |
| `←` `PgUp` | slide précédente |
| `1`–`9` | aller à la slide N (1–9) |
| `Home` / `End` | première / dernière slide |
| `O` ou `Échap` | vue d'ensemble ( grille des 27 slides, cliquable ) |
| `N` | afficher/masquer les notes du présentateur (timings 0:00–20:00) |
| `F` | plein écran |
| clic gauche/droite de la fenêtre | précédent / suivant |
| swipe | navigation tactile |

L'URL reflète la slide (`index.html#/9`) : rechargeable, bookmarkable.

## Export PDF

Fichier → Imprimer (`Ctrl/Cmd+P`) : une slide par page, 16:9 (`@page 13.333in 7.5in`).

## Animations

Chaque slide s'ouvre en cascade (éléments qui montent les uns après les autres,
stickers en « pop » avec rotation conservée) ; le titre de la slide 1 tombe lettre
par lettre. Respecte `prefers-reduced-motion` (animations désactivées).

## Vidéos (clic = play/pause)

n'importe quelle slide peut embarquer une vidéo. Coller ce bloc dans une slide :

```html
<div class="vid-wrap sticker tilt-l" style="width:880px">
  <video class="vid" muted loop playsinline preload="metadata" poster="assets/aperçu.jpg">
    <source src="assets/ma-video.webm" type="video/webm">
    <source src="assets/ma-video.mp4" type="video/mp4">
  </video>
  <span class="vid-badge"></span>
  <span class="vid-hint mono">vidéo, clic : play/pause</span>
</div>
```

- clic sur la vidéo : play/pause (badge triangle + étiquette tant que la vidéo est en pause)
- quitter la slide : la vidéo est automatiquement mise en pause
- `muted loop playsinline` : lecture en boucle, plein écran sur mobile ; retirer
  `muted`/`loop` si besoin de son ou d'une lecture unique

## Style

Édition imprimée / brutaliste doux, pensée pour la projection (fond clair) :
papier crème `#f5efe3`, encre `#17150f`, magenta `#d81b7a`, jaune `#f2c230`,
grille 12 colonnes en filigrane, titres en capitales noires massives, images en
« stickers » (bordure + ombre dure + rotation), marquee sur la slide titre.
Stage fixe 1920×1080 scalé automatiquement à la fenêtre.

## Contenu (27 slides, mêmes notes que le deck Canva)

Titre · « Ne lisez pas ce texte » (slide rouge) · trop de bruit · pull not push ·
raisons d'exister (image Ad Creep) · avant-propos Zelda/Sennaar/Tunic · déchiffrage en 3 slides (brut, lignes, grille) · définition (image atype) · règle du jeu · frontière (codes : Dotsies, shorthand) ·
manifeste · 6 principes · 5 familles (images du
manuel) · galerie · ancêtres · le leurre (p. 183–184) · Vacua · variantes Vacua ·
Orbitale · lire Orbitale · texte→objet · méthode · pièges · ressources · fin.

## Assets (`assets/`)

- `manual-p*.png` : pages rendues du User Manual Atypography 1.0 (PDF 207 p.)
- `fam-*.jpg`, `decoy-*.jpg` : extraits recadrés du manuel (familles, leurre)
- `atype-*.jpg|png` : vignettes du site atypography.com
- `vacua-*.png`, `vacua-og.png` : galerie du repo github.com/qjoly/vacua + og:image
- `orbitale-og.png` : og:image de une-tasse-de-cafe.tngl.io/Orbital/
- `zelda-sheikah.png` : alphabet Sheikah (Wikimedia Commons)
- `logo-chat-kimi.svg` : logo Chat Kimi (slides Titre et Fin)
- `ad-creep.jpg` : visuel « Ad Creep » (slide Raisons)
- `dechiffre-*.png` : séquence de déchiffrage d'un texte atype (slides 7–9)
- `tunic-*.jpg` : captures du jeu Tunic (repo aryanpingle/Runic)
