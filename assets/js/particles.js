/* ==========================================
   FLOATING PARTICLES
========================================== */

const hero=document.querySelector(".hero");

if(hero){

for(let i=0;i<25;i++){

const particle=document.createElement("span");

particle.classList.add("blob");

particle.style.width=Math.random()*80+20+"px";

particle.style.height=particle.style.width;

particle.style.left=Math.random()*100+"%";

particle.style.top=Math.random()*100+"%";

particle.style.animationDuration=Math.random()*15+10+"s";

particle.style.opacity=Math.random()*0.4;

hero.appendChild(particle);

}

}