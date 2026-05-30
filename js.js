const logo = document.getElementById("logo");
const particles = document.querySelectorAll(".particle");

logo.addEventListener("click", () => {

    logo.classList.add("active");
    particles.forEach(p => {
        p.classList.add("active");
    });
    setTimeout(() => {
        logo.classList.remove("active");

        particles.forEach(p => {
            p.classList.remove("active");
        });
    }, 2000);

});

const showBtn = document.getElementById("showBtn");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("overlay");

showBtn.addEventListener("click", () => {
    overlay.classList.add("active");
});
closeBtn.addEventListener("click", () => {
    overlay.classList.remove("active");
});
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////=-=
const music = document.getElementById("Music");
music.volume = 0.5;

document.addEventListener("click", () => {
    music.play();
}, { once: true });









