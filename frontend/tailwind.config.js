/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#006767", "primary-fixed": "#4ff9f9", "primary-container": "#008282", "secondary-fixed-dim": "#ffafd4", "surface-bright": "#fdf8ff", "surface-container-highest": "#e6deff", "on-error-container": "#93000a", "on-surface-variant": "#454555", "on-primary-fixed-variant": "#004f50", "on-tertiary-fixed-variant": "#573094", "on-primary-container": "#f3fffe", tertiary: "#6d46ab", "surface-container-lowest": "#ffffff", surface: "#fdf8ff", "on-surface": "#1c153c", "on-secondary-fixed-variant": "#8a005e", "tertiary-container": "#8660c6", "on-background": "#1c153c", "inverse-on-surface": "#f4eeff", secondary: "#b00079", "surface-variant": "#e6deff", "error-container": "#ffdad6", "tertiary-fixed-dim": "#d5baff", "inverse-surface": "#322b52", "surface-container-high": "#ece4ff", "secondary-fixed": "#ffd8e8", "on-tertiary": "#ffffff", "outline-variant": "#c6c4d8", "on-tertiary-fixed": "#270057", "on-secondary-fixed": "#3d0027", "surface-tint": "#006a6a", "on-error": "#ffffff", "on-secondary": "#ffffff", "on-secondary-container": "#fffbff", background: "#fdf8ff", "tertiary-fixed": "#ecdcff", error: "#ba1a1a", "secondary-container": "#db0b97", "surface-dim": "#ded4ff", "primary-fixed-dim": "#16dcdc", "on-primary": "#ffffff", "on-primary-fixed": "#002020", "on-tertiary-container": "#fffbff", "surface-container-low": "#f7f1ff", "surface-container": "#f1ebff", "inverse-primary": "#16dcdc", outline: "#767587", "primary-dim": "#3332d8", "tertiary-dim": "#882a6a", "error-dim": "#a70138", "secondary-dim": "#523da6"
      },
      borderRadius: {
        DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px"
      },
      spacing: {
        base: "4px", "margin-mobile": "16px", "margin-desktop": "64px", xl: "40px", xs: "4px", sm: "8px", md: "16px", "max-width": "1280px", gutter: "24px", lg: "24px"
      },
      fontFamily: {
        "body-md": ["Inter", "sans-serif"], "label-md": ["Geist", "sans-serif"], "body-lg": ["Inter", "sans-serif"], "display-lg": ["Inter", "sans-serif"], "headline-lg": ["Inter", "sans-serif"], "label-sm": ["Geist", "sans-serif"], "headline-md": ["Inter", "sans-serif"], "headline-lg-mobile": ["Inter", "sans-serif"], headline: ["Inter", "sans-serif"], display: ["Inter", "sans-serif"], body: ["Inter", "sans-serif"], label: ["Geist", "sans-serif"]
      },
      fontSize: {
        "body-md": ["16px", {lineHeight: "24px", fontWeight: "400"}], "label-md": ["14px", {lineHeight: "20px", letterSpacing: "0.02em", fontWeight: "500"}], "body-lg": ["18px", {lineHeight: "28px", fontWeight: "400"}], "display-lg": ["48px", {lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700"}], "headline-lg": ["32px", {lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600"}], "label-sm": ["12px", {lineHeight: "16px", fontWeight: "600"}], "headline-md": ["24px", {lineHeight: "32px", fontWeight: "600"}], "headline-lg-mobile": ["24px", {lineHeight: "32px", fontWeight: "600"}]
      }
    },
  },
  plugins: [],
}
