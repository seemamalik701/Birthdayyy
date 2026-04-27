const memories = [
    {file:"memory1.png",caption:"My favorite smile 🤍"},
    {file:"memory2.MOV",caption:"Us being cute forever 💕"},
    {file:"memory3.png",caption:"One of my happiest moments ✨"},
    {file:"memory4.MOV",caption:"A memory I replay often 💖"},
    {file:"memory5.MOV",caption:"You make everything better ✨"},
    {file:"memory6.png",caption:"My heart feels home with you 🤍"},
    {file:"memory7.MOV",caption:"Another beautiful us moment 💕"},
    {file:"memory8.mov",caption:"Forever my favorite person 💌"},
    {file:"memory9.MOV",caption:"Still smiling because of you 🎂"}
    ];
    
    const slider=document.getElementById("slider");
    const dotsBox=document.getElementById("dots");
    
    memories.forEach((item,index)=>{
    
    let slide=document.createElement("div");
    slide.classList.add("slide");
    if(index===0) slide.classList.add("active");
    
    if(item.file.includes(".jpg")){
    
    slide.innerHTML=`
    <img src="${item.file}">
    <span>${item.caption}</span>
    `;
    
    }else{
    
    slide.innerHTML=`
    <video muted playsinline preload="metadata">
    <source src="${item.file}">
    </video>
    <span>${item.caption}</span>
    `;
    
    }
    
    slider.appendChild(slide);
    
    let dot=document.createElement("span");
    dot.classList.add("dot");
    if(index===0) dot.classList.add("active");
    dotsBox.appendChild(dot);
    
    });
    
    let slides=document.querySelectorAll(".slide");
    let dots=document.querySelectorAll(".dot");
    
    let current=0;
    let timer;
    
    function showSlide(i){
    
    clearTimeout(timer);
    
    slides.forEach(s=>s.classList.remove("active"));
    dots.forEach(d=>d.classList.remove("active"));
    
    document.querySelectorAll("video").forEach(v=>{
    v.pause();
    v.currentTime=0;
    });
    
    slides[i].classList.add("active");
    dots[i].classList.add("active");
    
    let activeVideo=slides[i].querySelector("video");
    
    if(activeVideo){
    
    activeVideo.play();
    
    activeVideo.onloadedmetadata=function(){
    timer=setTimeout(nextSlide,activeVideo.duration*1000);
    };
    
    activeVideo.onended=nextSlide;
    
    }else{
    
    timer=setTimeout(nextSlide,2000);
    
    }
    
    }
    
    function nextSlide(){
    
    current++;
    
    if(current>=slides.length){
    current=0;
    }
    
    showSlide(current);
    
    }
    
    showSlide(0);
    
    /* Music */
    
    let music=document.getElementById("bgMusic");
    let btn=document.getElementById("musicBtn");
    let playing=true;
    
    function toggleMusic(){
    
    if(playing){
    music.pause();
    btn.innerText="▶ Play Song";
    playing=false;
    }else{
    music.play();
    btn.innerText="⏸ Pause Song";
    playing=true;
    }
    
    }
    
    function goGallery(){
    
    window.location.href="more-memories.html";
    
    }