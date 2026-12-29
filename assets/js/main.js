/* ==========================================================================
   São José Corretora de Seguros — Interações do site
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* ------------------------------------------------------------------------
     Cabeçalho: sombra ao rolar
     ------------------------------------------------------------------------ */
  var header = $("#topo");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Menu mobile
     ------------------------------------------------------------------------ */
  var navToggle = $("#nav-toggle");
  var mainNav = $("#nav-principal");
  var desktopQuery = window.matchMedia ? window.matchMedia("(min-width: 1025px)") : null;

  function setMenu(open) {
    if (!navToggle || !mainNav) return;
    mainNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
    document.body.classList.toggle("menu-open", open);
  }

  function isMenuOpen() {
    return Boolean(mainNav && mainNav.classList.contains("is-open"));
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    mainNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("click", function (event) {
      if (!isMenuOpen()) return;
      if (mainNav.contains(event.target) || navToggle.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        navToggle.focus();
      }
    });

    if (desktopQuery) {
      var handleDesktopChange = function (event) {
        if (event.matches) setMenu(false);
      };
      if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", handleDesktopChange);
      } else if (typeof desktopQuery.addListener === "function") {
        desktopQuery.addListener(handleDesktopChange);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Link ativo na navegação
     ------------------------------------------------------------------------ */
  var navLinks = $$(".nav-link");
  var navTargets = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      var section = id && id.charAt(0) === "#" ? document.querySelector(id) : null;
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  function setActiveLink(activeLink) {
    navLinks.forEach(function (link) {
      var active = link === activeLink;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if (navTargets.length && "IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var match = navTargets.filter(function (item) {
            return item.section === entry.target;
          })[0];
          if (match) setActiveLink(match.link);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    navTargets.forEach(function (item) {
      navObserver.observe(item.section);
    });
  }

  /* ------------------------------------------------------------------------
     Revelação suave das seções
     ------------------------------------------------------------------------ */
  var revealEls = $$(".reveal");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Ano no rodapé
     ------------------------------------------------------------------------ */
  var yearEl = $("#ano-atual");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Botão flutuante do WhatsApp: recolhe quando a seção de cotação está visível
     (evita cobrir o formulário no celular) e, em telas pequenas, enquanto o
     hero está na tela (o hero já tem um botão próprio de WhatsApp)
     ------------------------------------------------------------------------ */
  var floatWhatsApp = $(".whatsapp-float");
  var quoteSection = $("#cotacao");
  var heroSection = $("#inicio");

  if (floatWhatsApp && "IntersectionObserver" in window) {
    var floatState = { quote: false, hero: false };

    var updateFloat = function () {
      var overlapsHero = floatState.hero && window.innerWidth <= 720;
      floatWhatsApp.classList.toggle("is-hidden", floatState.quote || overlapsHero);
    };

    if (quoteSection) {
      var quoteObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            floatState.quote = entry.isIntersecting;
            updateFloat();
          });
        },
        { threshold: 0.08 }
      );

      quoteObserver.observe(quoteSection);
    }

    if (heroSection) {
      var heroObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            floatState.hero = entry.isIntersecting;
            updateFloat();
          });
        },
        { threshold: 0.05 }
      );

      heroObserver.observe(heroSection);
    }

    window.addEventListener("resize", updateFloat, { passive: true });
  }
})();
