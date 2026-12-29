(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const batch = [["A",1,40],["B",1,25]];
  let history = [...batch];

  function replay() {
    const mode = $("#mode").value;
    const rows = [];
    for (const event of history) {
      const index = rows.findIndex(row=>row[0]===event[0]);
      if (index<0 || mode==="append") rows.push(event);
      else if (mode==="update" && event[1]>rows[index][1]) rows[index]=event;
    }
    const corrected = history.some(row=>row[1]===2);
    const total = rows.reduce((sum,event)=>sum+event[2],0);
    $("#ledger").innerHTML = rows.map(([id,v,n])=>
      `<div><span>Pedido ${id} · v${v}</span><b>${n} €</b></div>`).join("");
    $("#total").textContent = rows.length+" filas · "+total+" €";
    $("#verdict").textContent =
      history.length===2 ? "Reenvía el lote para simular una respuesta perdida." :
      rows.length>2 ? "Hay más de una fila por pedido. Cambia de estrategia y compara el total." :
      !corrected ? "Sin duplicados. Prueba ahora la corrección de A." :
      total!==70 ? "Falta la actualización de A. Ignorar todo id conocido descarta correcciones válidas." :
      "Correcto. A vale 45 € y B vale 25 €. Repetir la versión anterior ya no cambia el cierre.";
    $("#retry").disabled = history.length>=12;
    $("#fix").disabled = corrected;
  }
  $("#mode").onchange = replay;
  $("#retry").onclick = () => { history.push(...batch); replay(); };
  $("#fix").onclick = () => { history.push(["A",2,45]); replay(); };
  $("#restart").onclick = () => {
    history=[...batch];
    $("#mode").selectedIndex=0;
    replay();
  };
  const clock = n=>"10:"+String(n).padStart(2,"0");
  function recalculate(){
    const wait = Number($("#delay").value);
    const close = 5+wait;
    $("output[for=delay]").textContent=wait+" min";
    let sum=0;
    $("#events").innerHTML = [[3,40],[6,25],[9,25],[12,10]].map(([arrival,value])=>{
      const accepted=arrival<=close;
      if(accepted) sum+=value;
      return `<div><span>${clock(arrival)} · ${value} €</span><b>${accepted?"Incluido":"Conciliar"}</b></div>`;
    }).join("");
    $("#window-total").textContent="Cierre "+clock(close)+" · "+sum+" €";
    $("#deadline").textContent = close>9 ? "Se incumple el plazo por "+(close-9)+" min. Reduce la espera." :
      sum<90 ? "Faltan "+(90-sum)+" € para el objetivo. Prueba a esperar un poco más." :
      "Cumples los dos objetivos. Quedan 10 € por conciliar.";
  }
  $("#delay").oninput=recalculate;
  replay();
  recalculate();
})();
