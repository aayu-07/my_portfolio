function toggleMenu(){
    document.querySelector(".nav-links").classList.toggle("show");
    document.getElementById("hamburger").classList.toggle("active");
}

/* Typing Effect */
const text = "AI/ML Engineer | Python Developer | Building Intelligent Solutions with Machine Learning";
let i = 0;

function typingEffect(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 70);
    }
}
typingEffect();

/* Scroll Reveal */
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", ()=>{
    sections.forEach(sec=>{
        const position = sec.getBoundingClientRect().top;
        if(position < window.innerHeight - 100){
            sec.classList.add("show");
        }
    });
});

/* Dark / Light Mode */
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme","light");
    }else{
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme","dark");
    }
});

window.addEventListener("load", ()=>{
    if(localStorage.getItem("theme") === "light"){
        document.body.classList.add("light-mode");
        toggleBtn.textContent = "☀️";
    }
});