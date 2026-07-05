# Projet ISOC-CYBER — Plateforme de sensibilisation à la sécurité sur Internet

## Qui nous sommes

Nous sommes le **club ISOC ESP** : le club de l'École Supérieure Polytechnique (ESP, Dakar) rattaché au **chapitre sénégalais de l'Internet Society (ISOC Sénégal)**, présidé par le Professeur Ahmadou Bamba Mbacké (enseignant à l'ESP). D'autres clubs existent au sein du chapitre (ESMT, Thiès). L'Internet Society est une ONG mondiale qui œuvre pour un Internet ouvert, connecté, sécurisé et digne de confiance.

**Important pour le branding : on dit toujours « ISOC ESP », jamais « ISOC » tout court.**

## Le projet

Activité confiée par le chapitre ISOC Sénégal : **mettre en place une plateforme de sensibilisation sur la sécurité sur Internet**, accessible à tous. Concrètement :

1. **Une chaîne YouTube** avec des vidéos de sensibilisation « sans visage » : voix off + animations/visuels (style présentation animée), pas de personne à l'écran.
2. **Une plateforme web** (maquette pour l'instant dans `03-plateforme/`) mise à jour **après chaque sortie de vidéo YouTube** pour relayer le contenu.

## Décisions prises (ne pas re-débattre)

- **5 vidéos de lancement**, dans cet ordre de publication :
  1. `video-01-presentation-chaine` — Présentation de la chaîne ISOC ESP et du contenu à venir (~2 min)
  2. `video-02-phishing` — Phishing / arnaques par message
  3. `video-03-mots-de-passe` — Mots de passe & double authentification
  4. `video-04-mobile-money` — Arnaques mobile money (Wave / Orange Money)
  5. `video-05-reseaux-sociaux` — Vie privée sur les réseaux sociaux
- **Langue** : français uniquement, ton conversationnel, exemples locaux sénégalais (Wave, Orange Money, WhatsApp…).
- **Voix off** : mixte — chaque membre choisit voix humaine ou voix IA ; les deux méthodes sont documentées dans `01-guide-production/03-voix-off.md`.
- **Style** : inspiré de Cybermalveillance.gouv.fr et des animations type Avast/Proofpoint. Éviter absolument le rendu « généré par IA » (voix robotique, visuels stock génériques, texte pompeux).
- **Chaque vidéo est confiée à un membre différent** : chaque dossier `02-videos/video-NN-*/` doit rester autonome (BRIEF + script + storyboard suffisent pour produire la vidéo).
- **Plateforme** : maquette statique sans dépendance externe, pilotée par `03-plateforme/videos.js` (fichier JS et non JSON : `fetch()` échoue en `file://`, un `<script>` non). Évolution future possible vers GitHub Pages.
- **Outils** : 100 % gratuits (Canva, CapCut, Audacity, OBS, ElevenLabs quota gratuit) — public étudiant.

## Charte visuelle (résumé)

Voir `01-guide-production/04-charte-graphique.md`. Bleu ISOC dominant (#0072BC), marine foncé (#14274E), blanc, accent orange (#F58220) pour les alertes/danger. Polices : Poppins (titres) / Inter (texte). Format vidéo 1080p 16:9, durée cible 3–5 min (2 min pour la présentation). Intro/outro communes à toutes les vidéos.

## Structure du dossier

- `01-guide-production/` — guides outils, workflow, voix off, charte, publication YouTube
- `02-videos/` — un dossier autonome par vidéo (BRIEF.md, script.md, storyboard.md)
- `03-plateforme/` — maquette web (index.html + style.css + app.js + videos.js)
- `04-organisation/` — répartition des tâches entre membres, planning de publication

## Workflow après publication d'une vidéo

Quand une vidéo sort sur YouTube : utiliser le skill `maj-plateforme` → passe `status` de `"soon"` à `"published"` avec l'ID YouTube et la date dans `03-plateforme/videos.js`, puis vérifier le rendu de `index.html`.

## État d'avancement

- [x] Structure du projet, guides, scripts des 5 vidéos, maquette web (créés le 2026-07-05)
- [ ] Vidéo 01 produite et publiée
- [ ] Vidéo 02 produite et publiée
- [ ] Vidéo 03 produite et publiée
- [ ] Vidéo 04 produite et publiée
- [ ] Vidéo 05 produite et publiée
- [ ] Plateforme mise en ligne (GitHub Pages)

(Mettre à jour cette liste au fil du projet.)
