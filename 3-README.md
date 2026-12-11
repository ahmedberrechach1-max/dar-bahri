# Site vitrine — modèle "restaurant" (démo)

Page unique, prête pour GitHub Pages. Tout le contenu vient d'un seul fichier : **`config.js`**.

## Dupliquer pour un autre commerce

1. Sur GitHub : **Use this template** / *Fork*, ou nouveau dépôt + copier les 3 éléments (`index.html`, `config.js`, images).
2. Ouvrir `config.js` et changer uniquement les valeurs :
   - `brand` — nom du commerce
   - `phone` — numéro affiché, numéro `tel:` (format international `+212…`) et numéro WhatsApp (`212…`, sans `+` ni `0`)
   - `address` — adresse + `mapQuery` (ce qui est cherché sur Google Maps)
   - `hours` — jours et horaires
   - `hero` — photo principale, titre, phrase d'accroche
   - `features` — les 3 points forts
   - `menu` — catégories, plats, prix, descriptions
   - `gallery` — photos et légendes
   - `cta`, `footer`, `meta` — textes de bas de page et référencement
3. Remplacer les images (mêmes noms de fichiers, ou changer les noms dans `config.js`) :
   `hero.jpg` (16:9, ~1600px), puis les photos de la galerie (~1000px, 4:3).
4. GitHub → Settings → Pages → Source : *Deploy from a branch* → `main` / `/ (root)` → Save.
   Le site sort sur `https://<compte>.github.io/<dépôt>/`.

Chaque texte s'écrit sous la forme `["بالعربية", "français"]` ; le bouton en haut de page bascule entre les deux.
