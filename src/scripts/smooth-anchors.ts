document.addEventListener(
  "click",
  () => {
    document.documentElement.toggleAttribute("data-smooth-scroll", true);
  },
  { once: true },
);
