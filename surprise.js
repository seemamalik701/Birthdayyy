let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let current = 0;

function showSlide(index){

slides.forEach(slide=>{
slide.classList.remove("active");
});

dots.forEach(dot=>{
dot.classList.remove("active");
});

slides[index].classList.add("active");
dots[index].classList.add("active");

}

setInterval(()=>{

current++;

if(current >= slides.length){
current = 0;
}

showSlide(current);

},4000);


/* Music */
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

music.play().then(()=>{
btn.innerHTML="⏸ Pause Song";
}).catch(()=>{});

btn.addEventListener("click",()=>{

if(music.paused){
music.play();
btn.innerHTML="⏸ Pause Song";
}else{
music.pause();
btn.innerHTML="▶ Play Our Song";
}

});