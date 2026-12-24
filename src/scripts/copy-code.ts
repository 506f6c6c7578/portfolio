const feedbackDuration = 2000;

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy-code]")) {
  const { label = "", copiedLabel = "" } = button.dataset;

  button.addEventListener("click", async () => {
    const code = button.parentElement?.querySelector("pre")?.textContent;
    if (!code) return;

    await navigator.clipboard.writeText(code);
    button.dataset.copied = "";
    button.ariaLabel = copiedLabel;
    window.setTimeout(() => {
      delete button.dataset.copied;
      button.ariaLabel = label;
    }, feedbackDuration);
  });
}
