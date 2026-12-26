const glyphs = [..."0123456789abcdef"];
const glyphDuration = 60;
const settleDelay = 300;
const settleStep = 25;
const widthTolerance = 1.1;

interface Cell {
  element: HTMLElement;
  glyphs: string[];
}

function createGlyphFinder(title: HTMLElement) {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return () => [];
  context.font = getComputedStyle(title).font;
  const measuredGlyphs = glyphs.map((glyph) => ({
    glyph,
    width: context.measureText(glyph).width,
  }));
  return (maximumWidth: number) =>
    measuredGlyphs.filter(({ width }) => width <= maximumWidth).map(({ glyph }) => glyph);
}

function measureCharacters(text: Text) {
  const range = document.createRange();
  return [...text.data].map((character, index) => {
    range.setStart(text, index);
    range.setEnd(text, index + 1);
    return { character, width: range.getBoundingClientRect().width };
  });
}

function splitIntoCells(title: HTMLElement, texts: Text[]) {
  const findGlyphs = createGlyphFinder(title);
  const lines = texts.map((text) => ({ text, characters: measureCharacters(text) }));

  return lines.flatMap(({ text, characters }) => {
    const cells: Cell[] = [];
    const nodes: Node[] = [];
    let word: HTMLElement | undefined;

    for (const { character, width } of characters) {
      if (!character.trim()) {
        nodes.push(document.createTextNode(character));
        word = undefined;
        continue;
      }
      if (!word) {
        word = document.createElement("span");
        word.dataset.scrambleWord = "";
        nodes.push(word);
      }
      const element = document.createElement("span");
      element.textContent = character;
      element.style.width = `${width}px`;
      word.append(element);
      cells.push({ element, glyphs: findGlyphs(width * widthTolerance) });
    }
    text.replaceWith(...nodes);
    return cells;
  });
}

function scramble(title: HTMLElement) {
  const lines = [...title.children].flatMap((line) =>
    line.firstChild instanceof Text ? { line, text: line.firstChild } : [],
  );
  title.ariaLabel = title.textContent.trim();
  const cells = splitIntoCells(
    title,
    lines.map(({ text }) => text),
  );
  const startedAt = performance.now();
  let lastStep = -1;

  const update = (now: number) => {
    const elapsed = now - startedAt;
    const settledCount = Math.floor((elapsed - settleDelay) / settleStep);
    if (settledCount >= cells.length) {
      for (const { line, text } of lines) line.replaceChildren(text);
      title.ariaLabel = null;
      return;
    }

    const step = Math.floor(elapsed / glyphDuration);
    cells.forEach(({ element, glyphs }, index) => {
      if (index < settledCount) delete element.dataset.glyph;
      else if (step !== lastStep && glyphs.length > 0) {
        element.dataset.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    });
    lastStep = step;
    requestAnimationFrame(update);
  };
  update(startedAt);
}

const title = document.querySelector<HTMLElement>("[data-scramble]");

if (title && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  void document.fonts.ready.then(() => {
    const isEntering = title.getAnimations().some(({ playState }) => playState === "running");
    if (isEntering) scramble(title);
  });
}
