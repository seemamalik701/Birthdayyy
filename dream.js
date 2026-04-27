let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");

let current = 0;

/* first slide */
showSlide(current);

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

/* auto slide */
setInterval(()=>{

current++;

if(current >= slides.length){
current = 0;
}

showSlide(current);

},5000);


/* MUSIC */

const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

/* auto start song */
music.play().then(()=>{
btn.innerHTML = "⏸ Pause Song";
}).catch(()=>{
btn.innerHTML = "▶ Play Our Song";
});

/* button */
btn.addEventListener("click",()=>{

if(music.paused){

music.play();
btn.innerHTML = "⏸ Pause Song";

}else{

music.pause();
btn.innerHTML = "▶ Play Our Song";

}

});