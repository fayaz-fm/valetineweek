const HER_NAME = "Anitha";
const YOUR_NAME = "Fayaz";

window.addEventListener("DOMContentLoaded", () => {
  const nameEls = document.querySelectorAll("#herName");
  nameEls.forEach(el => el.textContent = HER_NAME);

  const yourEls = document.querySelectorAll("#yourName");
  yourEls.forEach(el => el.textContent = YOUR_NAME);

  const today = document.getElementById("today");
  if(today){
    today.textContent = new Date().toDateString();
  }

  initHearts();
});

function initHearts(){
  const canvas = document.getElementById("hearts");
  if(!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const hearts = Array.from({length: 40}, () => ({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    s: Math.random()*8+6,
    v: Math.random()*0.5+0.3
  }));

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    hearts.forEach(h=>{
      ctx.fillStyle="rgba(255,77,125,0.7)";
      ctx.beginPath();
      ctx.arc(h.x,h.y,h.s,0,Math.PI*2);
      ctx.fill();
      h.y -= h.v;
      if(h.y<0){h.y=canvas.height;}
    });
    requestAnimationFrame(draw);
  }
  draw();
}
