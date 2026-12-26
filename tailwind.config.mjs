import typography from "@tailwindcss/typography";

const token = (name) => `hsl(var(--${name}))`;

const surface = (name) => ({
  DEFAULT: token(name),
  foreground: token(`${name}-foreground`),
});

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  plugins: [typography],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        foreground: token("foreground"),
        card: surface("card"),
        popover: surface("popover"),
        primary: { ...surface("primary"), bright: token("primary-bright") },
        secondary: surface("secondary"),
        muted: surface("muted"),
        accent: surface("accent"),
        destructive: { ...surface("destructive"), bright: token("destructive-bright") },
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
      },
      fontFamily: {
        sans: ["var(--font-geist)"],
        heading: ["var(--font-space-grotesk)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
      animation: {
        marquee: "marquee var(--duration) linear infinite",
        twinkle: "twinkle 6s ease-in-out infinite alternate",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(calc(-100% - var(--gap)))" } },
        twinkle: { to: { opacity: "0.35" } },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
};
