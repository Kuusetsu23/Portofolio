# Moh Fiqhi - Portfolio Website

A modern portfolio website built with Next.js 16, React 19, and Tailwind CSS.

## Features

- Responsive design
- Dark/Light mode (via Tailwind and system preference)
- Sections: Hero, About, Skills, Projects, Contact
- Easy content editing via `src/data/portfolio.ts`
- Project cards with GitHub links
- Smooth animations with Framer Motion
- Icons from React Icons

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. Clone the repository (if applicable)
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm start
```

### Editing Content

All site content (name, role, about, skills, projects, contacts) is centralized in:

`src/data/portfolio.ts`

Edit this file to update your information. Remember to:

- Replace placeholder email (`your-email@example.com`) with your real email
- Update LinkedIn and TryHackMe URLs
- Optionally add a resume URL
- Add/remove/projects as needed

### Deploying

The output of `npm run build` is a static Next.js app that can be deployed to:

- Vercel (recommended, zero-config)
- Netlify
- GitHub Pages
- Any static hosting provider

## Project Structure

```
src/
├── app/                 # Next.js app router (pages, layout)
├── components/          # Reusable components (Hero, Navbar, etc.)
├── data/                # Centralized data (portfolio.ts)
├── lib/                 # Utility files (icons)
└── globals.css          # Tailwind base styles
```

## Customization

- Styling: Tailwind CSS configuration is in `tailwind.config.js` (if needed)
- Colors: Skill icon colors are defined in `src/data/portfolio.ts`
- Layout: Modify components in `src/components/` to change section layouts

## Credits

Built with [Next.js](https://nextjs.org), [React](https://reactjs.org), [Tailwind CSS](https://tailwindcss.com), [Framer Motion](https://www.framer.com/motion/), and [React Icons](https://react-icons.github.io/react-icons/).

---

*Portfolio website for Moh Fiqhi - Fullstack Developer specializing in AR/VR & Interactive Tech.*