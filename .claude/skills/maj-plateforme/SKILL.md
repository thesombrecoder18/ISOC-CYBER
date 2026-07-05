---
name: maj-plateforme
description: Met à jour la plateforme web après la publication d'une vidéo sur YouTube (passe la vidéo en "published" dans videos.js avec son lien) et vérifie le rendu. Utiliser dès qu'une vidéo ISOC ESP sort sur la chaîne.
---

# Mise à jour de la plateforme après publication

Une vidéo vient d'être publiée sur YouTube. On te donne normalement le lien YouTube (et éventuellement le numéro/nom de la vidéo). S'il manque le lien, demande-le.

## Étapes

1. **Extrais l'ID YouTube** du lien fourni :
   - `https://www.youtube.com/watch?v=XXXX` → `XXXX`
   - `https://youtu.be/XXXX` → `XXXX`
   - Ignore les paramètres supplémentaires (`&t=`, `?si=`...).

2. **Identifie la vidéo concernée** dans `03-plateforme/videos.js` (par numéro, titre ou en demandant). Mets à jour son entrée :
   - `status: "soon"` → `"published"`
   - `youtubeId: "XXXX"`
   - `date: "AAAA-MM-JJ"` (date du jour sauf indication contraire)

3. **Si c'est la première publication** : vérifie que `window.ISOC_CHAINE_URL` en bas de `videos.js` pointe vers la vraie URL de la chaîne ; sinon demande-la et corrige-la.

4. **Vérifie la syntaxe** : `node --check 03-plateforme/videos.js`.

5. **Vérifie le rendu** : ouvre `03-plateforme/index.html` (navigateur ou capture headless) et contrôle que :
   - la carte de la vidéo affiche la miniature YouTube, le badge vert « Publiée » et pointe vers le bon lien ;
   - la carte du hero affiche bien cette vidéo comme « Dernière vidéo ».

6. **Mets à jour le suivi** :
   - Dans `CLAUDE.md`, coche la ligne correspondante de « État d'avancement ».
   - Dans `README.md`, passe le statut de la vidéo de « 🔧 À produire » à « ✅ Publiée » dans le tableau.
   - Dans `04-organisation/planning.md`, note la date de publication réelle.

7. **Rappelle** à l'utilisateur les actions hors-repo de la checklist post-publication (`01-guide-production/05-publication-youtube.md`) : partage WhatsApp/LinkedIn, relais par le chapitre, réponses aux commentaires, écran de fin YouTube.
