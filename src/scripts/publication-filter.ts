import { normalizeSearchText } from "@/lib/search";

const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
const publications = document.querySelectorAll<HTMLElement>("[data-category]");
const searchInput = document.querySelector<HTMLInputElement>("[data-search-input]");
const noResults = document.querySelector<HTMLElement>("[data-no-results]");

let category = "";

function update() {
  const words = normalizeSearchText(searchInput?.value ?? "")
    .split(/\s+/)
    .filter(Boolean);
  let visibleCount = 0;

  for (const publication of publications) {
    const { category: publicationCategory, search = "" } = publication.dataset;
    const isMatch =
      (!category || publicationCategory === category) &&
      words.every((word) => search.includes(word));
    publication.hidden = !isMatch;
    if (isMatch) visibleCount += 1;
  }
  if (noResults) noResults.hidden = visibleCount > 0;
}

for (const filter of filters) {
  filter.addEventListener("click", () => {
    category = filter.value;
    for (const other of filters) other.ariaPressed = String(other === filter);
    update();
  });
}

searchInput?.addEventListener("input", update);
update();
