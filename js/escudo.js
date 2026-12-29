(() => {
  "use strict";
  const canvas = document.querySelector("#shield");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const root = document.documentElement;
  const levels = [...document.querySelectorAll("#levels a")];
  const {sin, cos, PI} = Math;
  const tau = 2*PI;
  const phi = (1+Math.sqrt(5))/2;
  const radius = Math.sqrt(1+phi*phi);
  const vertices = [];
  for (const a of [-1,1]) for (const b of [-phi,phi]) {
    vertices.push([0,a,b],[a,b,0],[b,0,a]);
  }
  // Los vértices separados por dos unidades forman las aristas del icosaedro.
  const adjacent = (a,b) => Math.abs(Math.hypot(...vertices[a].map((v,i)=>v-vertices[b][i]))-2)<.001;
  const faces = [];
  for (let a=0;a<12;a++) for (let b=a+1;b<12;b++) for (let c=b+1;c<12;c++) {
    if (adjacent(a,b)&&adjacent(b,c)&&adjacent(c,a)) faces.push([a,b,c]);
  }
  const dust = Array.from({length:185},()=>[Math.random(),Math.random(),Math.random()]);
  let frame, last=0, time=0, width, height, visible=true;
  let yaw=0, pitch=0, tx=0, ty=0;
  function glow(x,y,r,center,mid) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,center);
    g.addColorStop(.32,mid);
    g.addColorStop(1,"#f6003800");
    ctx.fillStyle=g;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function dot(x,y,r,fill) {
    ctx.fillStyle=fill;
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fill();
  }
  function line(points,color,size=1,fill=null) {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle=fill;
      ctx.fill();
    }
    ctx.lineWidth=size;
    ctx.strokeStyle=color;
    ctx.stroke();
  }
  function project([x,y,z]) {
    const a=time*.29+yaw+.4, b=.32*sin(time*.48)+pitch+.27;
    const u=x*cos(a)-z*sin(a), v=z*cos(a)+x*sin(a);
    const depth=(y*sin(b)+v*cos(b))/radius;
    const scale=137/(radius*(1-depth*.15));
    return [u*scale,(y*cos(b)-v*sin(b))*scale,depth];
  }
  function rings(front) {
    levels.forEach((level,i)=>{
      const active=level.classList.contains("complete");
      const r=181+i*15;
      ctx.save();
      ctx.rotate((i-1.5)*.44+yaw*.28+.12*sin(time*.6+i));
      ctx.scale(1,.27+.06*sin(i+time*.48+pitch));
      const start=front ? 0 : PI;
      ctx.beginPath();
      ctx.arc(0,0,r,start,start+PI);
      ctx.strokeStyle=active?"#ffb3c5":front?"#fe406888":"#fa3e624a";
      ctx.lineWidth=active?3:1.9;
      ctx.stroke();
      ctx.setLineDash([1,5]);
      ctx.beginPath();
      ctx.arc(0,0,r+5,start,start+PI);
      ctx.strokeStyle=active?"#fff5ef":"#f68d994d";
      ctx.stroke();
      const phase=(time*(.52+i*.17)+i*1.61)%tau;
      if ((phase<PI)===front) {
        const x=r*cos(phase),y=r*sin(phase);
        ctx.setLineDash([]);
        ctx.scale(1,1/(.27+.06*sin(i+time*.48+pitch)));
        const py=y*(.27+.06*sin(i+time*.48+pitch));
        glow(x,py,active?26:14,"#fff","#ff3358bb");
        dot(x,py,active?3:2,"#ffe8e8");
      }
      ctx.restore();
    });
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    ctx.save();
    for (const [x,y,k] of dust) {
      ctx.globalAlpha=.35+.3*sin(time*1.8+28*x);
      dot(width*x+18*k*yaw,height*y+6*cos(12*y+time),k*1.45,"#ffb7c9");
    }
    ctx.globalAlpha=1;
    ctx.translate(width/2,height/2+4*sin(time));
    const scale=Math.min(width/505,height/380);
    ctx.scale(scale,scale);
    glow(0,0,190,"#ff21406b","#dc123644");
    rings(false);
    const projected=vertices.map(project);
    const ordered=faces.map(ids=>{
      const pts=ids.map(id=>projected[id]);
      return {pts,z:pts.reduce((s,p)=>s+p[2],0)/3};
    }).sort((a,b)=>a.z-b.z);
    for (const {pts,z} of ordered) {
      if(z<0) line(pts,"#d8496866",1,"#3b001e50");
    }
    // Núcleo luminoso bajo las caras de cristal.
    const energy=1+.06*sin(time*3);
    glow(0,0,120*energy,"#fff","#ff143cc4");
    glow(0,0,68*energy,"#fff","#ffadac");
    dot(0,0,15*energy,"#fffbe9");
    for(const {pts,z} of ordered) {
      if(z<0) continue;
      const [a,b,c]=pts;
      const glass=ctx.createLinearGradient(a[0],a[1],b[0],b[1]);
      glass.addColorStop(0,`rgba(255,95,120,${.13+.26*Math.abs(a[2])})`);
      glass.addColorStop(.58,"#ff174724");
      glass.addColorStop(1,"#73032c80");
      line(pts,"#ff9aaf",1.5,glass);
      const center=[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3];
      ctx.setLineDash([2,4]);
      line(pts.map(([x,y])=>[.88*x+.12*center[0],.88*y+.12*center[1]]),"#ffe1e780",.85,"#ff17330a");
      ctx.setLineDash([]);
    }
    for (const [x,y,z] of projected) {
      if(z<-.5) continue;
      glow(x,y,16,"#ffe7ef","#ff254caa");
      dot(x,y,2.6,"#fff8f3");
    }
    rings(true);
    // Destellos al alcanzar el escudo, seguidos de una dispersión radial.
    for(let i=0;i<14;i++){
      const angle=i*2.4+.12*time;
      const p=(time*.38+i*.271)%1;
      const distance=146+145*Math.max(0,.8-p);
      const x=distance*cos(angle),y=distance*sin(angle);
      ctx.globalAlpha=Math.min(1,p*4,(1-p)*5);
      if(p<.8){
        line([[x,y],[x+12*cos(angle),y+12*sin(angle)]],"#ff45699a",1.3);
        dot(x,y,1.6,"#ffcccc");
      }else{
        const t=(p-.8)*5;
        glow(x,y,22*(1-t)+1,"#ffe0e4","#ff254c88");
        for(let j=-2;j<=2;j++)dot(x+30*t*cos(angle+j*.68),y+30*t*sin(angle+j*.68),1.4,"#ffe7e0");
      }
    }
    ctx.restore();
  }
  function tick(now) {
    if (now-last>=32) {
      time+=Math.min(65,now-last)/1000;
      last=now;
      yaw+=(tx-yaw)*.08;
      pitch+=(ty-pitch)*.08;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !root.classList.contains("still")) frame=requestAnimationFrame(tick);
    else if (width) draw();
  }
  canvas.addEventListener("pointermove",e=>{tx=(e.offsetX/width-.5)*1.65;ty=e.offsetY/height-.5;});
  canvas.addEventListener("pointerleave",()=>{tx=ty=0;});
  new ResizeObserver(()=>{
    const ratio = .72; // Grano de píxel suave para la figura de la ruta.
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    canvas.width=width*ratio;
    canvas.height=height*ratio;
    ctx.scale(ratio,ratio);
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  const observer=new MutationObserver(sync);
  for(const el of [root,...levels]) observer.observe(el,{attributes:true,attributeFilter:["class"]});
  document.addEventListener("visibilitychange",sync);
})();
