(() => {
  "use strict";
  const canvas = document.querySelector("#pipeline");
  const ctx = canvas.getContext("2d");
  const levels = [...document.querySelectorAll("#levels a")];
  const { round, sin, cos, PI } = Math;
  const tau = PI * 2;
  const gold = "#ffce49", hot = "#fff7bc", cyan = "#6dffea";
  const ports = [[41,54],[215,54],[41,122],[215,122]];
  let time = 0, frame, last = 0, visible = true, pointer = 0;

  function box(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(round(x),round(y),w,h);
  }
  function glow(x,y,r,color) {
    const grad = ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color);
    grad.addColorStop(1,"transparent");
    box(x-r,y-r,r*2,r*2,grad);
  }
  function disc(x,y,r,h,color) {
    for(let j=-h;j<=h;j++){
      const w = round(r*Math.sqrt(1-(j/h)**2));
      box(x-w,y+j,2*w+1,1,color);
    }
  }
  function spark(x,y,color) {
    box(x-2,y,5,1,color);
    box(x,y-2,1,5,color);
    box(x,y,1,1,"#fff");
  }
  function tank(x,y,r,h,lit) {
    const b = round(r*.36);
    const edge = lit ? cyan : gold;
    disc(x,y+h,r,b,"#ff843b");
    for(let i=-r;i<=r;i++){
      const f = i/r;
      const shade = f<-.92 ? edge : f<-.72 ? "#cb5922" : f<-.54 ? "#ffab36" :
        f<-.47 ? "#ffe58a" : f<-.16 ? "#d86820" : f<.38 ? "#a93e16" : f<.82 ? "#612219" : "#ae4b19";
      const top = round(b*Math.sqrt(1-f*f));
      box(x+i,y+top,1,h,shade);
      box(x+i,y+top+h-2,1,2,"#351824");
      box(x+i,y+top+h,1,1,edge);
    }
    disc(x,y,r,b,edge);
    disc(x,y,r-2,b-1,"#8e3c13");
    disc(x,y,r-4,b-2,lit ? "#108a86" : "#ffd058");
    disc(x,y,r-6,b-3,lit ? cyan : "#ff972c");
    if(r>18){
      for(let i=0;i<6;i++){
        const a = .21+.129*i;
        box(x+round(r*a),y+round(b*Math.sqrt(1-a*a))+3,2,3,
          lit || (Math.floor(time*5)+i)%6<2 ? cyan : "#481918");
      }
    }
  }
  // Sample along the elbow so a packet follows the horizontal rail, then the slope.
  function point(x,y,t){
    const u = Math.max(0,(t-.36)/.64);
    return [x+(128-x)*t,y+(90-y)*u];
  }
  function pipe([x,y],i) {
    const lit = levels[i].classList.contains("complete");
    const hits = levels[i].querySelectorAll(".lit").length;
    const color = lit ? cyan : gold;
    for(let j=0;j<=88;j++){
      const [a,b] = point(x,y,j/88);
      box(a,b-6,1,13,"#572a22");
      box(a,b-5,1,1,color);
      box(a,b-4,1,9,lit?"#105b5a":"#733815");
      box(a,b-3,1,2,lit?"#49bdb3":"#c47224");
      box(a,b+3,1,1,lit?"#25a5a2":"#b45728");
      if(j%22===0) box(a,b-6,2,13,"#ffc568");
    }
    for(let k=0;k<3+hits;k++){
      let f = (time*(.25+hits*.02)+i*.21+k/(3+hits))%1;
      const [a,b] = point(x,y,i<2?f:1-f);
      glow(a,b,9,lit?"#4afffedd":"#ffac32aa");
      box(a-2,b-1,5,3,color);
      box(a-1,b-1,3,2,"#fffcd3");
    }
    tank(x,y-6,14,10,lit);
    const py = y-16+2*sin(i+time*2);
    glow(x,py,18,lit?"#1cf7c97a":"#ffb72677");
    for(let k=0;k<3;k++) box(x-5,py-5+k*4,11,3,k<hits/2?cyan:color);
  }
  const dust = Array.from({length:104},(_,i)=>[(i*97)%253,(i*51)%167]);
  function draw(){
    ctx.clearRect(0,0,256,178);
    ctx.save();
    ctx.translate(round(pointer*3),0);
    glow(128,86,93,"#fa830835");
    for(const [x,y] of dust){
      const dy = (y+time*(2+x%8))%168;
      box(x,dy,1,x%3+1,x%5 ? "#ee983355":"#ffe890ae");
    }
    for(let j=0;j<80;j++){
      const a = tau*j/80+time*.15;
      box(127+114*cos(a),86+66*sin(a),2,1,"#ffc14b50");
    }
    ports.forEach(pipe);
    const y = 65+round(2*sin(time*1.8));
    const finished = levels.every(l=>l.classList.contains("complete"));
    glow(128,y+28,48,"#ff761280");
    for(let i=2;i>=0;i--) tank(128,y+18*i,35,15,finished);
    disc(128,y,24,7,"#753516");
    disc(128,y,21,6,"#fff09b");
    disc(128,y,17,5,"#ffbb2a");
    for(let i=-3;i<=3;i++) box(128+i*4,y-jet(i),1,jet(i),"#ffda7640");
    function jet(i){return round(24+sin(time*2+i)*5)}
    const top = y-28+round(3*sin(time*2));
    glow(128,top,34,finished?"#51ffecab":"#ff991ca1");
    for(let j=-19;j<=19;j++){
      const w=round((19-Math.abs(j))*.86);
      const k=round(w*.6*sin(time*1.7));
      box(128-w,top+j,w*2+1,1,hot);
      if(w<2) continue;
      box(129-w,top+j,w+k,1,finished?cyan:j<0?"#fff581":"#ffb514");
      box(129+k,top+j,w-k-1,1,finished?"#189e91":j<0?"#ffa91b":"#ef6114");
    }
    spark(121,top-10,hot);
    for(let i=0;i<5;i++) {
      const a = time*1.5+i*tau/5;
      spark(128+27*cos(a),top+7*sin(a),i%2?cyan:gold);
    }
    ctx.restore();
  }
  function tick(now){
    if(now-last>40){
      time+=Math.min(80,now-last)/1000;
      last=now;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    draw();
    if(visible && !document.documentElement.classList.contains("still"))
      frame=requestAnimationFrame(tick);
  }
  canvas.addEventListener("pointermove",e=>{pointer=e.offsetX/canvas.clientWidth*2-1});
  canvas.addEventListener("pointerleave",()=>{pointer=0});
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
  new MutationObserver(draw).observe(document.querySelector("#levels"),{attributes:true,subtree:true,attributeFilter:["class"]});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  sync();
})();
