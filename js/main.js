import Lenis from 'https://cdn.jsdelivr.net/npm/lenis@1.3.23/dist/lenis.mjs';

window.history.scrollRestoration = 'manual';
window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

const lenis = new Lenis({
    duration: 1.2,
    smooth: true
});

lenis.scrollTo(0, { immediate: true });

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("active");
        }
    });
});

reveals.forEach(el => observer.observe(el));

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = (y / rect.height - 0.5) * -10;
        const rotateY = (x / rect.width - 0.5) * 10;

        card.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0)";
    });

});

document.querySelectorAll("a, button, .project-card").forEach(el => {

    el.addEventListener("click", () => {

        el.style.transform = "scale(0.96)";

        setTimeout(() => {
            el.style.transform = "";
        }, 150);

    });

});

const hoverSound = new Audio("assets/sounds/hover.mp3");
hoverSound.volume = 0.1;

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        hoverSound.currentTime = 0;
        hoverSound.play();
    });
});