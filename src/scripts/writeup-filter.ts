const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
const writeups = document.querySelectorAll<HTMLElement>("[data-category]");

for (const filter of filters) {
  filter.addEventListener("click", () => {
    for (const other of filters) other.ariaPressed = String(other === filter);
    for (const writeup of writeups) {
      writeup.hidden = Boolean(filter.value) && writeup.dataset.category !== filter.value;
    }
  });
}
