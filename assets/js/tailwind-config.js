/* FROZEN SHARED FILE — do not edit. Tailwind theme tokens for every page. */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#4F75FF', 50: '#E8EEFF', 100: '#D5DFFF', 200: '#B5C6FF', 300: '#8FA8FF', 400: '#6F8EFF', 500: '#4F75FF', 600: '#3A5CE0', 700: '#2D47B5', 800: '#223A92' },
        ink: { DEFAULT: '#0F172A', 800: '#172036', 700: '#1E2A47' },
        copy: '#475569', mist: '#F8FAFC', edge: '#CBD8F6', sky: '#38BDF8', gold: '#F5B83D'
      },
      fontFamily: {
        heading: ['Quicksand', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Fira Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        slab: '0 1px 0 #fff inset, 0 6px 0 -1px #CBD8F6, 0 24px 38px -16px rgba(15,23,42,0.30)',
        'slab-lift': '0 1px 0 #fff inset, 0 9px 0 -1px #B5C6FF, 0 34px 48px -16px rgba(15,23,42,0.38)',
        'slab-dark': '0 1px 0 rgba(255,255,255,0.08) inset, 0 6px 0 -1px #060B18, 0 24px 38px -16px rgba(0,0,0,0.6)',
        key: '0 6px 0 #2D47B5, 0 16px 24px -8px rgba(58,92,224,0.55)',
        'key-down': '0 2px 0 #2D47B5, 0 6px 12px -4px rgba(58,92,224,0.5)',
        'key-light': '0 6px 0 #B5C6FF, 0 16px 24px -8px rgba(0,0,0,0.35)',
        'key-sm': '0 4px 0 #2D47B5, 0 10px 16px -6px rgba(58,92,224,0.5)',
        inset: 'inset 0 2px 5px rgba(15,23,42,0.10)'
      },
      backgroundImage: {
        'iso-light': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M0 32 32 0 64 32 32 64Z' fill='none' stroke='%230F172A' stroke-opacity='.045'/%3E%3C/svg%3E\")",
        'iso-dark': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M0 32 32 0 64 32 32 64Z' fill='none' stroke='%23ffffff' stroke-opacity='.06'/%3E%3C/svg%3E\")"
      },
      keyframes: {
        float3d: { '0%,100%': { transform: 'translateY(0) rotateX(0deg) rotateY(0deg)' }, '50%': { transform: 'translateY(-14px) rotateX(4deg) rotateY(-5deg)' } },
        sway: { '0%,100%': { transform: 'rotateY(-9deg) rotateX(3deg)' }, '50%': { transform: 'rotateY(9deg) rotateX(-1deg)' } },
        cube: { '0%,18%': { transform: 'rotateX(-14deg) rotateY(0deg)' }, '25%,43%': { transform: 'rotateX(-14deg) rotateY(-90deg)' }, '50%,68%': { transform: 'rotateX(-14deg) rotateY(-180deg)' }, '75%,93%': { transform: 'rotateX(-14deg) rotateY(-270deg)' }, '100%': { transform: 'rotateX(-14deg) rotateY(-360deg)' } },
        blink: { '0%,93%,100%': { transform: 'scaleY(1)' }, '96.5%': { transform: 'scaleY(0.08)' } },
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marqueeRev: { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        pulseRing: { '0%': { transform: 'scale(0.9)', opacity: '0.6' }, '100%': { transform: 'scale(1.8)', opacity: '0' } },
        shine: { '0%': { transform: 'translateX(-130%)' }, '100%': { transform: 'translateX(230%)' } },
        drawLine: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } }
      },
      animation: {
        float3d: 'float3d 7s ease-in-out infinite', sway: 'sway 9s ease-in-out infinite', cube: 'cube 18s ease-in-out infinite',
        blink: 'blink 6s ease-in-out infinite', 'fade-up': 'fadeUp 0.8s ease-out both', 'fade-in': 'fadeIn 0.8s ease-out both',
        marquee: 'marquee 45s linear infinite', 'marquee-rev': 'marqueeRev 50s linear infinite',
        'pulse-ring': 'pulseRing 2.4s ease-out infinite', shine: 'shine 3.4s ease-in-out infinite',
        'draw-line': 'drawLine 1.2s ease-out both', 'spin-slow': 'spinSlow 30s linear infinite'
      }
    }
  },
  plugins: [function (api) { api.addVariant('dk', '.dk &'); }]
};
