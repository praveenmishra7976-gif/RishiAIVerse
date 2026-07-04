// Global Formula Search

document.addEventListener("DOMContentLoaded", () => {

const searchInput = document.getElementById("globalSearch");

if (!searchInput) return;

const cards = document.querySelectorAll(".card");

searchInput.addEventListener("keyup", function(){

const value = this.value.toLowerCase();

cards.forEach(card=>{

const text = card.innerText.toLowerCase();

if(text.includes(value)){
card.style.display="block";
}else{
card.style.display="none";
}

});

});

});