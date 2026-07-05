---
name: nouvelle-video
description: Crée un dossier vidéo complet (BRIEF + script + storyboard) pour un nouveau sujet de sensibilisation, en suivant le gabarit et la charte ISOC ESP. Utiliser quand le club décide de produire une nouvelle vidéo après la série de lancement.
---

# Nouvelle vidéo ISOC ESP

Tu vas créer un dossier vidéo complet et **autonome** pour le sujet donné en argument (ex. `/nouvelle-video wifi public` ou `/nouvelle-video arnaques aux faux emplois`). Si aucun sujet n'est donné, demande-le.

## Étapes

1. **Lis d'abord** pour t'imprégner du format et du ton :
   - `CLAUDE.md` (contexte et décisions du projet)
   - `01-guide-production/04-charte-graphique.md` (charte visuelle)
   - Un dossier existant en entier comme modèle : `02-videos/video-02-phishing/` (BRIEF.md, script.md, storyboard.md)

2. **Détermine le numéro** : le prochain `NN` disponible dans `02-videos/` (ex. s'il existe video-05, créer video-06).

3. **Crée** `02-videos/video-NN-<slug-du-sujet>/` avec les trois fichiers, en respectant scrupuleusement le format des dossiers existants :
   - `BRIEF.md` — responsable/deadline à remplir, durée cible, objectif, message clé, ce dont le membre a besoin, livrables, proposition de titre + tags, **section « Points d'exactitude à respecter »** (les pièges factuels du sujet — fais des recherches web si nécessaire pour être exact), checklist finale.
   - `script.md` — speech **mot à mot en français**, ~560 mots pour 4 min (≈140 mots/min), ton conversationnel, exemples locaux sénégalais, indications de ton entre *[crochets]*, structure : accroche → explication → conseils numérotés → conclusion avec le CTA « abonne-toi, partage » et « à très vite sur ISOC ESP ». Terminer par des « Notes pour la voix ».
   - `storyboard.md` — tableau scène par scène : # / durée / réplique (résumé) / à l'écran / texte à l'écran / outil-astuce. Inclure INTRO COMMUNE (scène 0) et OUTRO COMMUNE (dernière scène). Code couleur charte : orange = danger, vert = solution. Terminer par des « Notes de montage » avec les chapitres YouTube.

4. **Règles de fond** :
   - Conseils de sécurité **exacts et à jour** (pas de conseils obsolètes type « changez vos mots de passe tous les mois »).
   - Ton jamais culpabilisant ni moralisateur ; toujours pro-Internet (valeurs ISOC).
   - Max ~10 mots de texte par écran dans le storyboard.
   - Jamais de vrais logos/numéros dans les maquettes de faux messages.

5. **Ajoute l'entrée** de la nouvelle vidéo dans `03-plateforme/videos.js` avec `status: "soon"`, et une ligne dans le tableau des vidéos du `README.md`.

6. **Propose** au passage une mise à jour de `04-organisation/planning.md` (nouvelle ligne de calendrier).
