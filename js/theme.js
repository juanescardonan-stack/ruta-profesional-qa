(() => {
  "use strict";

  const STORAGE_KEY = "ruta-profesional-qa-theme-v1";
  const root = document.documentElement;
  const toggle = document.querySelector("#theme-toggle");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return systemDark.matches ? "dark" : "light";
  }

  function currentTheme() {
    const applied = root.getAttribute("data-theme");
    return applied === "dark" || applied === "light" ? applied : savedTheme() || systemTheme();
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) toggle.setAttribute("aria-checked", String(theme === "dark"));
  }

  function chooseTheme(theme) {
    applyTheme(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* Sin almacenamiento: el tema se mantiene solo durante esta sesión. */
    }
  }

  // Sincroniza el estado del interruptor con el tema aplicado por el script inline del <head>.
  applyTheme(currentTheme());

  toggle?.addEventListener("click", () => {
    const change = () => chooseTheme(currentTheme() === "dark" ? "light" : "dark");
    if (!document.startViewTransition || root.classList.contains("still") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) {
      change();
      return;
    }
    const rect = toggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(change);
    transition.ready.then(() => {
      root.animate({
        clipPath: [0, radius].map(r => `circle(${r}px at ${x}px ${y}px)`)
      }, { duration: 580, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" });
    }).catch(() => { /* La transición puede omitirse si la pestaña pierde visibilidad. */ });
  });

  // Si el usuario no eligió explícitamente, sigue los cambios del sistema operativo.
  systemDark.addEventListener("change", () => {
    if (!savedTheme()) applyTheme(systemTheme());
  });

  // Mantiene varias pestañas en sincronía (mismo patrón que el progreso en app.js).
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    applyTheme(savedTheme() || systemTheme());
  });
})();
