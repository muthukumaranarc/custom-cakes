/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FCF7F2',
        blush: '#FAF0ED',
        paper: '#F7F7F5',
        ink: '#1C1C1A',
        muted: '#6B6B66',
        soft: '#999994',
        line: '#EBE8E5',
        line2: '#DBDBD9',
        rose: '#D68580',
        roseDark: '#C9726D',
        roseSoft: '#F5EDEB',
        peach: '#EDBDB8',
        sand: '#F2E5DB',
        sage: '#E5EBE0',
        gold: '#F2B84D',
        link: '#00738C',
        success: '#218C47',
        successBg: '#E5F7EB',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 8px 24px 0 rgba(0,0,0,0.06)',
        soft: '0 2px 8px 0 rgba(0,0,0,0.04)',
      },
      borderRadius: {
        card: '16px',
      },
      maxWidth: {
        site: '1280px',
      },
    },
  },
  plugins: [],
}
