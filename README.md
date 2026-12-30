# Cinematic Portfolio

A cinematic, production-ready portfolio website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- 🎬 Cinematic scroll-controlled hero section with video background
- 🎨 Modern, responsive design with smooth animations
- 📱 Fully mobile-responsive
- 🎯 Smooth scroll with Lenis
- 🔥 Project cards with stacking animation effect
- 📧 Contact form with Formspree integration
- 💼 Resume download functionality
- ⚡ Fast build times with Vite

## Tech Stack

- **React 18** - UI Framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lenis** - Smooth scroll
- **Formspree** - Contact form backend

## Getting Started

### Prerequisites

- Node.js 16+ and npm installed

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd cinematic-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Add your private assets (see ASSETS_README.md)
   - Place your resume PDF in `/public/resume.pdf`
   - Place your hero video in `/public/videos/hero.mp4`
   - Place your images in `/src/assets/`

4. Run development server
```bash
npm run dev
```

5. Build for production
```bash
npm run build
```

## Project Structure

```
cinematic-portfolio/
├── public/
│   ├── resume.pdf          # Your resume (not tracked)
│   └── videos/             # Video assets (not tracked)
├── src/
│   ├── assets/             # Images (not tracked)
│   ├── components/         # React components
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── ScrollStack.tsx # Stacking animation
│   ├── App.tsx
│   └── main.tsx
├── ASSETS_README.md        # Guide for adding private assets
└── README.md
```

## Privacy & Security

This project uses `.gitignore` to protect your private information:
- Resume PDF
- Personal images and videos
- Environment variables
- Temporary documentation

See `ASSETS_README.md` for details on required assets.

## Sections

1. **Hero** - Cinematic video background with auto-play
2. **About** - Personal introduction and background
3. **Projects** - Featured projects with stacking card animation
4. **Skills** - Technical skills organized by category
5. **Experience** - Professional timeline
6. **Contact** - Contact form with social links

## Configuration

### Contact Form
The contact form uses Formspree. Update the endpoint in `src/components/ContactSection.tsx`:
```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  // ...
});
```

### Social Links
Update your social links in `src/components/ContactSection.tsx`:
```typescript
<a href="https://github.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer">
<a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank" rel="noopener noreferrer">
```

## Performance

- Build time: ~300ms
- Production bundle: ~391KB (gzipped: ~121KB)
- 60fps smooth animations
- GPU-accelerated transforms

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is for personal use. Feel free to fork and customize for your own portfolio.

## Credits

Built by Ahmad Raza Qadri
