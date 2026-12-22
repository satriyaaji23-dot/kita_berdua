/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFDF7',
        paper: '#FFF9EE',
        blush: '#F9C6D0',
        roseSoft: '#F29CB0',
        peach: '#FFD8BE',
        sage: '#D8E8D4',
        lavender: '#E5D9F2',
        cocoa: '#3D3535',
        cocoaLight: '#6E6161',
      },
      fontFamily: {
        hand: ['"Caveat"', 'cursive'],
        body: ['"Quicksand"', 'sans-serif'],
      },
      boxShadow: {
        polaroid: '0 10px 25px -5px rgba(61, 53, 53, 0.14), 0 4px 10px -4px rgba(61, 53, 53, 0.08)',
        note: '4px 6px 15px rgba(61, 53, 53, 0.10)',
        book: '0 22px 45px -12px rgba(61, 53, 53, 0.22), 0 8px 18px -6px rgba(61, 53, 53, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
      },
    },
  },
  plugins: [],
};
