import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "outline-variant": "#c1c6d7",
        surface: "#f7f9fb",
        "inverse-surface": "#2d3133",
        "surface-tint": "#0059c7",
        "on-primary": "#ffffff",
        "surface-container-low": "#f2f4f6",
        tertiary: "#465d7b",
        "primary-container": "#006ef2",
        "tertiary-fixed": "#d2e4ff",
        "secondary-fixed": "#d8e4f1",
        "on-tertiary": "#ffffff",
        "on-primary-fixed-variant": "#004398",
        "secondary-fixed-dim": "#bcc8d4",
        "error-container": "#ffdad6",
        "surface-container-lowest": "#ffffff",
        "tertiary-container": "#5f7695",
        "primary-fixed": "#d9e2ff",
        "on-error": "#ffffff",
        "inverse-on-surface": "#eff1f3",
        error: "#ba1a1a",
        "primary-fixed-dim": "#afc6ff",
        primary: "#0057c2",
        "on-background": "#191c1e",
        outline: "#727786",
        "on-primary-fixed": "#001a43",
        "on-secondary-container": "#5a6671",
        "surface-container": "#eceef0",
        "surface-container-highest": "#e0e3e5",
        "on-error-container": "#93000a",
        "on-surface-variant": "#414755",
        secondary: "#54606a",
        "on-surface": "#191c1e",
        background: "#f7f9fb",
        "surface-container-high": "#e6e8ea",
        "secondary-container": "#d8e4f1",
        "on-primary-container": "#fefcff",
        "on-secondary": "#ffffff",
        "on-secondary-fixed-variant": "#3d4852",
        "inverse-primary": "#afc6ff",
        "on-tertiary-fixed-variant": "#314865",
        "surface-variant": "#e0e3e5",
        portal: "#0759bd",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        margin: "2rem",
      },
      fontFamily: {
        "label-lg": ["Plus Jakarta Sans", "sans-serif"],
        "headline-md": ["Plus Jakarta Sans", "sans-serif"],
        "title-lg": ["Plus Jakarta Sans", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "headline-sm": ["Plus Jakarta Sans", "sans-serif"],
        "label-sm": ["Plus Jakarta Sans", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "headline-lg-mobile": ["Plus Jakarta Sans", "sans-serif"],
        "title-md": ["Plus Jakarta Sans", "sans-serif"],
        "body-sm": ["Inter", "sans-serif"],
        "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "label-lg": [
          "14px",
          {
            lineHeight: "20px",
            letterSpacing: "0.01em",
            fontWeight: "600",
          },
        ],
        "headline-md": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.01em",
            fontWeight: "700",
          },
        ],
        "title-lg": [
          "20px",
          {
            lineHeight: "28px",
            fontWeight: "600",
          },
        ],
        "body-md": [
          "14px",
          {
            lineHeight: "20px",
            fontWeight: "400",
          },
        ],
        "headline-sm": [
          "24px",
          {
            lineHeight: "32px",
            fontWeight: "600",
          },
        ],
        "label-sm": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.02em",
            fontWeight: "600",
          },
        ],
        "body-lg": [
          "16px",
          {
            lineHeight: "24px",
            fontWeight: "400",
          },
        ],
        "headline-lg-mobile": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.015em",
            fontWeight: "700",
          },
        ],
        "title-md": [
          "16px",
          {
            lineHeight: "24px",
            fontWeight: "600",
          },
        ],
        "body-sm": [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "400",
          },
        ],
        "headline-lg": [
          "48px",
          {
            lineHeight: "56px",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
      },
    },
  },
  plugins: [forms, containerQueries],
};

export default config;
