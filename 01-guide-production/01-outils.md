# 🧰 Guide 1 — Les outils (tous gratuits)

> Objectif : produire des vidéos « sans visage » de qualité (voix off + animations) avec **zéro budget**, sur PC ou téléphone.

## Vue d'ensemble de la chaîne de production

```
Script (déjà écrit)  →  Voix off  →  Visuels/animations  →  Montage  →  Miniature  →  YouTube
                        (Audacity      (Canva /               (CapCut)     (Canva)
                         ou IA)         PowerPoint / OBS)
```

## 1. Canva — l'outil principal pour les visuels 🎨

**Site :** https://www.canva.com (compte gratuit avec l'email de l'école ; l'offre « Canva pour l'éducation » débloque même des fonctions Pro)

**Pourquoi lui :** c'est l'outil qui donne le rendu « présentation animée propre » qu'on vise, sans compétence en motion design.

**Ce qu'on fait avec :**
- Créer une **présentation 1920×1080** (chercher « Présentation (16:9) »)
- Une **diapo = une scène** du storyboard
- Utiliser les **animations d'éléments** (clic droit sur un élément → Animer : apparition, glissement, machine à écrire…)
- Insérer des **mockups de téléphone** (chercher « phone mockup » dans Éléments) pour montrer des faux SMS/WhatsApp
- Les **transitions entre diapos** (Dissoudre, Glisser — rester sobre)
- **Exporter : Partager → Télécharger → MP4 Vidéo**

**Astuce anti-rendu-IA :** ne pas prendre le premier template venu. Partir d'une page blanche avec NOTRE charte (couleurs + polices du guide 4) et construire des écrans simples : gros texte, une illustration, c'est tout.

## 2. PowerPoint / LibreOffice Impress — l'alternative 🖥️

Si un membre est plus à l'aise avec PowerPoint : mêmes principes (1 diapo = 1 scène, animations, transitions), puis **Fichier → Exporter → Créer une vidéo** (choisir 1080p et le minutage des diapos). LibreOffice Impress (gratuit, déjà sur Linux) peut faire l'affaire aussi, avec un export moins direct (enregistrer le diaporama avec OBS, voir point 3).

## 3. OBS Studio — capturer un écran 📹

**Site :** https://obsproject.com (Windows/Mac/Linux, libre et gratuit)

**Quand :** pour montrer une vraie manipulation — activer la double authentification, régler la confidentialité d'un compte, montrer un vrai (faux) email de phishing dans une boîte mail.

**Réglages de base :**
1. Paramètres → Sortie → format d'enregistrement MP4 (ou MKV puis remux), 1080p, 30 fps
2. Sources → « Capture d'écran » (tout l'écran) ou « Capture de fenêtre » (une seule appli)
3. Bouton « Commencer l'enregistrement », faire la manipulation **lentement**, arrêter
4. ⚠️ Avant d'enregistrer : masquer ses infos perso (email, nom, notifications — activer Ne pas déranger)

**Pour l'écran d'un téléphone :** Android et iOS ont un enregistreur d'écran intégré (panneau des raccourcis → « Enregistrement d'écran »). Transférer le fichier sur PC ensuite.

## 4. Audacity — enregistrer et nettoyer la voix 🎙️

**Site :** https://www.audacityteam.org (libre et gratuit)

Voir le détail dans [03-voix-off.md](03-voix-off.md). En résumé : on enregistre (au micro PC, casque, ou même au téléphone avec une appli dictaphone), puis Audacity sert à couper les erreurs, réduire le bruit de fond et normaliser le volume. Export en WAV ou MP3 320 kbps.

## 5. ElevenLabs / voix Canva — la voix IA (option) 🤖

Voir [03-voix-off.md](03-voix-off.md) pour la méthode et surtout les **règles anti-voix-robotique**. Quota gratuit ElevenLabs : ~10 min/mois — suffisant pour une vidéo si le script est prêt et qu'on ne régénère pas 15 fois.

## 6. CapCut — le montage final ✂️

**Site :** https://www.capcut.com (PC Windows/web/mobile, gratuit)
**Alternative Linux :** Kdenlive (https://kdenlive.org, libre) — mêmes étapes.

**Ce qu'on fait avec :**
1. Importer : le MP4 exporté de Canva + le fichier voix + les captures OBS
2. Poser la **voix sur la piste audio**, puis caler les visuels dessus (couper/allonger chaque scène pour qu'elle colle à la phrase correspondante)
3. **Sous-titres automatiques** (CapCut : Texte → Sous-titres auto → français) — **obligatoire** : beaucoup de gens regardent sans le son. Relire et corriger les fautes de transcription !
4. Musique de fond **à -25 dB environ** (très discrète, jamais par-dessus la voix)
5. Exporter : 1080p, 30 fps, MP4

⚠️ **CapCut :** ne pas utiliser les modèles « tendance » avec effets flashy — on garde le style sobre de la charte. Et désactiver l'ajout du watermark de fin s'il apparaît.

## 7. Musique et sons libres de droits 🎵

- **YouTube Audio Library** (dans YouTube Studio → Bibliothèque audio) : gratuit, aucun risque de réclamation de droits. Chercher des morceaux « Ambient / Calm » ou « Corporate ».
- Petits effets sonores (notification, « whoosh ») : la même bibliothèque, onglet Effets sonores. En mettre **peu**.

## 8. Miniatures YouTube 🖼️

Canva → « Miniature YouTube » (1280×720). Modèle commun défini dans [04-charte-graphique.md](04-charte-graphique.md) : même structure pour toutes les vidéos = identité de chaîne reconnaissable.

---

## Récap : qui installe quoi ?

| Besoin | Outil | Où |
|---|---|---|
| Visuels/animations | Canva | Navigateur |
| Alternative visuels | PowerPoint / Impress | PC |
| Capture d'écran PC | OBS Studio | PC |
| Capture écran téléphone | Enregistreur intégré | Téléphone |
| Enregistrement + nettoyage voix | Audacity | PC |
| Voix IA (option) | ElevenLabs / Canva | Navigateur |
| Montage | CapCut (ou Kdenlive sur Linux) | PC / téléphone |
| Musique | YouTube Audio Library | Navigateur |
| Miniature | Canva | Navigateur |

➡️ Étape suivante : [02-workflow.md](02-workflow.md) — le déroulé complet de A à Z.
