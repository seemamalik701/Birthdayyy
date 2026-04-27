/* ========= cake.js (cake.html) ========= */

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

/* Cake Logic */

let cake = document.getElementById("cakeImg");
let done = false;

cake.addEventListener("click", cutCake);
cake.addEventListener("touchstart", cutCake);

function cutCake(){

if(done) return;

done = true;

cake.style.transform = "scale(0.96)";

setTimeout(()=>{

cake.src = "cake-cut.png";
cake.style.transform = "scale(1.03)";

document.getElementById("wishText").style.opacity = "1";
document.getElementById("wishText").innerText =
"Happy Birthday My Sweet Love 🎂";

document.getElementById("nextBtn").style.display =
"inline-block";

},500);

}

function goNext(){
window.location.href = "message.html";
}