(() => {
  "use strict";
  const canvas = document.querySelector("#knot");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const tau = Math.PI * 2;
  const { sin, cos } = Math;
  const count = 288;
  const root = document.documentElement;
  const stars = Array.from({length: 180}, () => [Math.random(), Math.random(), Math.random()]);
  const colors = ["#d492ff", "#ff62c3", "#9571ff", "#ffe2fc"];
  let width, height, frame, last = 0, time = 0, visible = true;
  let tilt = 0, angle = 0, targetTilt = 0, targetAngle = 0;

  // Eje de un nudo de trébol. Cada sección gira en el plano normal a la curva.
  const curve = Array.from({length: count}, (_, i) => {
    const u = tau * i / count;
    const dx = cos(u) + 4*cos(2*u), dy = -sin(u) + 4*sin(2*u), dz = -3*cos(3*u);
    const planar = Math.hypot(dx,dy), len = Math.hypot(planar,dz);
    return {
      u, x: sin(u) + 2*sin(2*u), y: cos(u) - 2*cos(2*u), z: -sin(3*u),
      nx: -dy/planar, ny: dx/planar,
      bx: -dx*dz/(planar*len), by: -dy*dz/(planar*len), bz: planar/len
    };
  });
  function draw() {
    const size = Math.min(width / 7.6, height / 6.95);
    ctx.clearRect(0,0,width,height);
    ctx.save();
    ctx.fillStyle = "#ffcdfb";
    for (const [x,y,z] of stars) {
      ctx.globalAlpha = .38 + .35*sin(time*1.6+x*25);
      ctx.fillRect(width*x+angle*z*21,height*y+sin(time+y*17)*6,z*2,z*2);
    }
    ctx.translate(width*.5, height*.54);
    ctx.rotate(.09*sin(time*.52) + angle*.22);
    const a = tilt + .22*sin(time*.67), b = angle + .35*cos(time*.5);
    const ca=cos(a), sa=sin(a), cb=cos(b), sb=sin(b);
    const lanes = width < 450 ? 23 : 34;
    const rings = curve.map(p => {
      const points = [];
      const twist = p.u*4 - time*.95;
      const radius = .48 + .065*sin(p.u*6-time*2.6);
      for (let j=0; j<=lanes; j++) {
        const phase = tau*j/lanes + twist;
        const r = j===lanes ? 0 : radius * (1+.12*cos(3*phase-twist));
        const n = r*cos(phase), v = r*sin(phase);
        const x = p.x+p.nx*n+p.bx*v, y = p.y+p.ny*n+p.by*v, z = p.z+p.bz*v;
        const depth = z*cb-x*sb;
        points.push([(x*cb+z*sb)*size, (y*ca-depth*sa)*size, depth*ca+y*sa]);
      }
      return points;
    });
    const gradient = ctx.createLinearGradient(-size*3,-size*2,size*2.5,size*2);
    gradient.addColorStop(0,"#8f59ff");
    gradient.addColorStop(.38,"#e57cff");
    gradient.addColorStop(.66,"#ff60bd");
    gradient.addColorStop(1,"#ab62ff");

    // Se dibujan primero los tramos más alejados para conservar los cruces.
    const stride = 12;
    const order = Array.from({length:count/stride}, (_,i) => i*stride);
    const depth = i => rings[i+stride/2][lanes][2];
    order.sort((i,j) => depth(i)-depth(j));
    ctx.lineJoin = "round";
    function trace(start, lane) {
      ctx.beginPath();
      for (let i=start; i<=start+stride; i++) {
        const [x,y] = rings[i%count][lane];
        ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    for (const start of order) {
      ctx.globalAlpha = .92;
      ctx.strokeStyle = "#210d33";
      ctx.lineWidth = size*.89;
      trace(start,lanes);
      ctx.strokeStyle = gradient;
      ctx.globalAlpha = .15;
      ctx.lineWidth = size*1.1;
      trace(start,lanes);
      for (let j=0; j<lanes; j++) {
        ctx.globalAlpha = .38 + .17*cos(tau*j/lanes+time) + depth(start)*.1;
        ctx.lineWidth = j%6===0 ? 1.45 : .72;
        trace(start,j);
      }
      for (let i=start; i<start+stride; i++) {
        for (let j=i%3; j<lanes; j+=3) {
          const [x,y] = rings[i][j];
          const pulse = Math.max(0,cos(curve[i].u*3-time*3+j*.05)) ** 16;
          ctx.globalAlpha = .6+pulse*.4;
          ctx.fillStyle = pulse>.4 ? "#fff5fc" : colors[(i+j)%4];
          const r = .65 + pulse*.9;
          ctx.fillRect(x-r,y-r,2*r,2*r);
        }
      }
    }
    ctx.globalCompositeOperation = "lighter";
    for (let i=0;i<12;i++) {
      const index = (time*31+i*count/12)%count;
      const j = i%lanes, p=rings[Math.floor(index)][j], q=rings[Math.ceil(index)%count][j];
      const fraction = index%1;
      const x=p[0]+(q[0]-p[0])*fraction, y=p[1]+(q[1]-p[1])*fraction;
      const glow = ctx.createRadialGradient(x,y,0,x,y,19);
      glow.addColorStop(0,"#fff"); glow.addColorStop(.15,"#ffa7e7"); glow.addColorStop(1,"#dc44ff00");
      ctx.globalAlpha = .9;
      ctx.fillStyle = glow;
      ctx.fillRect(x-19,y-19,38,38);
    }
    ctx.restore();
  }

  function tick(now) {
    if (now-last >= 32) {
      time += Math.min(64,now-last)/1000;
      last=now;
      angle += (targetAngle-angle)*.07;
      tilt += (targetTilt-tilt)*.07;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !root.classList.contains("still")) frame=requestAnimationFrame(tick);
  }
  canvas.addEventListener("pointermove", event => {
    targetAngle = (event.offsetX/width-.5)*1.35;
    targetTilt = (.5-event.offsetY/height)*1.1;
  });
  canvas.addEventListener("pointerleave", () => { targetAngle=targetTilt=0; });
  new ResizeObserver(() => {
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    const ratio = .72; // Grano de píxel suave para la figura de la ruta.
    canvas.width=width*ratio;
    canvas.height=height*ratio;
    ctx.scale(ratio,ratio);
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; sync(); }).observe(canvas);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:["class"]});
  document.addEventListener("visibilitychange",sync);
})();
