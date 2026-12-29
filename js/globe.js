// Proyección ortográfica. Se calculan los puntos de tierra una sola vez.
window.createGlobe = function (canvas) {
  "use strict";

  const ctx = canvas.getContext("2d");
  const rad = Math.PI / 180;
  function unit(lat, lon) {
    return [
      Math.cos(lat * rad) * Math.sin(lon * rad),
      Math.sin(lat * rad),
      Math.cos(lat * rad) * Math.cos(lon * rad)
    ];
  }

  const points = [];
  for (const [lat, ...edges] of window.landRows) {
    const step = 1.5 / Math.cos(lat * rad);
    for (let i = 0; i < edges.length; i += 2) {
      for (let lon = Math.ceil(edges[i] / step) * step; lon < edges[i + 1]; lon += step) {
        points.push(unit(lat, lon));
      }
    }
  }

  // Cada conexión sigue un arco sobre la esfera, con altura máxima en la mitad.
  const cities = [
    [4.7, -74], [40.7, -74], [51.5, -.1], [-23.5, -46.6], [6.5, 3.4],
    [25, 55], [1.3, 103.8], [35.7, 139.7], [-34, 151], [37.8, -122.4], [19.4, -99.1]
  ].map(([lat, lon]) => unit(lat, lon));
  const links = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 2], [2, 5], [5, 6],
    [6, 8], [7, 6], [7, 9], [9, 10], [10, 0], [9, 1], [4, 5]];
  const routes = links.map(([a, b]) => Array.from({ length: 65 }, (_, i) => {
    const u = i / 64;
    const vector = cities[a].map((v, k) => v * (1 - u) + cities[b][k] * u);
    const length = Math.hypot(...vector);
    return vector.map(v => v * (1 + .26 * Math.sin(Math.PI * u)) / length);
  }));

  let r, sea, land;
  let rotation = 0;
  let drag;
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, start: event.clientX, angle: rotation };
  });
  canvas.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    rotation = drag.angle + (event.clientX - drag.start) / r;
    if (document.documentElement.classList.contains("still")) draw(lastTime, lastOffset);
  });
  canvas.addEventListener("lostpointercapture", () => { drag = null; });

  let lastTime = 0, lastOffset = 0;
  function resize(ratio) {
    if (!ctx) return;
    const size = canvas.clientWidth;
    canvas.width = canvas.height = Math.round(size * ratio);
    ctx.scale(ratio, ratio);
    ctx.translate(size / 2, size / 2);
    r = size * .39;
    sea = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    sea.addColorStop(0, "#091336f2");
    sea.addColorStop(.72, "#152063eb");
    sea.addColorStop(.95, "#254bbcce");
    sea.addColorStop(1, "#609dffe0");
    land = ctx.createLinearGradient(-r, -r * .4, r, r * .4);
    land.addColorStop(0, "#55fff3");
    land.addColorStop(.45, "#7dcaff");
    land.addColorStop(1, "#d09aff");
  }

  function draw(time, offset) {
    if (!ctx || !r) return;
    lastTime = time;
    lastOffset = offset;
    ctx.clearRect(-2 * r, -2 * r, 4 * r, 4 * r);
    const turn = .93 - time * .31 + rotation;
    const c = Math.cos(turn), s = Math.sin(turn);
    const tilt = .32 + offset * .22;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    let x, y, z;
    function project(point) {
      const depth = point[2] * c - point[0] * s;
      x = r * (point[0] * c + point[2] * s);
      y = r * (depth * st - point[1] * ct);
      z = point[1] * st + depth * ct;
    }

    ctx.fillStyle = sea;
    ctx.shadowColor = "#447dff";
    ctx.shadowBlur = r * .25;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#a5dcff";
    ctx.lineWidth = .8;
    ctx.stroke();

    ctx.fillStyle = land;
    ctx.beginPath();
    for (const point of points) {
      project(point);
      if (z <= 0) continue;
      const size = r * (.003 + .0046 * z);
      ctx.moveTo(x + size, y);
      ctx.arc(x, y, size, 0, Math.PI * 2);
    }
    ctx.fill();

    routes.forEach((route, index) => {
      const head = Math.floor((time * .8 + index * .37) % 1 * route.length);
      let visible = false;
      ctx.beginPath();
      for (const point of route) {
        project(point);
        if (z < 0 && x*x + y*y < r*r) {
          visible = false;
          continue;
        }
        if (visible) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        visible = true;
      }
      ctx.strokeStyle = index % 2 ? "#98fffabc" : "#dba8ffce";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      project(route[head]);
      if (z >= 0 || x*x + y*y >= r*r) {
        ctx.fillStyle = "white";
        ctx.shadowColor = "#7ceaff";
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.arc(x, y, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });

    cities.forEach((point, index) => {
      project(point);
      if (z <= 0) return;
      const phase = (time * 1.3 + index * .3) % 1;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(124,255,249," + (1 - phase) + ")";
      ctx.beginPath();
      ctx.arc(x, y, 4 + phase * 11, 0, Math.PI * 2);
      ctx.stroke();
    });
  }
  return { draw, resize };
};
