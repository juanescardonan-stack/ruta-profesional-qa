(() => {
  "use strict";
  // Puntuaciones ficticias del ejercicio 5. El umbral incluye el valor límite.
  const positive = [98, 94, 90, 85, 78, 71, 57, 27];
  const negative = [88, 74, 62, 51, 49, 42, 31, 25, 21, 17, 11, 3];
  const input = document.querySelector("#threshold");
  const ratio = (n, d) => d ? Math.round(n * 100 / d) + " %" : "Sin alertas";
  function evaluate() {
    const threshold = input.valueAsNumber;
    document.querySelector("#value").textContent = (threshold / 100).toFixed(2).replace(".", ",");
    const detected = positive.filter(n => n >= threshold).length;
    const errors = negative.filter(n => n >= threshold).length;
    const missed = positive.length - detected;
    document.querySelector("#samples").innerHTML = [...positive, ...negative].map((score, i) => {
      const critical = i < positive.length;
      const alerted = score >= threshold;
      const symbol = critical ? (alerted ? "✓" : "×") : (alerted ? "!" : "·");
      return `<span class="${critical ? "critical" : "normal"} ${alerted ? "alert" : ""}">${symbol}</span>`;
    }).join("");
    document.querySelector("#result").innerHTML = `
      <p>✓ Detectados <b>${detected} de 8</b></p><p>× Omitidos <b>${missed}</b></p>
      <p>! Falsas alarmas <b>${errors}</b></p><p>Precisión <b>${ratio(detected, detected+errors)}</b></p>
      <p>Cobertura <b>${ratio(detected, positive.length)}</b></p>`;
  }
  input.addEventListener("input", evaluate);
  evaluate();
})();
