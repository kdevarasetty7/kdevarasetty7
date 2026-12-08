"use strict";
// Slideshow of my ArchMC screenshots behind the hero, plus scroll reveals.
const SHOTS = Array.from({ length: 14 }, (_v, i) => `images/archmc-${i + 1}.png`);
const layers = [document.getElementById("bgA"), document.getElementById("bgB")];
let index = 0;
let cur = 0;
function show(n) {
    const next = layers[cur];
    next.style.backgroundImage = `url(${SHOTS[n]})`;
    next.classList.remove("on");
    void next.offsetWidth; // restart the zoom animation
    next.classList.add("on");
    layers[1 - cur].classList.remove("on");
    cur = 1 - cur;
}
show(0);
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => { index = (index + 1) % SHOTS.length; show(index); }, 5000);
}
const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting)
        e.target.classList.add("in"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => { io.observe(el); });
