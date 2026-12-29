(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const risks = [["Acceso indebido",80],["Pérdida de datos",70],["Interrupción",60]];
  const options = [
    ["Autenticación multifactor",4,0,45],
    ["Revisión de permisos",2,0,20],
    ["Copias frecuentes",3,1,45],
    ["Verificación de copias",1,1,15],
    ["Servicio redundante",4,2,35],
    ["Ensayo de recuperación",2,2,20]
  ];
  $("#controls").insertAdjacentHTML("beforeend", options.map(([name,cost,index,points]) =>
    `<label><input type="checkbox"><span>${name}<small>${risks[index][0]} −${points}</small></span><b>${cost} cr.</b></label>`
  ).join(""));
  const controls = [...document.querySelectorAll("#controls input")];
  function calculate() {
    const scores = risks.map(([,score]) => score);
    let remaining = 10;
    controls.forEach((box,i) => {
      if (!box.checked) return;
      const [,cost,index,points] = options[i];
      remaining -= cost;
      scores[index] -= points;
    });
    controls.forEach((box,i) => { box.disabled = !box.checked && options[i][1] > remaining; });
    $("#balance").textContent = "Créditos disponibles · " + remaining + " de 10";
    $("#scores").innerHTML = scores.map((score,i) =>
      `<div><span>${risks[i][0]} <b>${score} / 100</b></span><div class="gauge"><i style="width:${score}%"></i></div></div>`
    ).join("");
    const priority = risks.filter((_,i) => scores[i] === Math.max(...scores));
    $("#priority").textContent = "Mayor riesgo residual · " + priority.map(([label])=>label.toLowerCase()).join(" y ");
    $("#clear").disabled = remaining === 10;
  }
  $("#controls").addEventListener("change",calculate);
  $("#clear").onclick = () => { controls.forEach(box=>{box.checked=false;}); calculate(); };
  calculate();

  const clock = minutes => [Math.floor(minutes/60),minutes%60].map(n=>String(n).padStart(2,"0")).join(":");
  function simulate() {
    const [age,restore,verify] = [...document.querySelectorAll(".inputs input")].map(input => {
      $("output[for="+input.id+"]").textContent = input.value + " min";
      return input.valueAsNumber;
    });
    const duration = restore + verify;
    const verdict = (n,limit) => n<=limit ? "✓ Cumple" : "Exceso de " + (n-limit) + " min";
    $("#result").innerHTML = `
      <strong>${age<=15 && duration<=60 ? "Ambos objetivos cumplidos" : "Ajusta el plan de recuperación"}</strong>
      <p>Última copia · ${clock(600-age)}<br>RPO · ${verdict(age,15)}</p>
      <p>Servicio validado · ${clock(600+duration)}<br>RTO · ${verdict(duration,60)}</p>
      <small>${age>15 ? "Acorta el intervalo entre copias. " : ""}${duration>60 ? "Revisa los tiempos de restauración y validación." : "Recuperación en " + duration + " minutos."}</small>`;
  }
  $(".inputs").addEventListener("input",simulate);
  simulate();

  const key="ruta-ciberseguridad-certificados-v1";
  const certs=[...document.querySelectorAll(".credentials input")];
  function showEarned(saved) {
    $("#earned").textContent = certs.filter(box=>box.checked).length + " de 4 certificaciones" +
      (saved ? " · Guardado en este navegador" : " · Almacenamiento no disponible");
  }
  function load() {
    try {
      const earned = JSON.parse(localStorage.getItem(key) || "[]");
      certs.forEach(box=>{ box.checked=earned.includes(box.value); });
      showEarned(true);
    } catch { showEarned(false); }
  }
  $(".credentials").addEventListener("change",()=>{
    try {
      localStorage.setItem(key,JSON.stringify(certs.filter(box=>box.checked).map(box=>box.value)));
      showEarned(true);
    } catch { showEarned(false); }
  });
  window.addEventListener("storage",e=>{ if(e.key===key) load(); });
  load();
})();
