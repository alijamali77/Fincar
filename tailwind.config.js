const withMT = require("@material-tailwind/react/utils/withMT");

/** @type {import('tailwindcss').Config} */
module.exports = withMT({
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      screens: {
        sm: "100%",
        md: "100%",
        lg: "80%",
        xl: "1500px",
      },
    },
    extend: {
      boxShadow: {
        brandYellow: "0px 1px 3px 0px #E29E22",
        brandButton: "0px 1px 3px 0px rgba(0, 0, 0, 0.5)",
        light: "0px 1px 3px 1px rgba(0, 0, 0, 0.15)",
        Elevation: " 0px 1px 2px 0px rgba(0, 0, 0, 0.30)",
        selective: "5px 0px 2px 0px rgba(0, 0, 0, 0.30)",
        carCard: "4px 0px 10px 0px rgba(0, 0, 0, 0.30)",
      },
      dropShadow: {
        Elevation: "  0 5px 2px #d3691f",
      },
      screens: {
        smm: "320px",
        smd: "348px",
        sml : "450px",
        xxl: "1528px",
      },
      fontFamily:{
        roboto : ["Roboto"]
      },
      colors: {
        brandBlue: {
          DEFAULT: "#265EA7",
          50: "#A8C8FF",
          100: "#D6E3FF",
          200: "#6092DD",
          300: "#2c6bbe",
          700: "#003061",
          800: "#00468A",
        },
        brandGray: {
          DEFAULT: "#8E9192",
          50: "#F8FAFA",
          100: "#C1C7CE",
          150: "#8B9198",
          200: "#747878",
        },
        brandZinc: {
          DEFAULT: "#191C1D",
          300: "#001B3C",
          500: "#72787E",
        },
        brandNeutral: {
          DEFAULT: "#E1E3E3",
        },
        brandSky: {
          DEFAULT: "#004689",
          100: "#DFE8FF",
          200: "#F8FAFA",
        },
        brandWhite: {
          DEFAULT: "#FFFFFF",
          100: "#F9F9FF",
        },
        brandSlate: {
          DEFAULT: "#ECF1F9",
        },
        brandBlack: {
          DEFAULT: "#191C1D",
          50: "#2E3132",
          100: "#1C1B1F",
          200: "#49454F",
          300: "#5C5F5F",
          500: "#41474D",
        },
        brandAmber: {
          DEFAULT: "#FFBA45",
          100: "#FFDDB0"
        },
        brandYellow: {
          DEFAULT: "#E29E22",
          600: "#d69721",
        },
        brandIndigo: {
          DEFAULT: "#ECF0FF",
        },
        brandRed: {
          DEFAULT: "#DA0D0B",
          100: "#AC3231",
        },
        brandBrown: {
          DEFAULT: "#805600",
        },
        brandStone:{
          DEFAULT: "#442C00"
        },
        brandPink:{
          DEFAULT : "#F9F9FF",
        }
      },
      fontSize: {
        "2px": "2px",
        "10px": "10px",
        "11px": "11px",
        "12px": "12px",
        "13px": "13px",
        "14px": "14px",
        "15px": "15px",
        "16px": "16px",
        "20px": "20px",
        "22px": "22px",
        "24px": "24px",
        "28px": "28px",
        "32px": "32px",
        "35px": "35px",
        "36px": "36px",
        "44px": "44px",
        "45px": "45px",
        "57px": "57px",
      },
      spacing: {
        "1px": "1px",
        "5px": "5px",
        "8px": "8px",
        "10px": "10px",
        "11px": "11px",
        "12px": "12px",
        "13px": "13px",
        "15px": "15px",
        "14px": "14px",
        "20px": "20px",
        "24px": "24px",
        "27px": "27px",
        "30px": "30px",
        "60px": "60px",
        "90px": "90px",
        "38px": "38px",
        "40px": "40px",
        "41px": "41px",
        "43px": "43px",
        "43px": "43px",
        "48px": "48px",
        "50px": "50px",
        "87.5px": "87.5px",
        "170px": "170px",
        "211px": "211px",
        "225px": "225px",
        "313px": "313px",
        "500px": "500px",
        "587px": "587px",
        "760px": "760px",
      },
      lineHeight: {
        "16px": "16px",
        "20px": "20px",
        "24px": "24px",
        "28px": "28px",
        "32px": "32px",
        "36px": "36px",
        "40px": "40px",
        "44px": "44px",
        "52px": "52px",
        "64px": "64px",
      },
      letterSpacing: {
        0.1: "0.1px",
        0.15: "0.15px",
        0.25: "0.25px",
        0.5: "0.5px",
        5: "5px",
      },
      borderRadius: {
        "4px": "4px",
        "6px": "6px",
        "8px": "8px",
      },
    },
  },
  plugins: [

  ],
});
