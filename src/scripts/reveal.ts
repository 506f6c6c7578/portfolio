const maximumOrder = 5;

const observer = new IntersectionObserver(
  (entries) => {
    let order = 0;
    for (const { isIntersecting, boundingClientRect, target } of entries) {
      if (!isIntersecting || !(target instanceof HTMLElement)) continue;
      observer.unobserve(target);
      target.dataset.reveal = "visible";
      if (boundingClientRect.bottom <= 0) continue;
      target.style.setProperty("--rise-order", String(Math.min(order, maximumOrder)));
      order += 1;
    }
  },
  { rootMargin: "99999px 0px -10% 0px" },
);

const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
  (element) => element.getBoundingClientRect().top > window.innerHeight,
);

for (const target of targets) {
  target.dataset.reveal = "hidden";
  observer.observe(target);
}
