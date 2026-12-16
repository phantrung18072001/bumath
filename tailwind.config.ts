import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  // light-only product; never-matching selector prevents Tailwind falling back to "media"
  darkMode: ["selector", ".bm-never-dark"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    // top-level (not extend) so xs/tab keep min-width ordering
    screens: {
      xs: "480px",
      sm: "640px",
      tab: "720px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // NOTE: var() colors have no alpha support: bg-bm-cam/50 does NOT work
        bm: {
        "cam": "var(--bm-cam)",
        "cam-dam": "var(--bm-cam-dam)",
        "cam-nhat": "var(--bm-cam-nhat)",
        "nen": "var(--bm-nen)",
        "trang": "var(--bm-trang)",
        "muc": "var(--bm-muc)",
        "muc-nhat": "var(--bm-muc-nhat)",
        "vien": "var(--bm-vien)",
        "xam": "var(--bm-xam)",
        "xanh-bang": "var(--bm-xanh-bang)",
        "phan": "var(--bm-phan)",
        "do": "var(--bm-do)",
        "do-nhat": "var(--bm-do-nhat)",
        "do-dam": "var(--bm-do-dam)",
        "vang": "var(--bm-vang)",
        "vang-nhat": "var(--bm-vang-nhat)",
        "vang-dam": "var(--bm-vang-dam)",
        "la": "var(--bm-la)",
        "la-nhat": "var(--bm-la-nhat)",
        "la-dam": "var(--bm-la-dam)",
        "muc-do": "var(--bm-muc-do)",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        tile: "var(--bm-r-tile)",
        card: "var(--bm-r-card)",
        ctl: "var(--bm-r-ctl)",
      },
      boxShadow: {
        "hard-s": "var(--bm-shadow-s)",
        "hard-m": "var(--bm-shadow-m)",
        "hard-l": "var(--bm-shadow-l)",
      },
      spacing: {
        block: "22px",
      },
      transitionDuration: {
        bm: "180ms",
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Baloo 2"', '"Be Vietnam Pro"', "sans-serif"],
        paper: ['"Times New Roman"', "Times", "serif"],
        hand: ['"Patrick Hand"', "cursive"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
