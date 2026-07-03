/* ==========================================
   CONTACT FORM
========================================== */

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const inputs=form.querySelectorAll("input,textarea");

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.border="2px solid red";

}

else{

input.style.border="1px solid #ccc";

}

});

if(valid){

alert("Thank you! Your message has been sent successfully.");

form.reset();

}

});

}