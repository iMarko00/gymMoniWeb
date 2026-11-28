/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  // Preflight (Tailwind's CSS reset) is off so the existing homepage and style-lab CSS keep
  // their current look. src/styles.css already has its own small reset.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      // Brand tokens, mirrored from :root in src/styles.css (single source: the CSS variables).
      colors: {
        cream: 'var(--cream)',
        sand: {
          DEFAULT: 'var(--sand)',
          light: 'var(--sand-light)',
        },
        taupe: {
          DEFAULT: 'var(--taupe)',
          text: 'var(--taupe-text)',
        },
        'body-muted': 'var(--body-muted)',
        espresso: 'var(--espresso)',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: 'var(--radius-xl)',
        inner: 'var(--radius-inner)',
        btn: 'var(--radius-btn)',
      },
    },
  },
  plugins: [],
};
