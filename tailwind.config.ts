import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        night: "#03050a",
        mist: "#edf3fa",
        muted: "#708097",
        line: "#dbe4ee",
        brand: "#3479f6"
      },
      boxShadow: {
        glass: "0 24px 80px rgba(3, 5, 10, 0.2)",
        soft: "0 18px 70px rgba(31, 49, 75, 0.08)"
      },
      borderRadius: {
        card: "22px"
      }
    }
  },
  plugins: []
};

export default config;
