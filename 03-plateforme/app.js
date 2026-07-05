/* ============================================================
   ISOC ESP - Rendu de la page à partir de videos.js
   Rien à modifier ici pour publier une vidéo : tout se passe
   dans videos.js.
   ============================================================ */

(function () {
  var videos = window.ISOC_VIDEOS || [];
  var chaineUrl = window.ISOC_CHAINE_URL || "#";

  /* ---------- Bascule de thème clair / sombre (défaut : clair) ---------- */

  var boutonTheme = document.getElementById("theme-toggle");
  if (boutonTheme) {
    boutonTheme.addEventListener("click", function () {
      var sombre = document.documentElement.getAttribute("data-theme") === "dark";
      if (sombre) {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
      }
      try { localStorage.setItem("isoc-theme", sombre ? "light" : "dark"); } catch (e) {}
    });
  }

  /* ---------- Menu hamburger (mobile) ---------- */

  var burger = document.getElementById("nav-burger");
  var nav = document.getElementById("nav");
  var navLiens = document.getElementById("nav-links");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
      burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });

    // Referme le menu quand on clique un lien (navigation par ancre)
    if (navLiens) {
      navLiens.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          nav.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
          burger.setAttribute("aria-label", "Ouvrir le menu");
        }
      });
    }
  }

  /* ---------- Liens vers la chaîne ---------- */

  ["lien-chaine-nav", "lien-chaine-hero", "lien-chaine-pied"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = chaineUrl;
  });

  /* ---------- Utilitaires ---------- */

  function urlVideo(v) {
    return "https://www.youtube.com/watch?v=" + v.youtubeId;
  }

  function urlMiniature(v) {
    return "https://i.ytimg.com/vi/" + v.youtubeId + "/hqdefault.jpg";
  }

  function dateLisible(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  var iconeLecture =
    '<span aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';

  /* ---------- Carte du hero : dernière publiée, sinon prochaine ---------- */

  var publiees = videos.filter(function (v) { return v.status === "published" && v.youtubeId; });
  var aVenir = videos.filter(function (v) { return v.status !== "published"; });
  var heroCarte = document.getElementById("hero-carte");

  if (heroCarte) {
    var v = publiees.length ? publiees[publiees.length - 1] : aVenir[0];
    if (v) {
      var etiquette = publiees.length ? "Dernière vidéo" : "Prochainement";
      var meta = "<div class=\"carte-meta\"><span>Épisode " + v.numero + "</span><span>" + v.duree + "</span>" +
        (v.date ? "<span>" + dateLisible(v.date) + "</span>" : "") + "</div>";
      heroCarte.innerHTML =
        "<span class=\"carte-etiquette\">" + etiquette + "</span>" +
        "<h3>" + v.titre + "</h3>" +
        "<p>" + v.resume + "</p>" + meta;
      if (publiees.length) {
        heroCarte.style.cursor = "pointer";
        heroCarte.addEventListener("click", function () { window.open(urlVideo(v), "_blank"); });
      }
    }
  }

  /* ---------- Grille des vidéos ---------- */

  var grille = document.getElementById("grille-videos");

  if (grille) {
    if (!videos.length) {
      grille.innerHTML = "<p>Les vidéos arrivent bientôt. Reviens vite !</p>";
    }

    videos.forEach(function (v) {
      var publiee = v.status === "published" && v.youtubeId;
      var carte = document.createElement(publiee ? "a" : "article");
      carte.className = "carte-video reveal";

      if (publiee) {
        carte.href = urlVideo(v);
        carte.target = "_blank";
        carte.rel = "noopener";
      }

      var vignette = publiee
        ? "<div class=\"carte-vignette\"><img src=\"" + urlMiniature(v) + "\" alt=\"Miniature : " + v.titre + "\" loading=\"lazy\">" +
          "<div class=\"vignette-lecture\">" + iconeLecture + "</div></div>"
        : "<div class=\"carte-vignette\"><span class=\"vignette-numero\">" + String(v.numero).padStart(2, "0") + "</span></div>";

      var statut = publiee
        ? "<span class=\"carte-statut publiee\">Publiée" + (v.date ? " · " + dateLisible(v.date) : "") + "</span>"
        : "<span class=\"carte-statut bientot\">Bientôt disponible</span>";

      carte.innerHTML =
        vignette +
        "<div class=\"carte-corps\">" +
        "<span class=\"carte-theme\">" + v.theme + " · " + v.duree + "</span>" +
        "<h3>" + v.titre + "</h3>" +
        "<p class=\"carte-resume\">" + v.resume + "</p>" +
        statut +
        "</div>";

      grille.appendChild(carte);
    });
  }

  /* ---------- Apparition au défilement ---------- */

  var prefereReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var elements = document.querySelectorAll(".reveal");

  if (prefereReduit || !("IntersectionObserver" in window)) {
    elements.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          observateur.unobserve(entree.target);
        }
      });
    }, { threshold: 0.15 });
    elements.forEach(function (el) { observateur.observe(el); });
  }
})();
