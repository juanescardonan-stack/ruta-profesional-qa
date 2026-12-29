(() => {
  "use strict";
  const find = selector => document.querySelector(selector);
  const traffic = find("#traffic");
  const rate = find("#rate");
  const target = find("#target");
  const number = n => n.toLocaleString("es-ES", {maximumFractionDigits: 4});

  function simulate() {
    const share = traffic.valueAsNumber / 100;
    // El escenario usa 100 000 solicitudes y tasas en puntos básicos.
    const candidate = rate.valueAsNumber;
    const stable = 5;
    const allowed = Number(target.value);
    const errors = (stable * (100-traffic.valueAsNumber) + candidate * traffic.valueAsNumber) / 10;
    const used = errors / allowed * 100;
    const stop = errors >= allowed || (share > 0 && candidate > stable * 2);
    find("#portion").textContent = traffic.value + " %";
    find("#fraction").textContent = number(candidate / 100) + " %";
    rate.setAttribute("aria-valuetext", find("#fraction").textContent);
    traffic.setAttribute("aria-valuetext", find("#portion").textContent);
    find(".report").classList.toggle("stop", stop);
    find(".quota span").style.width = Math.min(100,used) + "%";
    find("#decision").textContent = !share ? "Solo versión estable" :
      stop ? "Frenar el despliegue" : share === 1 ? "Vigilar la versión publicada" : "Continuar la evaluación";
    find("#budget").textContent = number(errors) + " de " + allowed + " errores permitidos · " + number(used) + " % del presupuesto";
    const reason = !share ? "Asigna tráfico a la candidata para compararlas." :
      candidate > stable*2 ? "La candidata supera el doble de la tasa de error estable." :
      stop ? "Ya no queda presupuesto para más errores." : "La tasa de la candidata está dentro del límite del ejercicio.";
    find("#explain").textContent = "Éxito global del " + number(100-errors/1000) + " %. " + reason;
  }
  [traffic,rate,target].forEach(el => el.addEventListener("input", simulate));
  find("#restore").onclick = () => {
    traffic.value = 10;
    rate.value = 50;
    target.value = 100;
    simulate();
  };
  simulate();
})();
