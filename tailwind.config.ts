import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter Tight"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'monospace'],
        // Handwriting, for the marks scrawled over titles.
        hand: ['"Just Another Hand"', 'cursive'],
        sans: ['"Inter Tight"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        // Night palette from the design system (see src/index.css).
        paper: {
          DEFAULT: "hsl(var(--paper))",
          raised: "hsl(var(--paper-raised))",
          sunk: "hsl(var(--paper-sunk))",
        },
        ink: {
          DEFAULT: "hsl(var(--ink))",
          muted: "hsl(var(--ink-muted))",
        },
        line: {
          DEFAULT: "hsl(var(--line))",
          strong: "hsl(var(--line-strong))",
        },
        moss: "hsl(var(--moss))",
        "on-moss": "hsl(var(--on-moss))",
      },
    },
  },
  plugins: [
    // `light:` styles apply only in the Bone (light) theme.
    plugin(({ addVariant }) => addVariant("light", "html.light &")),
  ],
} satisfies Config;
