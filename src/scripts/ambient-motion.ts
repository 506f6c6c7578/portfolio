const toggle = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");

if (toggle && document.querySelector("[data-ambient]")) {
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    document.documentElement.toggleAttribute("data-motion-paused");
  });
}
