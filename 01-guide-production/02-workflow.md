# 🔄 Guide 2 — Le workflow complet (de A à Z)

> Suis ces étapes **dans l'ordre**. La règle d'or : **la voix d'abord, les visuels ensuite.** C'est beaucoup plus facile de caler des images sur une voix que l'inverse.

## Étape 0 — Lire ton dossier vidéo (30 min)

Dans `02-videos/video-NN-.../` tu as :
- `BRIEF.md` — l'objectif, la durée, les livrables, la checklist
- `script.md` — le texte **mot à mot** de la voix off
- `storyboard.md` — scène par scène : quoi montrer pendant chaque phrase

Lis les trois avant de commencer. Si quelque chose te semble faux ou peu naturel à dire, **propose une modification au groupe avant d'enregistrer** (pas après le montage !).

## Étape 1 — S'approprier le script (1 h)

1. Lis le script **à voix haute** 2–3 fois.
2. Chronomètre-toi : la durée doit correspondre à la cible du brief (~140 mots/minute en parlant naturellement).
3. Adapte les tournures qui ne sonnent pas comme TOI (garde le fond, change la forme). Le but : qu'on dirait que tu parles à un ami, pas que tu lis.
4. Note les mots où tu bloques et entraîne-toi dessus.

## Étape 2 — Produire la voix off (1–2 h)

Deux options, détaillées dans [03-voix-off.md](03-voix-off.md) :
- **Option A — ta voix** (recommandée) : enregistrement + nettoyage Audacity
- **Option B — voix IA** : ElevenLabs ou Canva, avec les règles anti-robot

Livrable : **un fichier audio propre** (WAV ou MP3), sans blancs inutiles, volume constant.

✅ **Point de contrôle :** fais écouter ta voix off à un autre membre AVANT de faire les visuels. Corriger l'audio maintenant coûte 10 min ; après le montage, ça coûte une soirée.

## Étape 3 — Créer les visuels (3–5 h)

1. Ouvre Canva → Présentation 16:9 → applique la charte ([04-charte-graphique.md](04-charte-graphique.md)).
2. Crée **une diapo par scène** du storyboard, dans l'ordre. Le storyboard te dit quoi mettre : texte à l'écran, illustration, mockup téléphone…
3. Ajoute les animations d'éléments indiquées (sobres : apparition, glissement).
4. Pour les scènes « capture d'écran » : enregistre-les avec OBS ou ton téléphone (voir guide 1, point 3).
5. Règle la **durée de chaque diapo** approximativement selon le storyboard (tu ajusteras finement au montage).
6. Exporte en MP4 1080p.

⚠️ Piège classique : trop de texte à l'écran. **Maximum ~10 mots par écran.** L'écran illustre, la voix explique.

## Étape 4 — Le montage (2–4 h)

Dans CapCut (ou Kdenlive) :
1. Pose la **voix off** sur la timeline en premier.
2. Ajoute le MP4 Canva et **découpe scène par scène** pour caler chaque scène sur sa phrase (le storyboard donne les correspondances).
3. Insère les captures d'écran aux bons endroits.
4. Ajoute l'**intro et l'outro communes** (voir charte, section « Intro/Outro »).
5. **Sous-titres automatiques** en français → relire et corriger chaque ligne.
6. Musique de fond discrète (YouTube Audio Library), volume ≈ -25 dB sous la voix.
7. Regarde la vidéo **en entier** une fois sans toucher à rien. Note ce qui cloche, corrige.
8. Exporte : MP4, 1080p, 30 fps.

## Étape 5 — Relecture croisée (30 min, par UN AUTRE membre)

Le membre relecteur vérifie :
- [ ] Aucune faute dans les textes à l'écran et les sous-titres
- [ ] Les conseils de sécurité sont exacts (en cas de doute → demander au groupe)
- [ ] Le son est constant, la musique ne couvre pas la voix
- [ ] L'intro/outro ISOC ESP sont présentes
- [ ] La durée est dans la cible du brief
- [ ] Ça ne « fait pas IA » : voix naturelle, visuels cohérents avec la charte

## Étape 6 — Publication (30 min)

Suis la checklist de [05-publication-youtube.md](05-publication-youtube.md) : titre, description, tags, miniature, écran de fin.

## Étape 7 — Mise à jour de la plateforme (10 min)

Après publication :
1. Copie le lien YouTube de la vidéo.
2. Dans `03-plateforme/videos.js`, passe ta vidéo de `"soon"` à `"published"` et renseigne `youtubeId` (la partie après `watch?v=` dans l'URL) et `date`.
3. Ouvre `03-plateforme/index.html` dans un navigateur et vérifie que ta vidéo apparaît bien.
4. (Avec Claude Code : le skill `/maj-plateforme` fait tout ça.)

---

## Budget temps total par vidéo

| Étape | Temps |
|---|---|
| Lecture + appropriation script | 1 h 30 |
| Voix off | 1–2 h |
| Visuels | 3–5 h |
| Montage | 2–4 h |
| Relecture + publication + plateforme | 1 h |
| **Total** | **≈ 9–13 h, étalées sur 1 à 2 semaines** |

C'est un vrai projet, pas une story Instagram 🙂 — mais tout est déjà écrit (script + storyboard), tu n'as « que » la production à faire.
