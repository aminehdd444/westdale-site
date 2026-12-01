# Site Westdale Immigration

Site statique (HTML, CSS, JavaScript), sans compilation.

- `public/` : toutes les pages et les images du site
  - `index.html` accueil (chatbot + programmes), `services.html`, `tarifs.html`, `equipe.html`, `404.html`
  - `site.css` styles communs, `site.js` menu, pied de page et traductions communes
- `wrangler.jsonc` : configuration Cloudflare (ne pas renommer)

## Modifier un texte
Ouvrez le fichier dans GitHub, cliquez sur le crayon, modifiez le texte (en français ET en anglais), puis « Commit changes ».
Cloudflare remet le site à jour automatiquement en une ou deux minutes.

- Textes du chatbot : `public/index.html`, bloc `const CHAT`
- Questions fréquentes : `public/services.html`, bloc `const FAQ`
- Prix et liens de réservation : `public/tarifs.html`, bloc `const GROUPS`
- Lien de l'appel gratuit et du registre CICC : `public/site.js`, lignes `BOOK` et `CICC`
