/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f5f2fc",
          100: "#ece5fa",
          200: "#d6c7f2",
          300: "#b491e6",
          400: "#8f5fd6",
          500: "#6A38C2",
          600: "#5b2fa8",
          700: "#4c2889",
          800: "#3a1f68",
          900: "#241340",
        },
        coral: {
          DEFAULT: "#F83002",
          50: "#fef1ed",
          500: "#F83002",
          600: "#d92902",
        },
        ink: "#120E1B",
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
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
      backgroundImage: {
        aurora:
          "radial-gradient(60% 60% at 15% 10%, rgba(106,56,194,0.16) 0%, rgba(106,56,194,0) 60%), radial-gradient(50% 50% at 85% 15%, rgba(248,48,2,0.12) 0%, rgba(248,48,2,0) 60%)",
        "brand-gradient": "linear-gradient(135deg, #6A38C2 0%, #4c2889 100%)",
      },
      boxShadow: {
        soft: "0 2px 10px rgba(18,14,27,0.06)",
        card: "0 8px 24px -8px rgba(18,14,27,0.12)",
        "card-hover": "0 16px 40px -12px rgba(106,56,194,0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}