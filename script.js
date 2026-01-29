const toggle = document.querySelector('#toggle');
const cssFile = document.querySelector('#dark-mode');
const menuIcon = document.querySelector('.menu')
constnavMenu = document.querySelector('.nav-links-small')
let trigger = true;
let isOpen = false;

toggle.addEventListener('click', function(){
    if (trigger == true) {
        cssFile.setAttribute('href', 'style-light.css');
        toggle.setAttribute('src', './assets/sun.png');
        trigger = false;
    } else {
        cssFile.setAttribute('href', 'style-dark.css');
        toggle.setAttribute('src', './assets/moon.png');
        trigger = true;
    }
});

menuIcon.addEventListener('click', function(){
    if (isOpen == false) {
        navMenu.style.display = 'flex';
        isOpen = true;
    } else {
        navMenu.style.display = 'none';
        isOpen = false;
    }
})