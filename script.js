// script.js

const envelope=document.getElementById("envelope");

envelope.onclick=()=>{

envelope.classList.toggle("open");

}

function heart(){

const h=document.createElement("div");

h.className="heart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(15+Math.random()*25)+"px";

h.style.animationDuration=(4+Math.random()*5)+"s";

document.querySelector(".hearts").appendChild(h);

setTimeout(()=>{

h.remove();

},9000);

}

setInterval(heart,250);

document.getElementById("love").onclick=()=>{

for(let i=0;i<120;i++){

setTimeout(heart,i*25);

}

alert("Te amo muchísimo Cande ❤️");

}