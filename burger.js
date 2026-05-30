const burger = document.getElementById('burger');
const menu = document.querySelector('.header__menu');
const over_br = document.getElementById('overlay_burger');

burger.addEventListener('click', () => {
    menu.classList.add('active');
    over_br.classList.add('active');
});

over_br.addEventListener('click', () => {
    menu.classList.remove('active');
    over_br.classList.remove('active');
});