(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const canvas = header.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const globe = window.createGlobe(header.querySelector(".globe"));
  const toggle = header.querySelector(".motion-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "ruta-profesional-qa-motion";
  let paused = false;
  try { paused = localStorage.getItem(key) === "paused"; } catch { /* Solo esta sesión. */ }

  let visible = true;
  let frame, previous = 0, time = 0;
  let width, height, gradient;
  let target = 0, offset = 0;
  const stars = Array.from({ length: 165 }, () => ({
    x: Math.random(), y: Math.random(), radius: .25 + Math.random() ** 3 * 1.45
  }));

  function resize() {
    if (!ctx) return;
    width = header.clientWidth;
    height = header.clientHeight;
    const ratio = Math.min(devicePixelRatio, 1.5);
    globe.resize(ratio);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(ratio, ratio);
    gradient = ctx.createLinearGradient(0, 0, width, 0);
    ["#6154ff", "#2edfff", "#42ffe8", "#5274ff", "#9146ff", "#f080ff"]
      .forEach((color, i) => gradient.addColorStop(i / 5, color));
    paint();
  }

  function paint() {
    globe.draw(time, offset);
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#a3dbff";
    for (const star of stars) {
      ctx.globalAlpha = .38 + .29 * Math.sin(star.x * 100 + time * 2);
      ctx.beginPath();
      ctx.arc(width * star.x, height * star.y + Math.sin(time + star.x * 9) * 8, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dos haces de curvas cúbicas. Los puntos de control se mueven en fases distintas.
    const mobile = width <= 900;
    const base = mobile ? height * .77 : height * .94;
    const amplitude = mobile ? 90 : height * .28;
    const lines = mobile ? 26 : 44;
    ctx.strokeStyle = gradient;
    for (let band = 0; band < 2; band++) {
      const phase = time + band * 2.8;
      for (let i = 0; i <= lines; i++) {
        const u = i / lines;
        const sway = Math.sin(phase + u * 2);
        ctx.beginPath();
        ctx.moveTo(-2, base + amplitude * (.32 * sway - u * .5));
        ctx.bezierCurveTo(
          width * .19, base + amplitude * (.65 * Math.cos(phase) + u * .6),
          width * .34, base + amplitude * (1.5 - u * 1.3 + offset),
          width * .58, base - amplitude * (.42 + .42 * sway + offset * .5)
        );
        ctx.bezierCurveTo(
          width * .82, base - amplitude * (2.34 + .84 * sway + 2 * offset - u * 1.3),
          width * .85, base + amplitude * (1.45 * Math.cos(phase + u) - u),
          width + 2, base - amplitude * (1.8 + .88 * Math.cos(phase + u * 2))
        );
        ctx.lineWidth = i % 11 === 0 ? 1.45 : .75;
        ctx.globalAlpha = i % 11 === 0 ? .58 : .23;
        ctx.stroke();
        if (i % 6 === 0) {
          ctx.globalAlpha = .048;
          ctx.lineWidth = 22;
          ctx.stroke();
        }
      }
    }
  }

  function tick(now) {
    if (now - previous >= 32) {
      time += Math.min(now - previous, 60) * .00052;
      previous = now;
      offset += (target - offset) * .075;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    const still = paused || reduced.matches;
    root.classList.toggle("still", still);
    toggle.hidden = reduced.matches;
    toggle.title = paused ? "Activar animaciones" : "Pausar animaciones";
    toggle.setAttribute("aria-label", toggle.title);
    if (!still && ctx && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    try { localStorage.setItem(key, paused ? "paused" : "on"); } catch { /* Solo esta sesión. */ }
    sync();
  });
  header.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") target = .55 - (event.clientY - header.getBoundingClientRect().top) / height;
  });
  header.addEventListener("pointerleave", () => { target = 0; });
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  new ResizeObserver(resize).observe(header);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(header);
  sync();

  // El contenido permanece visible si el navegador no ejecuta las animaciones.
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      target.classList.add("arrived");
    }
  }, { rootMargin: "0px 0px -6%" });
  document.querySelectorAll("#career-wheel, .certification-card, .group-heading")
    .forEach(element => reveal.observe(element));
  document.querySelectorAll(".cert-segment").forEach((link, i) => {
    link.style.setProperty("--delay", (i * 23) + "ms");
  });

  document.querySelector("#certification-groups").addEventListener("change", event => {
    const input = event.target;
    if (!input.checked || root.classList.contains("still")) return;
    const box = input.nextElementSibling;
    for (let i = 0; i < 10; i++) {
      const spark = document.createElement("i");
      spark.style.setProperty("--angle", (i * 36) + "deg");
      box.append(spark);
      setTimeout(() => spark.remove(), 750);
    }
  });
})();
