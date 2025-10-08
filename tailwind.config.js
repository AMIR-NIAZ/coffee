/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/components/**/*.{js,jsx,ts,tsx}","./src/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    },
    extend: {
      container : {
        center: true
      },
      colors : {
        "brown" : {
          "100" : "#ECE0D1",
          "300" : "#DBC1AC",
          "600" : "#967259",
          "900" : "#634839"
        }
      },
      boxShadow : {
        "nomal": "0px 1px 10px rgba(0, 0, 0, 0.05)"
      },
      borderRadius : {
        "4xl": "2rem"
      },
      fontFamily: {
        "Dana": "Dana",
        "Medium": "Medium",
        "DemiBold": "DemiBold",
        "Moraba-bold": "MorabaBolde",
        "Moraba-Light": "MorabaLight",
        "Moraba-Regular": "MorabaRegular",
        
      },
      letterSpacing: {
        "tightest": "-0.065em"
      }
    },
  },
  plugins: [
    function ({addVariant}) {
      addVariant('child', '&>*')
      addVariant('child-hover', '&>*:hover')
    }
  ],
}

