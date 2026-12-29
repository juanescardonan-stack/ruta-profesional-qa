(() => {
  "use strict";
  const levels = document.querySelector("#levels");
  levels.innerHTML = ["Básico", "Intermedio", "Avanzado"].map((title, i) => {
    const dots = Array.from({length: 6}, (_, j) => `<i id="tile-${i * 6 + j}"></i>`).join("");
    return `<a href="#ruta" data-level="${i}">${title}<span class="amount"></span>
      <span class="lights" aria-hidden="true">${dots}</span></a>`;
  }).join("");

})();
