document.addEventListener("DOMContentLoaded", () => {

document.querySelectorAll(".copy-btn").forEach(button=>{

button.addEventListener("click", ()=>{

const formula=button.previousElementSibling.innerText;

navigator.clipboard.writeText(formula);

const oldText=button.innerHTML;

button.innerHTML="✅ Copied";

setTimeout(()=>{

button.innerHTML=oldText;

},1500);

});

});

});