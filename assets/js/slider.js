/* ==========================================
   HERO TYPING EFFECT
========================================== */

const words=[

"Innovation",

"Artificial Intelligence",

"Cloud Computing",

"DevOps",

"Digital Transformation"

];

let i=0;

let j=0;

let currentWord="";

let isDeleting=false;

const typingElement=document.querySelector(".typing");

function type(){

if(!typingElement) return;

currentWord=words[i];

if(isDeleting){

typingElement.textContent=currentWord.substring(0,j--);

}
else{

typingElement.textContent=currentWord.substring(0,j++);

}

if(!isDeleting && j===currentWord.length){

isDeleting=true;

setTimeout(type,1500);

return;

}

if(isDeleting && j===0){

isDeleting=false;

i=(i+1)%words.length;

}

setTimeout(type,isDeleting?60:120);

}

type();