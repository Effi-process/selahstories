# Selah Stories - Photography Portfolio

A high-end photography portfolio website built with Next.js 16, TypeScript, and GSAP animations.

## Features

- 🎨 **Minimalist Design** - Clean, elegant interface with focus on imagery
- ⚡ **High Performance** - Optimized for speed with Next.js 16 and Turbopack
- 🎬 **Smooth Animations** - GSAP-powered animations with Lenis smooth scrolling
- 📱 **Fully Responsive** - Beautiful on all devices
- ♿ **Accessible** - WCAG 2.2 AA compliant with reduced motion support
- 🎯 **SEO Optimized** - Semantic HTML, meta tags, and OpenGraph support
- 🔒 **Privacy First** - No tracking, GDPR compliant

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom design tokens
- **Animation**: GSAP 3 with ScrollTrigger, Lenis smooth scroll
- **Forms**: React Hook Form with Zod validation
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm, pnpm, or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── (legal)/           # Legal pages (Impressum, Datenschutz)
│   ├── globals.css        # Global styles & CSS variables
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── blocks/            # Page sections
│   │   ├── Hero.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Process.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   ├── ui/                # UI components
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   └── motion/            # Animation utilities
│       ├── SmoothScroll.tsx
│       ├── useGSAP.ts
│       └── useScrollAnimation.ts
├── lib/                   # Utilities
├── public/               # Static assets
│   └── images/           # Portfolio images
└── styles/               # Additional styles

```

## Customization

### Colors

Edit the CSS variables in `app/globals.css`:

```css
:root {
  --color-background: #E4E2D8;
  --color-accent: #D1BAA6;
  /* ... */
}
```

### Content

- **Services**: Edit `components/blocks/Services.tsx`
- **Portfolio**: Add images to `public/images/portfolio/`
- **About**: Update `components/blocks/About.tsx`
- **Testimonials**: Edit `components/blocks/Testimonials.tsx`
- **Contact**: Update form in `components/blocks/Contact.tsx`

### Images

Replace placeholder images in `public/images/` with your actual photography.
Supported formats: AVIF, WebP, JPG, PNG.

## Performance

- Lighthouse score target: 90+
- LCP < 1.5s
- INP < 200ms
- Automatic image optimization
- Route-based code splitting

## Accessibility

- Keyboard navigation
- Screen reader support
- Focus management
- Reduced motion support
- ARIA labels
- Semantic HTML

## License

© 2025 Selah Stories. All rights reserved.

## Contact

For inquiries: hello@selahstories.com
