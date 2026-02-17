/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lik: {
          green: '#064e3b', // Emerald 900 (Main Card/Section Bg)
          emerald: '#022c22', // Emerald 950 (Deepest Background)
          teal: '#115e59', // Teal 800 (Accents)
          gold: '#fbbf24', // Amber 400 (Primary Action/Highlight)
          'gold-light': '#fef3c7', // Amber 100 (Light Text)
          'gold-premium': '#f59e0b', // Amber 500 (Hover State)
          'green-dark': '#022c22', // Match emerald for text-dark legacy compatibility
          white: '#ecfdf5', // Emerald 50 (Main Text)
        },
        emp: {
          primary: '#2F6B4F', // Primary Brand Green
          sage: '#E6F0EA', // Soft Sage Navbar
          gold: '#D4AF37', // Premium Gold
          dark: '#1F5C3E', // Dark Green (Buttons)
          light: '#F7F9F8', // Light Page Background
          card: '#FFFFFF', // Card Background
          border: '#E3E8E5', // Border Color
          text: {
            primary: '#1F2937',
            secondary: '#6B7280'
          },
          status: {
            open: '#F59E0B',
            progress: '#3B82F6',
            resolved: '#10B981'
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
      },
      backgroundImage: {
        'emerald-gradient': 'linear-gradient(to bottom right, #064e3b, #065f46, #115e59)',
        'glass-card': 'linear-gradient(145deg, rgba(6, 78, 59, 0.4), rgba(6, 78, 59, 0.1))',
      }
    },
  },
  plugins: [],
}
