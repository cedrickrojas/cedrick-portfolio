# Cedrick - Graphic Designer Portfolio

A modern, professional portfolio website for a graphic designer built with Next.js 14 and Tailwind CSS.

## Features

- **Hero Section**: Eye-catching introduction with bold headline and call-to-action buttons
- **About Me**: Personal introduction, design philosophy, and tools expertise
- **Projects Gallery**: Interactive grid showcasing creative work with detailed case studies
- **Skills & Process**: Comprehensive display of design capabilities and workflow
- **Contact Form**: Clean contact section with social media links
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Smooth Animations**: Subtle micro-interactions and scroll effects
- **SEO Optimized**: Built with SEO best practices for better discoverability

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
cedrick-ui/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   └── components/
│       ├── Navbar.tsx       # Navigation component
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section
│       ├── Projects.tsx     # Projects gallery
│       ├── Skills.tsx       # Skills & process
│       ├── Contact.tsx      # Contact form
│       └── Footer.tsx       # Footer component
├── public/                  # Static assets
└── tailwind.config.ts       # Tailwind configuration
```

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.tsx`): Update name, headline, and description
2. **About Section** (`src/components/About.tsx`): Modify bio and tools list
3. **Projects** (`src/components/Projects.tsx`): Add your own projects with images and case studies
4. **Contact** (`src/components/Contact.tsx`): Update email and social media links
5. **Metadata** (`src/app/layout.tsx`): Update SEO information

### Color Scheme

The accent color can be changed in `tailwind.config.ts`:

```typescript
colors: {
  accent: "#6366f1", // Change this to your preferred color
}
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with zero configuration

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## License

This project is open source and available under the MIT License.

## Contact

For questions or collaboration opportunities, reach out through the contact form on the website.
