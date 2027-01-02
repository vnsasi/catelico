// Portfolio de François Nsasi : langue FR/EN, menu mobile, en-tête, apparitions, année.
(function () {
  var racine = document.documentElement;

  // Langue : le français est dans le HTML, l'anglais dans les attributs data-en
  var textes = document.querySelectorAll("[data-en]");
  textes.forEach(function (el) { el.dataset.fr = el.textContent; });
  var titres = {
    fr: document.title,
    en: "François Nsasi Tsasa | Fractional CFO · CATELICO"
  };
  var boutonLangue = document.getElementById("langue");

  function changerLangue(langue) {
    textes.forEach(function (el) { el.textContent = el.dataset[langue]; });
    racine.lang = langue;
    document.title = titres[langue];
    if (boutonLangue) {
      boutonLangue.textContent = langue === "fr" ? "EN" : "FR";
      boutonLangue.lang = langue === "fr" ? "en" : "fr";
      boutonLangue.setAttribute("aria-label", langue === "fr" ? "Switch to English" : "Passer en français");
    }
    try { localStorage.setItem("langue", langue); } catch (e) {}
  }

  if (boutonLangue) {
    boutonLangue.addEventListener("click", function () {
      changerLangue(racine.lang === "fr" ? "en" : "fr");
    });
  }
  try {
    var choix = localStorage.getItem("langue");
    if (choix === "en" || (!choix && /^en\b/i.test(navigator.language || ""))) changerLangue("en");
  } catch (e) {}

  // Menu mobile
  var nav = document.getElementById("nav");
  var bouton = document.querySelector(".menu-btn");
  if (bouton && nav) {
    bouton.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("ouvert");
        bouton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Ombre de l'en-tête au défilement
  var entete = document.getElementById("entete");
  if (entete) {
    var marquer = function () { entete.classList.toggle("defile", window.scrollY > 8); };
    marquer();
    window.addEventListener("scroll", marquer, { passive: true });
  }

  // Apparitions douces
  var elements = document.querySelectorAll(".apparait");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          obs.unobserve(entree.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    elements.forEach(function (el) { obs.observe(el); });
  } else {
    elements.forEach(function (el) { el.classList.add("visible"); });
  }

  var annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();
})();
