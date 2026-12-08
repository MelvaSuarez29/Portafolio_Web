/** @type {import('tailwindcss').Config} */
const sans = [
  '"Plus Jakarta Sans"',
  "system-ui",
  "-apple-system",
  '"Segoe UI"',
  "Roboto",
  "sans-serif",
];

const typeFamilies = {
  sans,
  display: sans,
  body: sans,
  "body-lg": sans,
  "body-md": sans,
  "body-sm": sans,
  "badge-code": sans,
  "headline-lg-mobile": sans,
  "headline-lg": sans,
  "headline-md": sans,
  "headline-sm": sans,
  "label-md": sans,
  "label-sm": sans,
  "display-hero": sans,
  "display-hero-mobile": sans,
};

const typeSizes = {
  "display-hero": ["3.5rem", { lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "800" }],
  "display-hero-mobile": ["2.25rem", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "800" }],
  "headline-lg": ["2.25rem", { lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "700" }],
  "headline-lg-mobile": ["1.75rem", { lineHeight: "1.3", letterSpacing: "-0.015em", fontWeight: "700" }],
  "headline-md": ["1.5rem", { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "600" }],
  "headline-sm": ["1.25rem", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "600" }],
  "body-lg": ["1.125rem", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "400" }],
  "body-md": ["1rem", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "400" }],
  "body-sm": ["0.875rem", { lineHeight: "1.5", letterSpacing: "0.01em", fontWeight: "400" }],
  "label-md": ["0.875rem", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "600" }],
  "label-sm": ["0.75rem", { lineHeight: "1.2", letterSpacing: "0.06em", fontWeight: "600" }],
  "badge-code": ["0.75rem", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "500" }],
};

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Marca / acentos
        "cyan-neon": "#38BDF8",
        "purple-vibrant": "#A855F7",
        "success-emerald": "#10B981",
        primary: "#b4c5ff",
        "primary-container": "#2563eb",
        "inverse-primary": "#0053db",
        "primary-fixed": "#dbe1ff",
        "primary-fixed-dim": "#b4c5ff",
        "on-primary": "#002a78",
        "on-primary-container": "#eeefff",
        "on-primary-fixed": "#00174b",
        "on-primary-fixed-variant": "#003ea8",
        secondary: "#4cd7f6",
        "secondary-container": "#03b5d3",
        "secondary-fixed": "#acedff",
        "secondary-fixed-dim": "#4cd7f6",
        "on-secondary": "#003640",
        "on-secondary-container": "#00424e",
        "on-secondary-fixed": "#001f26",
        "on-secondary-fixed-variant": "#004e5c",
        tertiary: "#d0bcff",
        "tertiary-container": "#7d4ce7",
        "tertiary-fixed": "#e9ddff",
        "tertiary-fixed-dim": "#d0bcff",
        "on-tertiary": "#3c0091",
        "on-tertiary-container": "#f6edff",
        "on-tertiary-fixed": "#23005c",
        "on-tertiary-fixed-variant": "#5516be",

        // Superficies
        background: "#0d1227",
        surface: "#0d1227",
        "surface-dim": "#0d1227",
        "surface-deep": "#050714",
        "surface-container-lowest": "#080d22",
        "surface-container-low": "#151a30",
        "surface-container": "#1a1e34",
        "surface-container-high": "#24293f",
        "surface-container-highest": "#2f344a",
        "surface-variant": "#2f344a",
        "surface-bright": "#33384f",
        "surface-tint": "#b4c5ff",
        "surface-card": "rgba(10,15,36,0.72)",
        "surface-elevated": "rgba(22,30,66,0.6)",
        "inverse-surface": "#dde1fe",
        "inverse-on-surface": "#2a2f46",

        // Texto
        "text-primary": "#F8FAFC",
        "text-secondary": "#94A3B8",
        "text-muted": "#64748B",
        "on-background": "#dde1fe",
        "on-surface": "#dde1fe",
        "on-surface-variant": "#c3c6d7",

        // Bordes / error
        outline: "#8d90a0",
        "outline-variant": "#434655",
        "border-glass": "rgba(56,189,248,0.16)",
        "border-glow": "rgba(139,92,246,0.35)",
        error: "#ffb4ab",
        "error-container": "#93000a",
        "on-error": "#690005",
        "on-error-container": "#ffdad6",

        // Colores puntuales de herramientas
        "git-orange": "#f59e0b",
        "js-yellow": "#facc15",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },
      spacing: {
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2.5rem",
        "space-2xl": "4rem",
        "space-3xl": "6rem",
        gutter: "1.5rem",
        "gutter-mobile": "1rem",
        margin: "2rem",
        "margin-mobile": "1rem",
      },
      fontFamily: typeFamilies,
      fontSize: typeSizes,
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #38BDF8 0%, #2563eb 50%, #A855F7 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(56,189,248,.18), rgba(37,99,235,.18), rgba(168,85,247,.18))",
        "surface-fade":
          "linear-gradient(to top, rgba(21,26,48,.95) 0%, rgba(21,26,48,.4) 45%, transparent 100%)",
      },
      boxShadow: {
        glow: "0 0 24px rgba(56,189,248,0.28)",
        "glow-violet": "0 0 26px rgba(168,85,247,0.32)",
        card: "0 20px 60px rgba(2,6,23,0.45)",
        header: "0 1px 8px rgba(0,0,0,0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-soft": "pulse-soft 5s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};
