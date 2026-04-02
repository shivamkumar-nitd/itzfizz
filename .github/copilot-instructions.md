<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a scroll-driven hero section animation project built with Next.js, React, TypeScript, Tailwind CSS, and GSAP.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animation**: GSAP with ScrollTrigger plugin
- **Package Manager**: npm

## Key Files & Components

- `src/components/HeroSection.tsx` - Main hero section with scroll animations
- `src/components/ContentSection.tsx` - Content cards section below hero
- `src/app/page.tsx` - Main page component
- `src/app/layout.tsx` - Root layout with metadata
- `src/app/globals.css` - Global styles and animation utilities

## Development Guidelines

### When Adding Features
1. Use 'use client' directive for interactive components
2. Create components in `src/components/` directory
3. Use GSAP for animations with ScrollTrigger for scroll-based effects
4. Prefer `transform` and `opacity` properties for performance
5. Add TypeScript types for all props

### Animation Best Practices
- Use relative positioning (transform) over absolute positioning changes
- Leverage ScrollTrigger scrub for smooth scroll binding
- Clean up animations on component unmount
- Use `will-change` CSS class for GPU acceleration when needed

### Styling Guidelines
- Use Tailwind CSS utility classes for styling
- Follow responsive design patterns (mobile-first)
- Use consistent color scheme (primary: cyan-400, background: slate-900)
- Add hover/transition effects for interactive elements

## Building & Running

- Development: `npm run dev` (runs on http://localhost:3000)
- Build: `npm run build`
- Production: `npm start`
- Lint: `npm run lint`

## Performance Considerations

- Monitor scroll events to avoid performance issues
- Use GSAP ScrollTrigger for efficient scroll listening
- Keep animations GPU-accelerated with transforms
- Test on various devices for smooth performance

## Customization

- Hero headline text in HeroSection.tsx
- Statistics in HeroSection.tsx
- Colors and spacing via Tailwind CSS classes
- Animation timings in GSAP configuration

## Project Setup Status

✅ Next.js project initialized with:
- TypeScript support
- Tailwind CSS 4
- ESLint configuration
- App Router setup
- GSAP installed with ScrollTrigger

✅ Components created:
- HeroSection with scroll animations
- ContentSection with fade-in effects

✅ Documentation:
- README.md with complete setup and customization guide
- This file for development guidelines
