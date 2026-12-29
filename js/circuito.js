(() => {
  const header = document.querySelector(".site-header");
  const stack = document.querySelector("#stack");
  const canvas = document.querySelector("#circuit");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w, h, x, y, scale, frame, previous = 0, t = 0;
  let visible = true, target = 0, drift = 0;
  const stars = Array.from({ length: 175 }, () => [Math.random(), Math.random(), Math.random()]);
  const wires = [];

  function resize() {
    const box = stack.getBoundingClientRect();
    const bounds = header.getBoundingClientRect();
    w = bounds.width;
    h = bounds.height;
    const ratio = Math.min(devicePixelRatio, 1.5);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.scale(ratio, ratio);
    scale = box.width / 560;
    x = box.left - bounds.left + scale * 228;
    y = box.top - bounds.top + scale * 233;
    wires.length = 0;
    // Pistas con giros de 45 grados que se abren desde las capas.
    for (const side of [-1, 1]) {
      for (let n = 0; n < 22; n++) {
        const dy = (n - 10.5) * 13;
        const bend = 115 + Math.abs(dy) * .42 + (n % 4) * 13;
        const end = dy * 1.75;
        const path = new Path2D();
        path.moveTo(0, dy);
        path.lineTo(side * bend, dy);
        path.lineTo(side * (bend + Math.abs(end - dy)), end);
        path.lineTo(side * 620, end);
        wires.push({ path, side, bend, dy, end, n });
      }
    }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#ffb15b";
    for (const [a,b,c] of stars) {
      ctx.globalAlpha = .32 + Math.sin(t * 2 + 60 * a) * .26;
      ctx.beginPath();
      ctx.arc(a*w + drift*c*18, b*h + Math.sin(t + b*8)*9, .3+c*c*1.35, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.translate(x,y);
    ctx.scale(scale,scale);
    for (const {path,side,bend,dy,end,n} of wires) {
      const light = ctx.createLinearGradient(0,0,side*570,0);
      light.addColorStop(0,"#ffae5b");
      light.addColorStop(.35,"#ff6227");
      light.addColorStop(.7,side === -1 ? "#ff642400" : "#ff5423aa");
      light.addColorStop(1,"#ff542300");
      ctx.strokeStyle = light;
      ctx.lineWidth = 1;
      ctx.globalAlpha = .36;
      ctx.stroke(path);
      const speed = t * (62 + (n%5)*22);
      ctx.lineDashOffset = (n%2 ? speed : -speed) + n*111;
      ctx.setLineDash([3, 5, 30, 410]);
      ctx.globalAlpha = .92;
      ctx.lineWidth = 2.5;
      ctx.stroke(path);
      ctx.setLineDash([]);
      ctx.globalAlpha = .58;
      ctx.beginPath();
      ctx.arc(side*(bend+Math.abs(end-dy)),end,2,0,Math.PI*2);
      ctx.fill();
    }

    // Órbitas elípticas con estelas que siguen la inclinación del puntero.
    for (let j = 0; j < 3; j++) {
      ctx.save();
      ctx.rotate((j-1)*.63 + drift*.16 + Math.sin(t*.48)*.1);
      const radius = 240 + j*12;
      ctx.strokeStyle = j === 1 ? "#ff7941" : "#ffb962";
      ctx.lineWidth = 1;
      ctx.globalAlpha = .25;
      ctx.beginPath();
      ctx.ellipse(0,0,radius,105,0,0,Math.PI*2);
      ctx.stroke();
      const angle = t*(.6+j*.16) + j*2.1;
      for (let k=0;k<30;k++) {
        const a = angle - k*.016;
        ctx.globalAlpha = (1-k/30)**2;
        ctx.beginPath();
        ctx.arc(radius*Math.cos(a),105*Math.sin(a),k ? 1.1 : 3,0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function tick(now) {
    if (now - previous >= 32) {
      t += Math.min(64,now-previous)*.001;
      previous = now;
      drift += (target-drift)*.08;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !document.documentElement.classList.contains("still"))
      frame = requestAnimationFrame(tick);
  }
  header.addEventListener("pointermove", e => { target = e.clientX/w*2-1; });
  header.addEventListener("pointerleave", () => { target = 0; });
  new ResizeObserver(resize).observe(header);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(header);
  new MutationObserver(sync).observe(document.documentElement, { attributes:true, attributeFilter:["class"] });
  document.addEventListener("visibilitychange",sync);
})();
