(() => {
  "use strict";
  const canvas = document.querySelector("#infra");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const root = document.documentElement;
  const levels = [...document.querySelectorAll("#levels a")];
  const {sin,cos,PI} = Math;
  const tau = PI*2;
  let frame, last = 0, time = 0, visible = true, width, height;
  let yaw = 0, tilt = 0, targetYaw = 0, targetTilt = 0;
  const stars = Array.from({length:140}, () => [Math.random(),Math.random(),Math.random()]);

  function line(points, color, weight=1, fill=null) {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = weight;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function glow(x,y,size,color) {
    const light = ctx.createRadialGradient(x,y,0,x,y,size);
    light.addColorStop(0,color);
    light.addColorStop(1,"#14ec9200");
    ctx.fillStyle = light;
    ctx.fillRect(x-size,y-size,2*size,2*size);
  }

  // Proyecta las cuatro esquinas de cada cara y pinta las paredes visibles.
  function box(x,y,size,h,angle,bright,cap=false) {
    const corners = Array.from({length:4},(_,i)=>{
      const a = angle+i*PI/2;
      return [x+size*cos(a),y+size*sin(a)*.48];
    });
    const edge = bright ? "#aeffbf" : "#45e4b4";
    const top = corners.map(([a,b])=>[a,b-h]);
    corners.forEach(([ax,ay],i)=>{
      const next=(i+1)%4;
      const [bx,by] = corners[next];
      if (ax<=bx) return;
      const side=ctx.createLinearGradient(ax,ay,bx,by);
      side.addColorStop(0,bright ? "#3ae892" : "#06866c");
      side.addColorStop(1,bright ? "#057559" : "#04241f");
      line([corners[i],corners[next],top[next],top[i]],edge,.95,side);
      if (cap || ax-bx<13) return;
      for (let j=1;j<=3;j++) {
        const u = .11+j*.1;
        const px = ax+(bx-ax)*u, py = ay+(by-ay)*u-h*.5;
        ctx.fillStyle = j===1 ? "#dfff8f" : "#8cfdeb";
        ctx.fillRect(px-1.2,py-1.7,2.4,3.4);
      }
    });
    const roof=ctx.createLinearGradient(x-size,y-h,x+size,y-h);
    roof.addColorStop(0,bright?"#bcff93":"#0c8666");
    roof.addColorStop(.5,bright?"#4ff6b6":"#105344");
    roof.addColorStop(1,bright?"#02bda2":"#042d24");
    line(top,edge,1.35,roof);
    line(top.map(([a,b])=>[x+(a-x)*.75,y-h+(b-y+h)*.75]),"#c4ffe680",1,"#032f271c");
  }

  function draw() {
    ctx.clearRect(0,0,width,height);
    ctx.save();
    for (const [x,y,v] of stars) {
      ctx.globalAlpha=.3+.25*sin(time*1.7+x*20);
      ctx.fillStyle="#acffce";
      ctx.fillRect(width*x+v*yaw*20,height*y,v*2,v*2);
    }
    ctx.globalAlpha=1;
    ctx.translate(width*.5,height*.55);
    const scale=Math.min(width/570,height/414);
    ctx.scale(scale,scale);
    ctx.lineJoin="round";
    const pitch=.59+tilt*.08;
    const rotation=time*.15+yaw;
    for (const radius of [150,215,251]) {
      ctx.beginPath();
      ctx.ellipse(0,0,radius,radius*pitch,0,0,tau);
      ctx.strokeStyle=radius===215?"#64ffb858":"#73fbbc26";
      ctx.setLineDash(radius===215?[]:[2,6]);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    const nodes=Array.from({length:6},(_,i)=>{
      const a=rotation+i*tau/6;
      const x=215*cos(a),y=215*sin(a)*pitch;
      const bright=levels[i%3].classList.contains("complete");
      line([[0,0],[x*.68,y*.68],[x,y]],bright?"#b7ffa9":"#45e5be88",1.5);
      const f=(i%2 ? 1 : -1)*(time*.42+i*.17);
      for(let n=0;n<12;n++){
        const u=(f-Math.floor(f))*(1-n*.014);
        ctx.globalAlpha=1-n/12;
        ctx.fillStyle="#d5ff9b";
        ctx.fillRect(x*u-1.5,y*u-1.5,3,3);
      }
      ctx.globalAlpha=1;
      return {x,y,bright,i};
    }).sort((a,b)=>a.y-b.y);
    function server({x,y,bright,i}) {
      glow(x,y,58,bright?"#9fff81a1":"#17eea950");
      const up=9+5*sin(time*1.7+i);
      box(x,y+6,42,8,.08,false,true);
      box(x,y-up,36,22,.08,bright);
      glow(x,y-up-22,11,"#acffadad");
      ctx.fillStyle="#efffcd";
      ctx.fillRect(x-2,y-up-24,4,4);
    }
    nodes.filter(n=>n.y<0).forEach(server);
    glow(0,-40,152,"#0ceb8680");
    const angle=.13*sin(time*.75)+yaw*.38;
    for (let i=0;i<3;i++) {
      box(0,44-i*20,90-i*3,14,angle,levels[i].classList.contains("complete"));
    }
    const lift=16+6*sin(time*1.9);
    const spin=time*.35+yaw;
    glow(0,-lift-39,102,"#95ff7bc4");
    box(0,-lift,63,68,spin,true,true);
    // Aristas de la envolvente de cristal alrededor del núcleo.
    for (let i=0;i<4;i++) {
      const a=spin+i*PI/2,b=a+PI/2;
      const x=83*cos(a), y=40*sin(a)-lift+12;
      const q=83*cos(b), r=40*sin(b)-lift+12;
      line([[x,y],[x,y-92],[q,r-92]],"#b9ffcf9e",1.2);
      if(x>q)line([[x,y],[q,r]],"#b9ffcf9e");
      glow(x,y-92,9,"#efffd9");
    }
    nodes.filter(n=>n.y>=0).forEach(server);
    for(let j=0;j<3;j++){
      const a=time*.7+j*tau/3;
      glow(251*cos(a),251*sin(a)*pitch,11,"#afffa9");
    }
    ctx.restore();
  }
  function tick(now) {
    if(now-last>=32){
      time+=Math.min(now-last,64)/1000;
      last=now;
      yaw+=(targetYaw-yaw)*.065;
      tilt+=(targetTilt-tilt)*.065;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if(visible && !document.hidden && !root.classList.contains("still")) frame=requestAnimationFrame(tick);
    else if (width) draw();
  }
  canvas.addEventListener("pointermove",e=>{
    targetYaw=e.offsetX/width-.5;
    targetTilt=e.offsetY/height-.5;
  });
  canvas.addEventListener("pointerleave",()=>{targetYaw=targetTilt=0;});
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
  for (const element of [root,...levels]) observer.observe(element,{attributes:true,attributeFilter:["class"]});
  document.addEventListener("visibilitychange",sync);
})();
