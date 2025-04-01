import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import type { PluginAPI } from 'tailwindcss/types/config'

const config = {
  darkMode: ['class'],
  content: ['./pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  prefix: '',
  theme: {
    extend: {
      screens: {
        s: '360px',
        '2s': '600px',
        m: '768px',
        l: '1024px',
        '3l': '1120px',
        '2l': '1280px',
        xl: '1440px',
        xxl: '1920px'
      },
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          s: '100%',
          l: '100%',
          xl: '1300px'
        }
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        flashWhite: 'var(--flashWhite)',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        primaryOrange: 'var(--primaryOrange)',
        primaryDark: 'var(--primaryDark)',
        primaryTurcoaz: 'var(--primaryTurcoaz)',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        navy: {
          DEFAULT: 'hsl(var(--navy))'
        },
        subtleBlack: {
          DEFAULT: 'hsl(var(--subtleBlack))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0'
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: '0'
          }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      },
      fontSize: {
        base: '16px'
      },
      fontFamily: {
        funnel: ['var(--font-funnel)']
      }
  }
  },
  plugins: [
    require('tailwindcss-animate'),
    function addBase({ addBase, theme }: PluginAPI) {
      addBase({
        body: {
          fontSize: theme('fontSize.base')
          // letterSpacing: '0px'
        },
        'h1, h2, h3, h4, h5, h6': {
          letterSpacing: '-1px'
        },
        h1: {
          fontSize: '3rem',
          fontWeight: 'bold',
          lineHeight: '3rem'
        },
        h2: {
          fontSize: '2.25rem',
          fontWeight: '500',
          lineHeight: '2.5rem'
          // marginBottom: '1rem'
        },
        h3: {
          fontSize: '1.5em',
          lineHeight: '2rem'

          // marginBottom: '1.5rem'
        }
      })
    }
  ]
} satisfies Config

export default config
