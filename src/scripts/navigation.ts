for (const popover of document.querySelectorAll<HTMLElement>("[popover]")) {
  popover.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      popover.hidePopover();
    }
  });
}

const navLinks = document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      for (const link of navLinks) {
        if (link.hash !== `#${target.id}`) continue;
        if (isIntersecting) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    }
  },
  { rootMargin: "-40% 0px -60% 0px" },
);

for (const section of document.querySelectorAll("main section[id]")) {
  sectionObserver.observe(section);
}
