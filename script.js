const menuBtn = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");

// console.log(mobileLinks);

menuBtn.addEventListener( "click", () => {

     const isOpen = mobileMenu.classList.contains("max-h-0");

    mobileMenu.classList.toggle("max-h-0");
    mobileMenu.classList.toggle("opacity-0");

    mobileMenu.classList.toggle("max-h-96");
    mobileMenu.classList.toggle("opacity-100");

    mobileMenu.classList.toggle("py-0");
    mobileMenu.classList.toggle("py-6");

    menuBtn.setAttribute("aria-expanded", !isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


const mobileLinks = document.querySelectorAll("#mobile-menu a");

mobileLinks.forEach((link) => {
    link.addEventListener( "click", () => {
        mobileMenu.classList.add("max-h-0", "opacity-0");
        mobileMenu.classList.remove("max-h-96", "opacity-100");

        mobileMenu.classList.add("max-h-0", "opacity-0", "py-0");
        mobileMenu.classList.remove("max-h-96", "opacity-100", "py-6");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";
    })

});


const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {

    link.addEventListener( "click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("text-blue-400");

        });

        link.classList.add("text-blue-400");

    });

});


const backToTop = document.querySelector("#back-to-top");
// console.log(backToTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        backToTop.classList.remove("hidden");
    } else {
        backToTop.classList.add("hidden");
    }

});


backToTop.addEventListener( "click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"

    });

});


const contactForm = document.querySelector("form");
const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formMessage.classList.remove("hidden");
    // console.log("form submitted");

    contactForm.reset();

});



