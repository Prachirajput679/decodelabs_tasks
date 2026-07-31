const menuIcon = document.querySelector(".menu-icon");
const navMenu = document.querySelector("nav ul");

menuIcon.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

const form = document.querySelector("#contact-form");
form.addEventListener("submit" , (event)=>{
    event.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();
});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", ()=>{

    reveals.forEach((section)=>{

        let windowHeight = window.innerHeight;
        let sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < windowHeight - 100){
            section.classList.add("active");
        }

    });

});