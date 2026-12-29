// Catelico : menu mobile, en-tête au défilement, apparitions douces, année.
(function () {
  var entete = document.getElementById("entete");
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

  if (entete) {
    var marquer = function () { entete.classList.toggle("defile", window.scrollY > 8); };
    marquer();
    window.addEventListener("scroll", marquer, { passive: true });
  }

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

  // Lien actif dans le menu selon la section visible
  var liens = nav ? nav.querySelectorAll('a[href^="#"]:not(.btn)') : [];
  if (liens.length && "IntersectionObserver" in window) {
    var parId = {};
    liens.forEach(function (l) { parId[l.getAttribute("href").slice(1)] = l; });
    var obsNav = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        var lien = parId[entree.target.id];
        if (lien && entree.isIntersecting) {
          liens.forEach(function (l) { l.classList.remove("actif"); });
          lien.classList.add("actif");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(parId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obsNav.observe(s);
    });
  }

  var annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();
})();
