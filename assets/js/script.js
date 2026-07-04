// ==========================
// Mobile Menu
// ==========================
function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("show");
}

// ==========================
// Dark Mode
// ==========================
window.onload = function () {

    const saved = localStorage.getItem("theme");

    const btn = document.getElementById("themeBtn");

    if(saved==="dark"){

        document.body.classList.add("dark");

        if(btn){
            btn.innerHTML="☀️";
        }

    }

}

function toggleTheme(){

    document.body.classList.toggle("dark");

    const btn=document.getElementById("themeBtn");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        btn.innerHTML="☀️";

    }else{

        localStorage.setItem("theme","light");

        btn.innerHTML="🌙";

    }

}

// ==========================
// Live Search
// ==========================

function searchTools(){

let input=document.getElementById("searchBox");

if(!input) return;

let filter=input.value.toLowerCase();

let cards=document.querySelectorAll(".tool-card");

cards.forEach(function(card){

if(card.innerText.toLowerCase().includes(filter)){

card.style.display="block";

}else{

card.style.display="none";

}
function searchTools(){

let input=document.getElementById("searchBox").value.toLowerCase();

let tools=document.getElementsByClassName("tool-item");

for(let i=0;i<tools.length;i++){

let text=tools[i].innerText.toLowerCase();

if(text.includes(input)){

tools[i].style.display="block";

}else{

tools[i].style.display="none";
// Favorite Tool

function toggleFavorite(button){

button.classList.toggle("active");

if(button.classList.contains("active")){

button.innerHTML="❤️";

}else{

button.innerHTML="🤍";

}

}
}

}

}
});

}