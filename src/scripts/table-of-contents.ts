const activationOffset = 120;

const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]")];
const headings = [...new Set(links.map(({ dataset }) => dataset.tocLink ?? ""))].flatMap(
  (id) => document.getElementById(id) ?? [],
);
const scrollers = document.querySelectorAll<HTMLElement>("[data-toc-scroller]");
const label = document.querySelector<HTMLElement>("[data-toc-label]");
const progress = document.querySelector<SVGCircleElement>("[data-toc-progress]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let activeHeading: HTMLElement | undefined;

function getActiveHeading(isAtEnd: boolean) {
  const isReached = (heading: HTMLElement) =>
    heading.getBoundingClientRect().top <= activationOffset;

  if (isAtEnd) {
    const targetId = links.find(({ hash }) => hash === location.hash)?.dataset.tocLink;
    const target = headings.find(({ id }) => id === targetId);
    return target && !isReached(target) ? target : headings.at(-1);
  }
  return headings.findLast(isReached) ?? headings[0];
}

function centerActiveLink(behavior: ScrollBehavior) {
  for (const scroller of scrollers) {
    const link = scroller.querySelector<HTMLElement>("[aria-current]");
    if (link) scroller.scrollTo({ top: link.offsetTop - scroller.clientHeight / 2, behavior });
  }
}

function setActiveHeading(heading: HTMLElement | undefined) {
  if (!heading || heading === activeHeading) return;
  activeHeading = heading;

  for (const link of links) {
    if (link.dataset.tocLink === heading.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  centerActiveLink(reducedMotion.matches ? "instant" : "smooth");

  if (!label || label.textContent === heading.textContent) return;
  label.textContent = heading.textContent;
  if (reducedMotion.matches) return;
  label.animate(
    { opacity: [0, 1], translate: ["0 0.75rem", "0 0"] },
    { duration: 300, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
  );
}

function update() {
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;

  progress?.setAttribute("stroke-dashoffset", String(100 - ratio * 100));
  setActiveHeading(getActiveHeading(scrollRange > 0 && scrollRange - window.scrollY <= 1));
}

document.querySelector("#toc-panel")?.addEventListener("toggle", () => centerActiveLink("instant"));

window.addEventListener("scroll", update, { passive: true });
window.addEventListener("resize", update);
window.addEventListener("hashchange", update);
update();
