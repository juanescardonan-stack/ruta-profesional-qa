(() => {
  "use strict";
  const items = window.rutaSistemas;
  const $ = selector => document.querySelector(selector);
  const names = ["Fundamentos", "Escalabilidad", "Sistemas distribuidos"];
  const stages = ["Básico", "Intermedio", "Avanzado"];
  const key = "ruta-sistemas-v1";
  const perLevel = 6;
  const num = n => String(n).padStart(2, "0");
  const group = i => Math.floor(i / perLevel);
  const storageWarning = () => {
    $("#storage").textContent = "Almacenamiento bloqueado. El avance solo se mantiene en esta pestaña hasta recargar.";
  };

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      return new Set(items.filter(item => saved.includes(item.id)).map(item => item.id));
    } catch {
      storageWarning();
      return new Set();
    }
  }
  let done = load();
  const pending = () => items.findIndex(item => !done.has(item.id));
  const fromHash = () => items.findIndex(item => "#" + item.id === location.hash);
  let level = group(fromHash() >= 0 ? fromHash() : Math.max(0, pending()));

  // Tres placas isométricas. Cada celda de la retícula representa una lectura.
  function plate(k) {
    const y = 28 + (2 - k) * 105;
    const cells = Array.from({ length: perLevel }, (_, i) => {
      const col = 2 - i % 3, row = 1 - Math.floor(i / 3);
      return `<path id="tile-${k * perLevel + i}" class="tile"
        transform="translate(${col * 56 - row * 84} ${col * 28 + row * 42})"
        d="M0 3l50 25-78 39-50-25Z"/>`;
    }).join("");
    const ports = Array.from({length: perLevel}, (_, i) =>
      `<circle id="port-${k * perLevel + i}" cx="${16 + i*12}" cy="${168 - i*6}" r="3"/>`
    ).join("");
    return `<a href="#ruta" data-level="${k}" aria-label="Ir a ${stages[k]}" transform="translate(228 ${y})">
      <g class="plate">
        <path d="M-168 84v17L0 185l168-84V84" fill="#5b2416" stroke="url(#edge)"/>
        <path d="M0 168v17l168-84V84" fill="#31140f" stroke="url(#edge)"/>
        <path d="M0 0L168 84 0 168-168 84Z" fill="url(#face)" stroke="url(#edge)" stroke-width="2"/>
        ${cells}
        <path class="signal" d="M-168 93L0 177" fill="none" stroke="#ffe8ae" stroke-width="3"/>
        <g class="ports">${ports}</g>
        <path d="M168 84l25-15h96" stroke="#faaf75" fill="none"/>
        <circle cx="168" cy="84" r="4" fill="#ffe7be"/>
        <text x="196" y="58">${stages[k]}</text>
        <text class="amount" x="196" y="90"></text>
      </g></a>`;
  }
  $("#levels").innerHTML = [0, 1, 2].map(plate).join("");
  $("#switcher").innerHTML = names.map((name, k) =>
    `<button type="button" data-level="${k}"><small>0${k + 1} · ${stages[k]}</small><b>${name}</b><span></span></button>`
  ).join("");

  $("#lessons").innerHTML = items.map((item, i) => {
    const [vol, chapter] = item.xu.split(" · ");
    return `<article id="${item.id}" tabindex="-1">
      <label><input type="checkbox" aria-label="Completar ${item.title}"><span>${num(i+1)}</span></label>
      <div class="topic"><h3><a target="_blank" rel="noopener" href="pdfs/sistemas.pdf#page=${i+1}">${item.title}</a></h3>
      <p>${item.question}</p>
      <details><summary>Ver ejercicio</summary><p>${item.task}</p>
      ${vol ? `<a href="#biblioteca">Alex Xu · Vol. ${vol}, cap. ${chapter}</a>` : ""}</details></div>
      <div class="reading"><a target="_blank" rel="noopener" href="pdfs/sistemas.pdf#page=${i+1}" aria-label="Guía PDF de ${item.title}">Guía PDF ↗</a>
      <a target="_blank" rel="noopener" href="${item.url}">${item.source} · ${item.url.endsWith(".pdf") ? "PDF" : "Web"} ↗</a></div>
    </article>`;
  }).join("");

  const cards = [...document.querySelectorAll("#lessons article")];
  function update() {
    cards.forEach((card, i) => {
      const checked = done.has(items[i].id);
      card.hidden = group(i) !== level;
      card.querySelector("input").checked = checked;
      $("#tile-" + i).classList.toggle("lit", checked);
      $("#port-" + i).classList.toggle("lit", checked);
      $("#tile-" + i).classList.toggle("current", pending() === i);
    });
    names.forEach((_, k) => {
      const count = items.filter((item, i) => group(i) === k && done.has(item.id)).length;
      const amount = count + " / " + perLevel;
      const button = $("#switcher").children[k];
      button.setAttribute("aria-pressed", String(k === level));
      button.querySelector("span").textContent = amount;
      const layer = $("#levels").children[k];
      layer.classList.toggle("complete", count === perLevel);
      layer.querySelector(".amount").textContent = amount;
    });
    $("progress").value = done.size;
    $("#count").textContent = done.size + " de " + items.length + " lecturas";
    $("#reset").disabled = !done.size;
    $("#resume").textContent = !done.size ? "Empezar la ruta ↓" :
      pending() < 0 ? "Repasar la ruta ↓" : "Continuar · " + num(pending()+1) + " ↓";
    $("#resume").href = "#" + items[Math.max(0, pending())].id;
    $("#next").textContent = level < 2 ? "Siguiente nivel · " + names[level+1] + " →" :
      pending() >= 0 ? "Ir a la primera pendiente →" : "Ruta completa · Volver arriba ↑";
    $("#next").href = level < 2 ? "#ruta" : pending() >= 0 ? $("#resume").hash : "#top";
  }

  function select(k) {
    level = k;
    update();
  }
  document.querySelectorAll("[data-level]").forEach(el => el.addEventListener("click", () => {
    select(Number(el.dataset.level));
    if (el.tagName === "BUTTON" && fromHash() >= 0) history.replaceState(null, "", "#ruta");
  }));
  function followHash() {
    const index = fromHash();
    if (index < 0) return;
    select(group(index));
    cards[index].focus({ preventScroll: true });
    cards[index].scrollIntoView({block: "center"});
  }
  $("#resume").onclick = () => select(group(Math.max(0, pending())));
  $("#next").onclick = event => {
    event.preventDefault();
    const destination = event.currentTarget.hash;
    if (level < 2) select(level + 1);
    else if (pending() >= 0) select(group(pending()));
    if (destination !== location.hash) location.hash = destination;
    else if (fromHash() >= 0) followHash();
    else $("#ruta").scrollIntoView();
  };
  window.addEventListener("hashchange", followHash);

  function save() {
    try { localStorage.setItem(key, JSON.stringify([...done])); } catch { storageWarning(); }
    update();
  }
  let feedback;
  cards.forEach((card, i) => card.querySelector("input").onchange = event => {
    if (event.target.checked) done.add(items[i].id);
    else done.delete(items[i].id);
    save();
    const completed = $("#levels").children[group(i)].classList.contains("complete");
    const notice = $(".milestone");
    notice.hidden = !completed;
    clearTimeout(feedback);
    if (completed) {
      notice.textContent = pending() < 0 ? "¡Ruta completada! · 18 de 18" : "✓ Nivel completado · " + stages[group(i)];
      feedback = setTimeout(() => { notice.hidden = true; }, 2700);
    }
    if (event.target.checked && !document.documentElement.classList.contains("still")) {
      const box = event.target.parentElement;
      const total = completed ? 32 : 12;
      for (let n = 0; n < total; n++) {
        const dot = document.createElement("i");
        box.append(dot);
        const angle = n * 360 / total;
        const distance = (completed ? 72 : 42) + Math.random() * (completed ? 82 : 20);
        dot.animate([
          { transform: "rotate(" + angle + "deg) translateX(22px)" },
          { transform: "rotate(" + angle + "deg) translateX(" + distance + "px) scale(.2)", opacity: 0 }
        ], { duration: completed ? 1000 : 550, easing: "ease-out" }).onfinish = () => dot.remove();
      }
    }
  });
  $("#reset").onclick = () => {
    if (!confirm("¿Reiniciar únicamente las lecturas de Diseño de sistemas?")) return;
    done.clear();
    $(".milestone").hidden = true;
    save();
  };
  window.addEventListener("storage", event => {
    if (event.key === key) { done = load(); update(); }
  });

  const toggle = $(".motion-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  try { paused = localStorage.getItem("ruta-profesional-qa-motion") === "paused"; } catch {}
  function motion() {
    document.documentElement.classList.toggle("still", paused || reduced.matches);
    toggle.hidden = reduced.matches;
    toggle.title = paused ? "Activar animaciones" : "Pausar animaciones";
    toggle.setAttribute("aria-label", toggle.title);
  }
  toggle.onclick = () => {
    paused = !paused;
    try { localStorage.setItem("ruta-profesional-qa-motion", paused ? "paused" : "on"); } catch {}
    motion();
  };
  reduced.addEventListener("change", motion);
  motion();
  update();
  followHash();
})();
