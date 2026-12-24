interface Star {
  rightAscension: number;
  declination: number;
  magnitude: number;
}

export const geminiStars = {
  pollux: { rightAscension: 116.33, declination: 28.03, magnitude: 1.14 },
  castor: { rightAscension: 113.65, declination: 31.89, magnitude: 1.58 },
  alhena: { rightAscension: 99.43, declination: 16.4, magnitude: 1.93 },
  mebsuta: { rightAscension: 100.98, declination: 25.13, magnitude: 3.06 },
  tejat: { rightAscension: 95.74, declination: 22.51, magnitude: 2.87 },
  propus: { rightAscension: 93.72, declination: 22.51, magnitude: 3.31 },
  wasat: { rightAscension: 110.03, declination: 21.98, magnitude: 3.5 },
  mekbuda: { rightAscension: 106.03, declination: 20.57, magnitude: 4.01 },
  kappa: { rightAscension: 116.11, declination: 24.4, magnitude: 3.57 },
  tau: { rightAscension: 107.78, declination: 30.25, magnitude: 4.41 },
  upsilon: { rightAscension: 113.98, declination: 26.9, magnitude: 4.06 },
  iota: { rightAscension: 111.43, declination: 27.8, magnitude: 3.78 },
  lambda: { rightAscension: 109.52, declination: 16.54, magnitude: 3.58 },
  xi: { rightAscension: 101.32, declination: 12.9, magnitude: 3.35 },
  theta: { rightAscension: 103.2, declination: 33.96, magnitude: 3.6 },
} satisfies Record<string, Star>;

export type GeminiStar = keyof typeof geminiStars;

export const geminiLines: [GeminiStar, GeminiStar][] = [
  ["castor", "tau"],
  ["tau", "mebsuta"],
  ["tau", "theta"],
  ["tau", "iota"],
  ["iota", "upsilon"],
  ["mebsuta", "tejat"],
  ["tejat", "propus"],
  ["pollux", "upsilon"],
  ["upsilon", "kappa"],
  ["upsilon", "wasat"],
  ["wasat", "mekbuda"],
  ["mekbuda", "alhena"],
  ["wasat", "lambda"],
  ["lambda", "xi"],
];
