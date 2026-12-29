(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const portfolio = window.ISTQB_PORTFOLIO.groups.flatMap(g => g.certifications);
  const routes = [
    {id:"qa",name:"Ruta Profesional QA",color:"#73bcff",items:portfolio,
      description:"Recorre las certificaciones de ISTQB, desde los fundamentos de las pruebas hasta las especializaciones.",
      related:["ia","devops"],desktop:[12,41,1.12],mobile:[21,15,1.06]},
    {id:"sistemas",name:"Diseño de sistemas",color:"#ffbf73",items:window.rutaSistemas,
      description:"Diseña una plataforma de venta de entradas y aprende a escalarla con cachés, colas y sistemas distribuidos.",
      related:["devops","ciberseguridad"],desktop:[32,19,1],mobile:[73,13,.97]},
    {id:"ia",name:"Inteligencia artificial",color:"#c597ff",items:window.rutaIA,
      description:"Descubre cómo aprenden los modelos, experimenta con una regresión y sigue el camino hasta la puesta en producción.",
      related:["qa","datos"],desktop:[36,72,1.04],mobile:[25,50,.97]},
    {id:"devops",name:"DevOps",color:"#53f1cf",items:window.rutaDevOps,
      description:"Lleva una API desde el primer contenedor hasta la nube y ensaya un despliegue gradual con un presupuesto de error.",
      related:["sistemas","ciberseguridad"],desktop:[68,19,1.08],mobile:[79,48,1.03]},
    {id:"ciberseguridad",name:"Ciberseguridad",color:"#ff7585",items:window.rutaCiberseguridad,
      description:"Protege una tienda digital, reparte un presupuesto limitado y ensaya la recuperación del servicio tras un incidente.",
      related:["sistemas","devops"],desktop:[87,50,1.02],mobile:[24,78,1]},
    {id:"datos",name:"Ingeniería de Datos",color:"#ffdf58",items:window.rutaDatos,
      description:"Convierte pedidos en un informe fiable con SQL y Python. Practica cargas incrementales, eventos tardíos y recuperación de datos.",
      related:["sistemas","ia"],desktop:[63,72,1.03],mobile:[75,78,1.04]}
  ];
  const byId = id => routes.find(r => r.id === id);
  const total = routes.reduce((n,r) => n + r.items.length,0);
  const sprite = r => `<span class="sprite"><img alt="" src="assets/atlas/${r.id}.png?v=icons48"></span>`;
  const bar = (done,n) => `<span class="bar" style="--value:${100*done/n}%"><i></i></span>`;
  function read(key) {
    try {return localStorage.getItem(key)} catch {return null}
  }
  function refresh() {
    for (const r of routes) {
      const qa = r.id === "qa";
      let data;
      try {data = JSON.parse(read(qa ? "ruta-profesional-qa-istqb-v1" : "ruta-"+r.id+"-v1"))} catch {}
      const checked = item => qa ? !!data?.[item.id] : Array.isArray(data) && data.includes(item.id);
      r.done = r.items.filter(checked).length;
      r.count = r.done+" / "+r.items.length;
      r.unit = qa ? "certificaciones" : "lecturas";
      r.next = r.items.find(item => !checked(item));
      r.url = r.id+".html";
      r.resume = r.url + (r.next && r.done ? "#" + (qa ? "cert-" : "") + r.next.id : "");
    }
    const completed = routes.reduce((n,r) => n+r.done,0);
    const last = byId(read("atlas-last"));
    const pending = r => r?.done && r.next;
    const resume = pending(last) ? last : routes.find(pending);
    $(".dock").innerHTML = resume ?
      `<a href="${resume.resume}">${icon("orbit")} Continuar · ${resume.name} ${icon("arrow")}</a>` :
      `<a href="#progreso">${icon("stats")} Progreso global ${bar(completed,total)}<small>${completed} / ${total}</small>${icon("arrow")}</a>`;
    routes.forEach(r => {
      const node = $("#"+r.id+"-icon");
      node.style.setProperty("--arc", (r.done / r.items.length)*360+"deg");
      node.querySelector("small").innerHTML = bar(r.done,r.items.length) + r.count;
      node.setAttribute("aria-label",r.name+", "+r.done+" de "+r.items.length+" "+r.unit);
    });
    const view = ["#rutas","#progreso"].includes(location.hash) ? location.hash : "#universo";
    document.querySelectorAll("nav a").forEach(a => {
      if (a.hash === view) a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    const progress = view === "#progreso";
    const panel = $("#panel");
    $("#universe").hidden = view !== "#universo";
    panel.hidden = !$("#universe").hidden;
    if (!panel.hidden) {
      panel.innerHTML = `<div class="intro"><h1>${progress ? "Mi <span>progreso</span>" : "Rutas de <span>aprendizaje</span>"}</h1>
        <p>${progress ? "Tu avance se guarda en este navegador. Los módulos opcionales se cuentan aparte." : "Elige una ruta para explorar sus materiales y ejercicios."}</p></div>
        ${progress ? `<div class="summary">${icon("stats")}<b>${completed} / ${total}</b>${bar(completed,total)}<b>${Math.round(100*completed/total)}%</b></div>` : ""}
        ${routes.map(r => `<a class="row ${r.id}" style="--tint:${r.color}" href="${progress?r.resume:r.url}">
          ${sprite(r)}<div><strong>${r.name}</strong><p>${progress ? (!r.next?"Completada · Repasar":(r.done?"Continuar":"Empezar")+" · "+(r.next.title||r.next.name)) : r.description}</p></div>
          <div class="meter"><small>${progress?r.count:r.items.length+" "+r.unit}</small>${bar(r.done,r.items.length)}</div>${icon("arrow")}</a>`).join("")}`;
    }
  }
  const modal = $("dialog");
  function show(r) {
    const detail = $("#detail");
    detail.className = r.id;
    detail.style.setProperty("--tint",r.color);
    detail.innerHTML = `${sprite(r)}<h2 id="detail-title">${r.name}</h2><p>${r.description}</p>
      <small>${r.count} ${r.unit}</small>${bar(r.done,r.items.length)}
      <a class="action" href="${r.resume}">${!r.next?"Repasar":r.done?"Continuar":"Explorar"} la ruta ${icon("arrow")}</a>
      <div class="chips"><small>Rutas relacionadas</small>${r.related.map(byId).map(other => `<a href="${other.url}"><img alt="" src="assets/atlas/${other.id}.png?v=icons48">${other.name}</a>`).join("")}</div>`;
    modal.showModal();
  }
  $("#close").onclick = () => modal.close();
  modal.onclick = e => {if(e.target === modal) modal.close()};
  for (const r of routes) {
    const el = document.createElement("button");
    el.id = r.id+"-icon";
    el.className = "route-icon "+r.id;
    el.setAttribute("aria-haspopup","dialog");
    el.style.cssText = `--tint:${r.color};--delay:-${routes.indexOf(r)*2.7}s`;
    el.innerHTML = sprite(r)+`<span class="label">${r.name}<small></small></span>`;
    el.onclick = () => show(r);
    const highlight = active => {
      for (const path of document.querySelectorAll(".link-"+r.id)) path.classList.toggle("active",active);
    };
    el.onpointerenter = el.onfocus = () => highlight(true);
    el.onpointerleave = el.onblur = () => highlight(false);
    $("#route-icons").append(el);
  }
  refresh();
  window.addEventListener("hashchange",() => {modal.close();refresh();scrollTo(0,0)});
  window.addEventListener("storage",refresh);
  window.addEventListener("pageshow",() => {modal.close();refresh()});

  // Solve each ellipse through its icon after rotating into the orbital plane.
  const map = $(".map");
  function layout() {
    const w = map.clientWidth, h = map.clientHeight;
    if (!w || !h) return;
    const narrow = matchMedia("(max-width:760px)").matches;
    const cy = parseFloat(getComputedStyle(map).getPropertyValue("--cy"));
    $(".orbits").innerHTML = routes.map((r,i) => {
      const [x,y,size] = narrow ? r.mobile : r.desktop;
      const el = $("#"+r.id+"-icon");
      el.style.setProperty("--scale",size);
      el.style.setProperty("--x",x+"%");
      el.style.setProperty("--y",y+"%");
      const deg = narrow ? 17 : -8;
      const a = deg*Math.PI/180;
      const dx = (x-50)*w/100, dy = (y-cy)*h/100;
      const ratio = narrow ? 1.15 : [.37,.48,.54,.64,.41,.49][i]*h/w*2;
      const rx = Math.hypot(dx*Math.cos(a)+dy*Math.sin(a),(dy*Math.cos(a)-dx*Math.sin(a))/ratio);
      const ellipse = `cx="${w/2}" cy="${h*cy/100}" rx="${rx}" ry="${rx*ratio}" transform="rotate(${deg} ${w/2} ${h*cy/100})"`;
      return `<ellipse ${ellipse}/><ellipse class="track" ${ellipse} pathLength="100" style="--tint:${r.color};animation-duration:${24+i*6}s;animation-delay:-${i*11+4}s"/>`;
    }).join("");
    const pairs = new Set();
    for (const route of routes) {
      for (const id of route.related) {
        const key = [route.id,id].sort().join("-");
        if (pairs.has(key)) continue;
        pairs.add(key);
        const line = document.createElementNS("http://www.w3.org/2000/svg","line");
        line.setAttribute("class","link-"+route.id+" link-"+id);
        const coords = narrow ? "mobile" : "desktop";
        [route,byId(id)].forEach((r,i) => {
          line.setAttribute("x"+(i+1),r[coords][0]+"%");
          line.setAttribute("y"+(i+1),r[coords][1]+"%");
        });
        $(".orbits").append(line);
      }
    }
  }
  new ResizeObserver(layout).observe(map);
  layout();

  const canvas = $("#stars");
  const ctx = canvas.getContext("2d");
  const stars = Array.from({length:1650},() => [Math.random(),Math.random(),Math.random()**6,Math.random()*6]);
  let w,h,frame,then=0,time=0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const paused = () => reduced.matches || document.documentElement.classList.contains("still");
  function paint(now) {
    if (!paused()) frame = requestAnimationFrame(paint);
    if (now && now-then<33) return;
    if (now) {time+=Math.min(now-then,60);then=now}
    ctx.clearRect(0,0,w,h);
    for (let i=0;i<Math.min(stars.length, w*h/780);i++) {
      const [u,v,z,t] = stars[i];
      const x = (u*w+time*.0007*(1+z))%w, y=v*h, r=.45+z*1.12;
      ctx.globalAlpha=.55+.36*Math.sin(t+time*.001);
      ctx.fillStyle = i%3 ? "#e9f4ff" : "#95baff";
      ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
      if(z>.936) {
        ctx.fillRect(x-.4,y-5,.8,10);ctx.fillRect(x-5,y-.4,10,.8);
      }
    }
    const phase = (time+900)%9100;
    if(phase<1450) {
      const x = w*(.88-.42*phase/1450),y=h*(.04+.3*phase/1450);
      const tail = ctx.createLinearGradient(x,y,x+w*.12,y-h*.086);
      tail.addColorStop(0,"#dcf5ff");tail.addColorStop(1,"#75afff00");
      ctx.globalAlpha=Math.sin(Math.PI*phase/1450);
      ctx.strokeStyle=tail;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w*.12,y-h*.086);ctx.stroke();
    }
  }
  function control(id,label,glyph) {
    $(id).title=label;
    $(id).setAttribute("aria-label",label);
    $(id+" use").setAttribute("href","#"+glyph);
  }
  function start() {
    cancelAnimationFrame(frame);
    control("#motion",paused()?"Activar animaciones":"Pausar animaciones",paused()?"play":"pause");
    paint(0);
  }
  $("#motion").onclick=()=>{
    const off = document.documentElement.classList.toggle("still");
    try {localStorage.setItem("ruta-profesional-qa-motion",off?"paused":"on")} catch {}
    start();
  };
  reduced.addEventListener("change",start);
  new ResizeObserver(()=>{
    w=canvas.clientWidth;h=canvas.clientHeight;
    const ratio=Math.min(2,devicePixelRatio);
    canvas.width=w*ratio;canvas.height=h*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    start();
  }).observe(canvas);
  if(document.fullscreenEnabled) {
    $("#screen").hidden=false;
    const sync=()=>control("#screen",document.fullscreenElement?"Salir de pantalla completa":"Pantalla completa",document.fullscreenElement?"shrink":"expand");
    sync();
    document.addEventListener("fullscreenchange",sync);
    $("#screen").onclick=async()=>{
      try {
        if(document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {$("#screen").hidden=true}
    };
  }
})();
