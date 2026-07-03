/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters=document.querySelectorAll(".stat h2");

const speed=200;

counters.forEach(counter=>{

const update=()=>{

let target=counter.innerText.replace(/\D/g,"");

let count=+counter.getAttribute("data-count") || 0;

let increment=target/speed;

if(count<target){

count+=increment;

counter.setAttribute("data-count",count);

counter.innerText=Math.ceil(count)+"+";

requestAnimationFrame(update);

}
else{

counter.innerText=target+"+";

}

};

update();

});