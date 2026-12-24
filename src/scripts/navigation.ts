for (const popover of document.querySelectorAll<HTMLElement>("[popover]")) {
  popover.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      popover.hidePopover();
    }
  });
}
