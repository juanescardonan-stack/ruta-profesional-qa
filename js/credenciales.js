(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const key="ruta-"+document.body.dataset.course+"-certificados-v1";
  const certs=[...document.querySelectorAll(".credentials input")];
  function showEarned(saved) {
    $("#earned").textContent = certs.filter(box=>box.checked).length + " de "+certs.length+" certificaciones" +
      (saved ? " · Guardado en este navegador" : " · Almacenamiento no disponible");
  }
  function load() {
    try {
      const earned = JSON.parse(localStorage.getItem(key) || "[]");
      certs.forEach(box=>{ box.checked=earned.includes(box.value); });
      showEarned(true);
    } catch { showEarned(false); }
  }
  $(".credentials").addEventListener("change",()=>{
    try {
      localStorage.setItem(key,JSON.stringify(certs.filter(box=>box.checked).map(box=>box.value)));
      showEarned(true);
    } catch { showEarned(false); }
  });
  window.addEventListener("storage",e=>{ if(e.key===key) load(); });
  load();
})();
