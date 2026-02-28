let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide(){
    slides[current].classList.remove("active");
    current = (current+1)%slides.length;
    slides[current].classList.add("active");
}

function prevSlide(){
    slides[current].classList.remove("active");
    current = (current-1+slides.length)%slides.length;
    slides[current].classList.add("active");
}

function scrollToProjects(){
    document.getElementById("projects").scrollIntoView({behavior:"smooth"});
}

// Navbar Hamburger
function toggleMenu(){
    document.getElementById("nav-links").classList.toggle("show");
}

// Team toggle sections
function toggleSection(id){
    const section = document.getElementById(id);
    if(section.style.display === "flex"){
        section.style.display = "none";
    } else {
        section.style.display = "flex";
    }
}