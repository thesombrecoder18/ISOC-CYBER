---
name: revue-script
description: Relit un script de vidéo ISOC ESP avant enregistrement - naturel à l'oral, durée estimée, exactitude des conseils de sécurité, cohérence avec la charte et le storyboard. Utiliser avant qu'un membre enregistre sa voix off, ou après une modification de script.
---

# Revue de script vidéo

On te donne un script à relire (un fichier `02-videos/video-NN-*/script.md`, éventuellement modifié par un membre). Produis une revue structurée, puis propose les corrections.

## Grille de relecture

1. **Durée** : compte les mots du speech (hors indications *[crochets]* et notes). Estime la durée à ~140 mots/min et compare à la durée cible du `BRIEF.md` du même dossier. Signale un écart de plus de ±20 %.

2. **Naturel à l'oral** : repère les phrases qui « sentent l'écrit » (subordonnées longues, mots savants, tournures administratives) et propose des reformulations orales. Test : la phrase se dit-elle d'un seul souffle ? Le ton doit rester conversationnel sénégalais, jamais pompeux ni « rendu IA ».

3. **Exactitude sécurité** : vérifie chaque affirmation technique. Points de vigilance connus du projet (voir aussi la section « Points d'exactitude » du BRIEF) :
   - HTTPS/cadenas ≠ site légitime
   - Force d'un mot de passe = longueur avant complexité ; pas de rotation systématique des mots de passe
   - 2FA : appli d'authentification > SMS > rien
   - Aucun opérateur/banque ne demande un code par téléphone
   - Vérification d'un solde = dans l'appli officielle, jamais sur la foi d'un SMS
   En cas de doute sur un fait, fais une recherche web plutôt que de deviner.

4. **Ton et valeurs** : jamais culpabilisant pour les victimes, jamais « quittez Internet » (valeurs ISOC : un Internet ouvert ET sûr), exemples locaux crédibles, pas d'affirmations diffamatoires envers des entreprises réelles.

5. **Structure** : accroche dans les 15 premières secondes, conseils numérotés et repris dans un récap final, CTA de fin (« abonne-toi, partage », « à très vite sur ISOC ESP »), présence des indications de ton et des « Notes pour la voix ».

6. **Cohérence avec le storyboard** : si `storyboard.md` existe dans le dossier, vérifie que chaque scène correspond toujours à une réplique du script (pas de scène orpheline ni de passage sans visuel après modification).

## Restitution

- Verdict d'ensemble en une phrase (prêt à enregistrer / corrections mineures / à retravailler).
- Liste des problèmes par gravité (exactitude d'abord, puis naturel, puis détails), chacun avec la correction proposée.
- Applique les corrections directement dans le fichier **si l'utilisateur le demande** ; sinon, propose-les seulement.
