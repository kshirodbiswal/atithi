/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Cormorant Garamond"', "Georgia", "serif"],
                sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
                odia: ['"Noto Serif Odia"', "serif"],
                deva: ['"Rozha One"', "serif"],
            },
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                ivory: "#FAF7F2",
                stone2: "#F1ECE1",
                gold: "#C89D47",
                terra: "#8C3B1A",
                olive: "#2D3E2F",
                bark: "#1E1A17",
                sage: "#D8E2DC",
                inkbody: "#4A423B",
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            keyframes: {
                breathe: {
                    "0%, 100%": { opacity: "0.75", transform: "scale(1)" },
                    "50%": { opacity: "1", transform: "scale(1.015)" },
                },
                "float-y": {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
            animation: {
                breathe: "breathe 6s ease-in-out infinite",
                "float-y": "float-y 7s ease-in-out infinite",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
