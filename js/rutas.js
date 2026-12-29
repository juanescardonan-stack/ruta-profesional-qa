(() => {
  const nav = document.querySelector(".routes");
  const selector = document.createElement("select");
  selector.setAttribute("aria-label", "Cambiar de ruta");
  for (const link of nav.querySelectorAll("a:not(.home-link)")) {
    const active = link.hasAttribute("aria-current");
    selector.add(new Option(link.textContent, link.href, active, active));
  }
  if (document.body.dataset.course === "ia-qa") {
    selector.add(new Option("IA aplicada a QA", location.href, true, true));
  }
  const current = selector.value;
  selector.addEventListener("change", () => location.assign(selector.value));
  window.addEventListener("pageshow", () => { selector.value = current; });
  nav.append(selector);
  nav.classList.add("ready");
})();

// Record only the course slug. Each route still owns its progress.
try {
  localStorage.setItem("atlas-last", document.body.dataset.course || "qa");
} catch {}
