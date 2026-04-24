(function () {
  "use strict";

  var header = document.getElementById("header");
  if (header) {
    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var reducesMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducesMotion) {
    var els = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
    var heroV = document.querySelector(".hero-visual");
    if (heroV) {
      heroV.style.animation = "none";
    }
  }
})();
