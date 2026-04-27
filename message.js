/* ========= message.js (message.html) ========= */

let audio = document.getElementById("bgMusic");

audio.loop = true;   // keeps repeating forever

let btn = document.getElementById("musicBtn");

let savedTime = localStorage.getItem("musicTime");

if(savedTime){
audio.currentTime = parseFloat(savedTime);
}

audio.play().then(()=>{
btn.innerHTML = "⏸ Pause Song";
}).catch(()=>{
btn.innerHTML = "▶ Play Our Song";
});

setInterval(()=>{
localStorage.setItem("musicTime", audio.currentTime);
},500);
function toggleMusic(){

if(audio.paused){
audio.play();
btn.innerHTML = "⏸ Pause Song";
}else{
audio.pause();
btn.innerHTML = "▶ Play Our Song";
}

}

function openLetter(){

audio.pause();
localStorage.removeItem("musicTime");

window.location.href = "letter.html";

}