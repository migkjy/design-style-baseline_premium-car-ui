# Luxury Car UI Design System

A comprehensive design system showcase built with Vite, React, and Tailwind CSS v3, following the luxury car marketplace design specifications.

## Features

- **Complete Design System**: All components from the design.json specification
- **Tailwind CSS v3**: Fully translated design tokens to Tailwind utilities
- **Modern Stack**: Vite + React for fast development
- **Responsive Design**: Mobile-first approach with breakpoints

## Components

- **Navbar**: Fixed navigation with scroll behavior
- **Hero**: Large hero section with gradient background
- **Button**: Primary, Secondary, and Tertiary variants
- **CarCard**: Vehicle display cards with tags and actions
- **BrandGrid**: Brand showcase grid
- **StatsRow**: Statistics display with blue backgrounds
- **TestimonialCard**: Customer review cards with ratings

## Getting Started

### Install Dependencies

```bash
pnpm install
```

### Run Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Design System

All design tokens are configured in `tailwind.config.js`:
- Colors (brand, accents, surface, text)
- Typography scale (h1-h4, body, small, tag)
- Border radius (soft, card, large, pill)
- Shadows (soft-card, strong-card, floating-button)
- Spacing scale

## Project Structure

```
src/
  components/
    Button.jsx
    CarCard.jsx
    BrandGrid.jsx
    StatsRow.jsx
    TestimonialCard.jsx
    Navbar.jsx
    Hero.jsx
  App.jsx
  main.jsx
  index.css
```

## Tech Stack

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS v3**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **ESLint**: Code linting
- **Prettier**: Code formatting

