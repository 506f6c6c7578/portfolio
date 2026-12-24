import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText);

function scrambleTitle() {
  const { words } = SplitText.create("[data-scramble]", { type: "words" });
  const widths = words.map((word) => word.getBoundingClientRect().width);

  words.forEach((word, index) => {
    gsap.set(word, { width: widths[index], whiteSpace: "nowrap" });
    gsap.to(word, {
      duration: 1,
      delay: index * 0.12,
      ease: "none",
      scrambleText: { text: word.textContent ?? "", chars: "0123456789abcdef", speed: 0.6 },
    });
  });
}

function revealBelowFold() {
  const targets = gsap.utils
    .toArray<HTMLElement>("[data-reveal]")
    .filter((element) => element.getBoundingClientRect().top > window.innerHeight);

  for (const target of targets) {
    gsap.from(target, {
      y: 32,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: { trigger: target, start: "top 88%", once: true },
    });
  }
}

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  void document.fonts.ready.then(scrambleTitle);
  revealBelowFold();
});
