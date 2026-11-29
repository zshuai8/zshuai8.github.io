(() => {
  "use strict";
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionButton = document.querySelector("[data-motion-toggle]");
  const themeButton = document.querySelector("[data-theme-toggle]");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector(".nav-links");
  const canAnimate = () => root.dataset.motion === "on" && !reducedMotion.matches;

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function syncControls() {
    if (reducedMotion.matches) root.dataset.motion = "off";
    const paused = !canAnimate();
    motionButton?.setAttribute("aria-pressed", String(paused));
    const motionLabel = reducedMotion.matches ? "Animations paused by your system preference" : paused ? "Enable animations" : "Pause animations";
    motionButton?.setAttribute("aria-label", motionLabel);
    if (motionButton) {
      motionButton.title = motionLabel;
      motionButton.disabled = reducedMotion.matches;
    }
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    themeButton?.setAttribute("aria-label", "Switch to " + nextTheme + " theme");
    if (themeButton) themeButton.title = "Switch to " + nextTheme + " theme";
  }

  motionButton?.addEventListener("click", () => {
    root.dataset.motion = root.dataset.motion === "off" ? "on" : "off";
    savePreference("sz-motion", root.dataset.motion);
    syncControls();
    updateScroll();
  });
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) root.dataset.motion = "off";
    syncControls();
    updateScroll();
  });
  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    savePreference("sz-theme", root.dataset.theme);
    syncControls();
  });
  syncControls();

  function closeMenu(restoreFocus = false) {
    navigation?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    if (restoreFocus) menuButton?.focus();
  }
  menuButton?.addEventListener("click", () => {
    const open = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation?.classList.contains("is-open")) closeMenu(true);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });


  const filters = document.querySelector("[data-filters]");
  const papers = [...document.querySelectorAll(".publication-row")];
  function filterPapers(topic) {
    let count = 0;
    papers.forEach((paper) => {
      const show = topic === "all" || paper.dataset.topics.split(" ").includes(topic);
      paper.closest("li").hidden = !show;
      if (show) count++;
    });
    document.querySelectorAll(".publication-list ol.bibliography").forEach((list) => {
      list.hidden = !list.querySelector("li:not([hidden])");
      const heading = list.previousElementSibling;
      if (heading?.matches("h2,h3")) heading.hidden = list.hidden;
    });
    filters.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === topic));
    });
    filters.querySelector("output").textContent = count + (count === 1 ? " paper" : " papers");
  }
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (button) filterPapers(button.dataset.filter);
  });
  filterPapers("all");
  filters.hidden = false;

  document.querySelector("[data-cv-toggle]")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const preview = document.getElementById("cv-preview");
    const opening = preview.hidden;
    preview.hidden = !opening;
    button.setAttribute("aria-expanded", String(opening));
    button.textContent = opening ? "Close preview" : "Preview CV";
    const iframe = preview.querySelector("iframe");
    if (opening && !iframe.src) iframe.src = iframe.dataset.src;
  });

  function openHash(hash, scroll = true) {
    if (!hash || hash === "#") return;
    let target;
    try {
      const id = decodeURIComponent(hash.slice(1));
      const formerChapters = { beyond: "research", "chapter-evidence": "publications", "chapter-impact": "internship", "path-graphs": "path-knowledge", "path-memory": "path-knowledge", "path-agents": "path-discovery" };
      target = document.getElementById(formerChapters[id] || id);
    } catch (_) {
      return;
    }
    if (!target) return;
    if (target.matches(".publication-row") && target.closest("li").hidden) filterPapers("all");
    const ancestors = target.tagName === "DETAILS" ? [target] : [];
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === "DETAILS") ancestors.unshift(parent);
    }
    ancestors.forEach((detail) => {
      detail.open = true;
    });
    if (target.matches(".publication-row")) {
      const abstract = target.querySelector(".paper-abstract");
      if (abstract) abstract.open = true;
    }
    if (scroll)
      requestAnimationFrame(() => {
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
          target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
        }
        target.focus({ preventScroll: true });
        const behavior = canAnimate() ? "smooth" : "auto";
        target.scrollIntoView({ behavior, block: "start" });
      });
  }
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#" || !document.getElementById(hash.slice(1))) return;
      event.preventDefault();
      closeMenu();
      if (window.location.hash !== hash) history.pushState(null, "", hash);
      openHash(hash);
      if (link.classList.contains("skip-link")) {
        const main = document.getElementById("main");
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
      }
    });
  });
  window.addEventListener("hashchange", () => openHash(window.location.hash));
  if (window.location.hash) openHash(window.location.hash);

  const navLinks = [...document.querySelectorAll(".nav-links a")];
  if ("IntersectionObserver" in window) {
    const entrance = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        if (canAnimate()) entry.target.classList.add("enter-view");
        entrance.unobserve(entry.target);
      }
    }, { threshold: .08 });
    document.querySelectorAll(".study, .reveal").forEach(el => entrance.observe(el));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );
    navLinks.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section) sectionObserver.observe(section);
    });
  }

  let scrollQueued = false;
  function updateScroll() {
    scrollQueued = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty("--read-progress", String(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0));
  }
  window.addEventListener(
    "scroll",
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(updateScroll);
    },
    { passive: true }
  );
  updateScroll();

})();
