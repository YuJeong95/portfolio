"use strict";

(() => {
  const links = [...document.querySelectorAll('#gnb a[href^="#"]')];

  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));

  const header = document.querySelector("#header");

  let queued = false;

  function updateNav() {
    queued = false;

    const offset = (header?.getBoundingClientRect().height || 0) + 32;

    let active = -1;

    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= offset) {
        active = index;
      }
    });

    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      active = sections.length - 1;
    }

    links.forEach((link, index) => {
      if (index === active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scheduleNav() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateNav);
    }
  }

  window.addEventListener("scroll", scheduleNav, {
    passive: true,
  });

  window.addEventListener("resize", scheduleNav);
  window.addEventListener("load", scheduleNav);

  updateNav();
})();
