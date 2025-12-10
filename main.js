const main = document.querySelector('.main');
const menu = document.querySelector('.menu');
const menuText = document.querySelector('.menuText');
const navbar = document.querySelector('.navbar');

if(main.clientWidth <= 400){
    menu.classList.add("hide")
    menuText.classList.remove("hide")
    // navbar.style.flexDirection = "flex";
}

menuText.addEventListener("click", e => {
    menu.classList.remove("hide")
    menuText.classList.add("hide")
    // navbar.style.flexDirection = "column";
});