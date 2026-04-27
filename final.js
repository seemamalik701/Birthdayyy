let lines = document.querySelectorAll(".line");

lines.forEach((line,index)=>{

setTimeout(()=>{

line.classList.add("show");

}, index * 900);

});


/* Music */
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

music.play().then(()=>{
btn.innerHTML="⏸ Pause Song";
}).catch(()=>{
btn.innerHTML="▶ Play Song";
});

btn.addEventListener("click",()=>{

if(music.paused){
music.play();
btn.innerHTML="⏸ Pause Song";
}else{
music.pause();
btn.innerHTML="▶ Play Song";
}

});