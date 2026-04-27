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
    
    const gallery = document.getElementById("gallery");
    
    /* Create Cards */
    
    memories.forEach(item=>{
    
    let card = document.createElement("div");
    card.classList.add("card");
    
    if(
    item.file.includes(".jpg") ||
    item.file.includes(".png") ||
    item.file.includes(".jpeg")
    ){
    
    card.innerHTML = `
    <img src="${item.file}" onclick="openPopup('${item.file}','img')">
    <p>${item.caption}</p>
    `;
    
    }else{
    
    card.innerHTML = `
    <video onclick="openPopup('${item.file}','video')" muted>
    <source src="${item.file}">
    </video>
    <p>${item.caption}</p>
    `;
    
    }
    
    gallery.appendChild(card);
    
    });
    
    /* Popup */
    
    function openPopup(file,type){
    
    let box = document.getElementById("popupContent");
    
    if(type === "img"){
    
    box.innerHTML = `<img src="${file}">`;
    
    }else{
    
    box.innerHTML = `
    <video controls autoplay>
    <source src="${file}">
    </video>
    `;
    
    }
    
    document.getElementById("popup").style.display = "flex";
    
    }
    
    /* Close Popup */
    
    function closePopup(){
    
    document.getElementById("popup").style.display = "none";
    
    document.getElementById("popupContent").innerHTML = "";
    
    }
    
    /* Music */
    
    let music = document.getElementById("bgMusic");
    let btn = document.getElementById("musicBtn");
    let playing = false;
    
    /* Auto Start */
    
    window.onload = function(){
    
    music.volume = 0.8;
    
    music.play()
    .then(()=>{
    
    playing = true;
    btn.innerText = "⏸ Pause Song";
    
    })
    .catch(()=>{
    
    btn.innerText = "▶ Play Song";
    
    });
    
    };
    
    /* Toggle Music */
    
    function toggleMusic(){
    
    if(playing){
    
    music.pause();
    btn.innerText = "▶ Play Song";
    playing = false;
    
    }else{
    
    music.play();
    btn.innerText = "⏸ Pause Song";
    playing = true;
    
    }
    
    }