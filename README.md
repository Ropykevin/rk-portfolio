# Ropy Kevin — Portfolio

A premium personal portfolio website for **Ropy Kevin**, Full Stack Software Engineer, SaaS Architect, and Cloud & DevOps Engineer.

## Tech Stack

- **Next.js 15** — React framework with App Router
- **TypeScript** — Type-safe development
- **Tailwind CSS 4** — Utility-first styling
- **Framer Motion** — Smooth animations
- **shadcn/ui** — Accessible UI components
- **Lucide Icons** — Beautiful icon set
- **next-themes** — Dark/Light mode

## Features

- Dark mode by default with light mode toggle
- Glassmorphism design with gradient accents
- Animated hero with typing effect and particle background
- Skills with animated progress bars
- Project filtering by category
- Experience timeline
- Blog preview section
- Testimonials
- Contact form with world map background
- Scroll progress indicator & cursor glow effect
- SEO optimized with Open Graph & structured data
- Fully responsive mobile navigation
- Custom 404 page
- Loading skeletons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # Page sections (Hero, About, etc.)
│   ├── shared/           # Reusable components
│   ├── ui/               # shadcn/ui components
│   └── providers/        # Context providers
├── data/                 # Portfolio content data
├── hooks/                # Custom React hooks
└── lib/                  # Utilities & constants
```

## Customization

- Update personal info in `src/lib/constants.ts`
- Modify portfolio content in `src/data/portfolio.ts`
- Adjust colors in `src/app/globals.css`

## License

MIT
