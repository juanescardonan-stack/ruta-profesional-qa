(() => {
  "use strict";
  const perLevel = 6;
  const stages = ["Básico", "Intermedio", "Avanzado"];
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
  document.querySelector("#levels").innerHTML = [0, 1, 2].map(plate).join("");
})();
