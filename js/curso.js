(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const definitions = {
    datos: ["Ingeniería de Datos", window.rutaDatos, ["SQL y formatos", "Cargas y modelos", "Procesamiento", "Datos en producción"]],
    sistemas: ["Diseño de sistemas", window.rutaSistemas, ["Fundamentos", "Escalabilidad", "Sistemas distribuidos"]],
    ia: ["Inteligencia artificial", window.rutaIA, ["Fundamentos", "Modelos y aprendizaje", "Aplicaciones y MLOps"]],
    "ia-qa": ["IA aplicada a QA", window.rutaIA, ["Fundamentos de ML", "Modelos de lenguaje", "Agentes y MLOps"]],
    ciberseguridad: ["Ciberseguridad", window.rutaCiberseguridad, ["Fundamentos", "Aplicaciones", "Operación segura", "Gobierno y continuidad"]],
    devops: ["DevOps, Cloud y SRE", window.rutaDevOps, ["Código y contenedores", "Nube y despliegues", "Fiabilidad y costes"]]
  };
  const slug = document.body.dataset.course;
  const [course, items, names] = definitions[slug];
  const pdf = `pdfs/${slug}.pdf`;
  const key = `ruta-${slug}-v1`;
  const stages = ["Básico", "Intermedio", "Avanzado"];
  if (names.length === 4) stages.push(slug === "datos" ? "Profesional" : "Gestión");
  const lastLevel = names.length - 1;
  const perLevel = items.length / names.length;
  if (!$("#levels").children.length) {
    $("#levels").innerHTML = stages.map((stage, i) => {
      const dots = Array.from({length: perLevel}, (_, j) => `<i id="tile-${i * perLevel + j}"></i>`).join("");
      return `<a href="#ruta" data-level="${i}">${stage}<span class="amount"></span><span class="lights" aria-hidden="true">${dots}</span></a>`;
    }).join("");
  }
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

  $("#switcher").innerHTML = names.map((name, k) =>
    `<button type="button" data-level="${k}"><small>0${k + 1} · ${stages[k]}</small><b>${name}</b><span></span></button>`
  ).join("");

  $("#lessons").innerHTML = items.map((item, i) => {
    const [vol, chapter] = (item.xu || "").split(" · ");
    return `<article id="${item.id}" tabindex="-1">
      <label><input type="checkbox" aria-label="Completar ${item.title}"><span>${num(i+1)}</span></label>
      <div class="topic"><h3><a target="_blank" rel="noopener" href="${pdf}#page=${i+1}">${item.title}</a></h3>
      <p>${item.question}</p>
      <details><summary>Ver ejercicio</summary><p>${item.task}</p>
      ${item.id === "incremental" ? '<a href="#reintentos">Probar los reintentos ↓</a>' : ""}
      ${item.id === "flujo" ? '<a href="#demora">Simular el cierre ↓</a>' : ""}
      ${item.id === "riesgo" ? '<a href="#presupuesto">Distribuir el presupuesto ↓</a>' : ""}
      ${item.id === "continuidad" ? '<a href="#ensayo">Ensayar la recuperación ↓</a>' : ""}
      ${["canario","slo"].includes(item.id) ? '<a href="#laboratorio">Simular un despliegue ↓</a>' : ""}
      ${item.id === "regresion" ? '<a href="#laboratorio">Explorar la recta de regresión ↓</a>' : ""}
      ${item.id === "metricas" ? '<a href="#laboratorio">Probar el simulador de alertas ↓</a>' : ""}
      ${vol ? `<a href="#biblioteca">Alex Xu · Vol. ${vol}, cap. ${chapter}</a>` : ""}</details></div>
      <div class="reading"><a target="_blank" rel="noopener" href="${pdf}#page=${i+1}" aria-label="Guía PDF de ${item.title}">Guía PDF ↗</a>
      <a target="_blank" rel="noopener" href="${item.url}">${item.source} · ${item.url.includes("/pdf/") || item.url.endsWith(".pdf") ? "PDF" : "Web"} ↗</a></div>
    </article>`;
  }).join("");

  const cards = [...document.querySelectorAll("#lessons article")];
  if (slug === "datos") {
    // Keep the examples readable in mobile viewers that ignore PDF page anchors.
    cards.forEach((card,i) => {
      const item = items[i];
      const exercise = card.querySelector("details");
      const sample = document.createElement("pre");
      sample.textContent = item.sample;
      exercise.querySelector("p").before(sample);
      if (item.id === "proyecto") {
        const csv = document.createElement("a");
        csv.href = "assets/pedidos.csv";
        csv.download = "pedidos.csv";
        csv.textContent = "Descargar pedidos.csv ↓";
        exercise.append(csv);
      }
      const solution = document.createElement("details");
      solution.innerHTML = "<summary>Comprobar solución</summary><pre></pre><p></p>";
      solution.querySelector("pre").textContent = item.answer;
      solution.querySelector("p").textContent = item.check;
      exercise.append(solution);
    });
  }
  function update() {
    cards.forEach((card, i) => {
      const checked = done.has(items[i].id);
      card.hidden = group(i) !== level;
      card.querySelector("input").checked = checked;
      $("#tile-" + i).classList.toggle("lit", checked);
      $("#port-" + i)?.classList.toggle("lit", checked);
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
    $("#next").textContent = level < lastLevel ? "Siguiente nivel · " + names[level+1] + " →" :
      pending() >= 0 ? "Ir a la primera pendiente →" : "Ruta completa · Volver arriba ↑";
    $("#next").href = level < lastLevel ? "#ruta" : pending() >= 0 ? $("#resume").hash : "#top";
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
    if (level < lastLevel) select(level + 1);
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
      notice.textContent = pending() < 0 ? `¡Ruta completada! · ${items.length} de ${items.length}` : "✓ Nivel completado · " + stages[group(i)];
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
    if (!confirm("¿Reiniciar únicamente las lecturas de " + course + "?")) return;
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
