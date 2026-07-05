# 🛡️ ISOC ESP — Plateforme de sensibilisation à la sécurité sur Internet

Projet du **club ISOC ESP** (École Supérieure Polytechnique, Dakar), branche du **chapitre ISOC Sénégal**.

**Objectif :** rendre les bons réflexes de sécurité sur Internet accessibles à tous, à travers :
- 🎬 une **chaîne YouTube** avec des vidéos courtes, animées, sans visage (voix off + visuels) ;
- 🌐 une **plateforme web** qui relaie chaque vidéo publiée.

## 📁 Comment s'y retrouver

| Dossier | Contenu | Pour qui |
|---|---|---|
| [01-guide-production/](01-guide-production/) | Outils à utiliser, workflow de A à Z, voix off, charte graphique, publication YouTube | **Tout membre qui produit une vidéo — à lire en premier** |
| [02-videos/](02-videos/) | Un dossier **autonome** par vidéo : brief, script mot à mot, storyboard scène par scène | Le membre responsable de la vidéo |
| [03-plateforme/](03-plateforme/) | La maquette du site web (ouvrir `index.html` dans un navigateur) | Le·s responsable·s web |
| [04-organisation/](04-organisation/) | Qui fait quoi + calendrier de publication | Le bureau du club |

## 🚀 Démarrage rapide pour un membre

Tu as reçu la responsabilité d'une vidéo ? Voici ton parcours :

1. Lis les guides dans [01-guide-production/](01-guide-production/) (30 min de lecture, dans l'ordre des numéros).
2. Ouvre ton dossier dans [02-videos/](02-videos/) et lis le `BRIEF.md`.
3. Suis le `storyboard.md` scène par scène : chaque scène te dit **quoi afficher, quoi dire, combien de temps, avec quel outil**.
4. Le `script.md` contient le texte **mot à mot** de la voix off (à enregistrer toi-même ou à générer en IA — les deux méthodes sont dans le guide `03-voix-off.md`).
5. Avant de publier : fais relire ta vidéo par un autre membre + suis la checklist de `05-publication-youtube.md`.

## 🎬 Les 5 vidéos de lancement

| # | Vidéo | Durée cible | Statut |
|---|---|---|---|
| 1 | Présentation de la chaîne ISOC ESP | ~2 min | 🔧 À produire |
| 2 | Phishing : ne mords pas à l'hameçon | 3–4 min | 🔧 À produire |
| 3 | Mots de passe & double authentification | 3–4 min | 🔧 À produire |
| 4 | Arnaques mobile money (Wave / Orange Money) | 3–4 min | 🔧 À produire |
| 5 | Ta vie privée sur les réseaux sociaux | 3–4 min | 🔧 À produire |

## 🔄 Après chaque publication YouTube

1. Récupérer le lien de la vidéo publiée.
2. Mettre à jour [03-plateforme/videos.js](03-plateforme/videos.js) (passer la vidéo en `"published"` avec son ID YouTube).
3. Vérifier le rendu en ouvrant [03-plateforme/index.html](03-plateforme/index.html).

> 💡 Avec Claude Code : le skill `/maj-plateforme` fait cette mise à jour automatiquement.
