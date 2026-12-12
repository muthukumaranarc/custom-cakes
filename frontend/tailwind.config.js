/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F0',
        cream: '#FAF6F0',
        linen: '#F3ECE3',
        blush: '#F6E8E4',
        paper: '#F7F4EE',
        ink: '#1E1916',
        espresso: '#1E1916',
        cocoa: '#5C534D',
        muted: '#665D56',
        soft: '#948B84',
        line: '#E8E0D6',
        line2: '#D8CEC2',
        rose: '#B95E58',
        roseDark: '#9D4842',
        roseSoft: '#F6E8E4',
        peach: '#E8BEB8',
        sand: '#EFE5D8',
        sage: '#E2E8DC',
        champagne: '#C49A5C',
        gold: '#C9963B',
        link: '#8E423D',
        success: '#257948',
        successBg: '#E6F4EC',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 14px 36px -12px rgba(30, 25, 22, 0.10)',
        soft: '0 4px 16px -4px rgba(30, 25, 22, 0.06)',
        editorial: '0 24px 56px -18px rgba(30, 25, 22, 0.14)',
      },
      borderRadius: {
        card: '18px',
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
}
