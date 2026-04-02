# ITZFIZZ - Scroll-Driven Hero Section Animation

A premium scroll-driven hero section animation built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, and **GSAP**. This project demonstrates smooth, performant animations that respond to user scroll interactions.

## 🎯 Features

- **Hero Section Layout**: Eye-catching headline with letter-spaced "WELCOME ITZFIZZ" text
- **Impact Metrics**: Display of statistics (98% satisfaction, 2.5K+ users, 99.9% uptime)
- **Initial Load Animation**: Smooth fade and staggered reveal of headline and statistics
- **Scroll-Based Animation**: 
  - Visual elements respond to scroll position with parallax effect
  - Smooth, natural motion using GSAP ScrollTrigger
  - GPU-accelerated transforms for optimal performance
- **Content Section**: Additional cards that fade in as user scrolls
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Navigate to the project directory:
```bash
cd itzfizz
```

2. Install dependencies (if not already installed):
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

The app will automatically reload when you make changes to the code.

### Build for Production

Build the application:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## 📊 Project Structure

```
itzfizz/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout with metadata
│   │   ├── page.tsx        # Main page component
│   │   └── globals.css     # Global styles and animations
│   ├── components/
│   │   ├── HeroSection.tsx      # Hero section with scroll animations
│   │   └── ContentSection.tsx   # Content cards with scroll triggers
│   └── (other Next.js files)
├── public/                 # Static assets
├── package.json           # Project dependencies
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 Animation Details

### Hero Section Animations

1. **Headline Initial Load**:
   - Each character fades in with slight upward movement
   - Staggered delay for smooth reveal effect
   - Duration: ~0.8s with 0.05s delay between characters

2. **Statistics Cards**:
   - Fade in with subtle upward movement
   - Triggered after headline animation
   - Duration: ~0.6s with 0.1s delay between cards

3. **Scroll Interactions**:
   - **Parallax Effect**: Headline moves upward as user scrolls
   - **Visual Element**: Glowing sphere moves and fades based on scroll position
   - **Scrub Effect**: Smooth 1:1 mapping between scroll and animation progress

### Content Cards
- Fade in with upward movement when entering viewport
- Triggered at 80% viewport height
- Smooth easing: power2.out

## 🛠 Technologies Used

- **Next.js 16**: React framework with app router
- **React 19**: UI component library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS 4**: Utility-first CSS framework
- **GSAP**: Professional animation library with ScrollTrigger
- **CSS**: Custom animations and responsive design

## ⚡ Performance Optimization

- ✅ GPU-accelerated transforms (translate, scale, opacity)
- ✅ ScrollTrigger for efficient scroll-based animations
- ✅ Minimal reflows and repaints
- ✅ Client-side rendering for smooth interactions
- ✅ Responsive images and optimized CSS
- ✅ Smooth scroll behavior at 60fps

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Change Hero Text
Edit the `headlineText` in `src/components/HeroSection.tsx`:
```typescript
const headlineText = 'W E L C O M E   I T Z F I Z Z';
```

### Modify Statistics
Update the statistics array in `HeroSection.tsx`:
```typescript
<div className="stat-item flex flex-col items-center">
  <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">YOUR_STAT%</div>
  <p className="text-gray-300 text-center text-sm md:text-base">YOUR_DESCRIPTION</p>
</div>
```

### Adjust Animation Speeds
Modify GSAP configuration in component files:
```typescript
gsap.to(element, {
  duration: 0.8,  // Change duration
  scrub: 1,       // Change scrub value for scroll binding
});
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [GSAP Documentation](https://gsap.com/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

## 🚀 Deployment

Deploy to Vercel (recommended for Next.js):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Your site will be live in minutes

Or use any static host that supports Next.js (Netlify, AWS Amplify, etc.).

## 📝 License

This project is open source and available under standard open-source licensing.

## 💡 Notes

- Animations are optimized for performance using GSAP's ScrollTrigger plugin
- All animations use `transform` and `opacity` properties for better performance
- The project uses client-side rendering ('use client') for interactive animations
- Responsive design adapts smoothly from mobile to desktop displays
