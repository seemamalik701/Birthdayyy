const message = `Mere Pyare Babe,

Today is all about you 💖

Thank you for being my peace,
my happiness, and my sweetest feeling.

Every moment with you is special,
every smile of yours is my favorite memory.

May Allah bless you always,
protect you, and keep you smiling forever.

Happy Birthday My Love 🎂

Forever yours,
Seem 💌`;

let i = 0;
let speed = 33;

function typeWriter() {
  if (i < message.length) {
    document.getElementById("typeText").innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
typeWriter();

let music = document.getElementById("bgMusic");
let btn = document.getElementById("musicBtn");
let playing = false;

/* Start immediately after page loads */
window.onload = () => {
  music.volume = 0.8;
  music.play().then(() => {
    playing = true;
    btn.innerText = "⏸ Pause Song";
  }).catch(() => {
    btn.innerText = "▶ Play Our Song";
  });
};

function toggleMusic() {
  if (playing) {
    music.pause();
    playing = false;
    btn.innerText = "▶ Play Our Song";
  } else {
    music.play();
    playing = true;
    btn.innerText = "⏸ Pause Song";
  }
}

function goNext(){

    window.location.href="memories.html";
    
    }
