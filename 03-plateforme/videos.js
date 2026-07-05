/* ============================================================
   ISOC ESP - Données des vidéos
   C'EST LE SEUL FICHIER À MODIFIER après une publication YouTube.

   Pour publier une vidéo :
   1. status : "soon"  ->  "published"
   2. youtubeId : la partie après "watch?v=" dans l'URL YouTube
      (ex. https://www.youtube.com/watch?v=AbC123xYz -> "AbC123xYz")
   3. date : date de publication au format "AAAA-MM-JJ"
   Puis ouvrir index.html pour vérifier le rendu.
   ============================================================ */

window.ISOC_VIDEOS = [
  {
    numero: 1,
    titre: "Bienvenue sur ISOC ESP",
    theme: "Lancement",
    resume: "Qui nous sommes, pourquoi cette chaîne existe, et ce que tu vas y apprendre.",
    duree: "2 min",
    status: "soon",
    youtubeId: "",
    date: ""
  },
  {
    numero: 2,
    titre: "Phishing : 5 signes qu'un message est une arnaque",
    theme: "Messages piégés",
    resume: "Reconnaître les faux SMS, emails et messages WhatsApp avant de cliquer.",
    duree: "4 min",
    status: "soon",
    youtubeId: "",
    date: ""
  },
  {
    numero: 3,
    titre: "Mots de passe : la méthode simple pour ne plus te faire pirater",
    theme: "Comptes",
    resume: "La phrase de passe, le gestionnaire, et la double authentification en 2 minutes.",
    duree: "4 min",
    status: "soon",
    youtubeId: "",
    date: ""
  },
  {
    numero: 4,
    titre: "Arnaques Wave et Orange Money : les 3 pièges qui vident ton compte",
    theme: "Mobile money",
    resume: "Le faux dépôt, le faux agent, le faux gain : comment protéger ton argent.",
    duree: "4 min",
    status: "soon",
    youtubeId: "",
    date: ""
  },
  {
    numero: 5,
    titre: "Ce que tes posts révèlent de toi",
    theme: "Réseaux sociaux",
    resume: "Reprendre le contrôle de ta vie privée en 4 réflexes, sans quitter les réseaux.",
    duree: "4 min",
    status: "soon",
    youtubeId: "",
    date: ""
  }
];

/* Lien de la chaîne YouTube : à renseigner dès que la chaîne est créée. */
window.ISOC_CHAINE_URL = "https://www.youtube.com/@isocesp";
