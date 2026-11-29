/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#FDFBF7',
          100: '#FAF8F5',
          200: '#F4F0E8',
          300: '#E9E4D8',
          400: '#D6CFC0',
        },
        ink: {
          950: '#0C0C0C',
          900: '#151515',
          800: '#2A2927',
          600: '#5A5852',
          400: '#8A867E',
          300: '#BDB9AF',
        },
        electric: {
          DEFAULT: '#0038FF',
          hover: '#0029CC',
          light: '#EDF2FF',
          dark: '#0025B8',
          subtle: 'rgba(0, 56, 255, 0.08)',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        heading: ['"Montserrat Alternates"', 'sans-serif'],
        serif: ['"Montserrat Alternates"', 'sans-serif'],
        display: ['"Montserrat Alternates"', 'sans-serif'],
        notch: ['"Stack Sans Notch"', 'sans-serif'],
      },
      backgroundImage: {
        'paper-grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      letterSpacing: {
        'tighter-editorial': '-0.035em',
        'tight-editorial': '-0.02em',
        'wide-editorial': '0.08em',
      },
    },
  },
  plugins: [],
}
