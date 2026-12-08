// Slideshow of my ArchMC screenshots behind the hero, plus scroll reveals.
const SHOTS: string[] = Array.from({ length: 14 }, (_v: unknown, i: number): string => `images/archmc-${i + 1}.png`);
const layers: HTMLElement[] = [document.getElementById("bgA") as HTMLElement, document.getElementById("bgB") as HTMLElement];
let index = 0;
let cur = 0;

function show(n: number): void {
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
  window.setInterval((): void => { index = (index + 1) % SHOTS.length; show(index); }, 5000);
}

const io = new IntersectionObserver((entries: IntersectionObserverEntry[]): void => {
  entries.forEach((e: IntersectionObserverEntry): void => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el: Element): void => { io.observe(el); });
