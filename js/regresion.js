(() => {
  "use strict";
  const slider = document.querySelector("#slope");
  const actual = [14,17,23];
  const fmt = n => n.toLocaleString("es", {maximumFractionDigits:2});
  const y = value => 210 - (value-10)*10;
  const x = i => 45 + i*98;
  function draw() {
    const slope = slider.valueAsNumber;
    const estimate = actual.map((_, i) => 10 + slope*(i+1));
    const mae = actual.reduce((sum,v,i) => sum + Math.abs(v-estimate[i]),0) / actual.length;
    document.querySelector("#value").textContent = fmt(slope);
    document.querySelector("#plot").innerHTML = [10,15,20,25,30].map(v =>
      `<path d="M35 ${y(v)} H355" stroke="var(--line)"/><text x="6" y="${y(v)+5}">${v}</text>`
    ).join("") + `<path d="M45 210 L339 ${y(estimate[2])}" stroke="var(--warm)" stroke-width="3"/>` +
      actual.map((v,i) => `<path d="M${x(i+1)} ${y(v)} V${y(estimate[i])}" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="${x(i+1)}" cy="${y(v)}" r="6" fill="#f23e9b" stroke="var(--surface)" stroke-width="2"/>
      <text x="${x(i+1)-30}" y="235">Franja ${i+1}</text>`).join("");
    document.querySelector("#forecast").innerHTML = `<p>Ventas reales · 14, 17 y 23<br>Predicción · ${estimate.map(fmt).join(" / ")}</p>
      <p>Error absoluto medio <strong>${fmt(mae)} cafés</strong></p>`;
  }
  slider.addEventListener("input", draw);
  draw();
})();
