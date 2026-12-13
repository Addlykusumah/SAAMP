import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "light-primary": "#003C9F",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#0F52CC",
        "light-primary-tint": "#DBE1FF",
        "light-on-primary-tint": "#00184A",
        "light-surface": "#FAF8FF",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#F3F3FD",
        "light-surface-container": "#EDEDF8",
        "light-on-surface": "#191B23",
        "light-surface-variant": "#DFE2F3",
        "light-on-surface-variant": "#434654",
        "light-outline": "#737685",
        "light-outline-variant": "#C3C6D6",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ['"Instrument Sans"', "sans-serif"],
        headline: ['"Instrument Sans"', "sans-serif"],
        title: ['"Plus Jakarta Sans"', "sans-serif"],
        body: ['"Plus Jakarta Sans"', "sans-serif"],
        label: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"Red Hat Mono"', "monospace"],
      },
      fontSize: {
        "display-lg": [
          "44px",
          {
            lineHeight: "52px",
            letterSpacing: "-0.5px",
            fontWeight: "700",
          },
        ],
        "display-lg-mobile": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.25px",
            fontWeight: "700",
          },
        ],
        "headline-lg": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.25px",
            fontWeight: "700",
          },
        ],
        "headline-md": [
          "24px",
          {
            lineHeight: "32px",
            letterSpacing: "-0.15px",
            fontWeight: "700",
          },
        ],
        "headline-sm": [
          "20px",
          {
            lineHeight: "28px",
            fontWeight: "600",
          },
        ],
        "title-lg": [
          "18px",
          {
            lineHeight: "26px",
            fontWeight: "600",
          },
        ],
        "title-md": [
          "16px",
          {
            lineHeight: "24px",
            fontWeight: "600",
          },
        ],
        "body-lg": [
          "16px",
          {
            lineHeight: "26px",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "14px",
          {
            lineHeight: "22px",
            fontWeight: "400",
          },
        ],
        "body-sm": [
          "13px",
          {
            lineHeight: "20px",
            fontWeight: "400",
          },
        ],
        "label-lg": [
          "14px",
          {
            lineHeight: "20px",
            fontWeight: "600",
          },
        ],
        "label-md": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.25px",
            fontWeight: "600",
          },
        ],
        "label-sm": [
          "11px",
          {
            lineHeight: "16px",
            letterSpacing: "0.5px",
            fontWeight: "600",
          },
        ],
        "mono-md": [
          "13px",
          {
            lineHeight: "18px",
            fontWeight: "500",
          },
        ],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "220ms",
        "surface-exit": "150ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
        "surface-exit": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
      keyframes: {
        floatSlow: {
          "0%,100%": {
            transform: "translateY(0) rotate(0)",
          },
          "50%": {
            transform: "translateY(-10px) rotate(2deg)",
          },
        },
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "float-delayed": "floatSlow 7.5s ease-in-out 1.5s infinite",
      },
    },
  },
  plugins: [forms, containerQueries],
};

export default config;
