/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210 40% 4%)',
        foreground: 'hsl(210 40% 98%)',
        card: 'hsl(210 40% 8%)',
        'card-foreground': 'hsl(210 40% 98%)',
        popover: 'hsl(210 40% 8%)',
        'popover-foreground': 'hsl(210 40% 98%)',
        primary: 'hsl(193 100% 50%)',
        'primary-foreground': 'hsl(210 40% 98%)',
        secondary: 'hsl(210 40% 15%)',
        'secondary-foreground': 'hsl(210 40% 98%)',
        muted: 'hsl(210 40% 15%)',
        'muted-foreground': 'hsl(210 40% 60%)',
        accent: 'hsl(210 40% 15%)',
        'accent-foreground': 'hsl(210 40% 98%)',
        destructive: 'hsl(0 62.8% 30.6%)',
        'destructive-foreground': 'hsl(210 40% 98%)',
        border: 'hsl(210 40% 20%)',
        input: 'hsl(210 40% 15%)',
        ring: 'hsl(193 100% 50%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '6px',
        xs: '4px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 255, 255, 0.3)',
        'neon-lg': '0 0 40px rgba(0, 255, 255, 0.4)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        'glass': '10px',
      },
    },
  },
  plugins: [],
}