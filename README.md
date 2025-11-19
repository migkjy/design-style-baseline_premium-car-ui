# 🚗 Luxury Car UI Design System Template

> **Template Repository**: Use this template to create a new project with a complete luxury car marketplace design system.

A comprehensive design system showcase built with Vite, React, and Tailwind CSS v3, following the luxury car marketplace design specifications. This template provides a complete foundation for building premium automotive UI applications.

## 🎯 Use This Template

Click the **"Use this template"** button on GitHub to create a new repository from this template, or:

```bash
# Clone the template
git clone https://github.com/migkjy/design-style-baseline_premium-car-ui.git your-project-name
cd your-project-name

# Remove git history and start fresh
rm -rf .git
git init
git add .
git commit -m "Initial commit from template"
```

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

## 📐 Design System

### Design Tokens

All design tokens are configured in `tailwind.config.js`:
- Colors (brand, accents, surface, text)
- Typography scale (h1-h4, body, small, tag)
- Border radius (soft, card, large, pill)
- Shadows (soft-card, strong-card, floating-button)
- Spacing scale

### Comprehensive Design Documentation

For detailed design system specifications, see:
- **`design/design-system.json`** - Complete design system guide for AI agents and developers
- **`design.json`** - Original design specification

The `design/design-system.json` file contains:
- Exact styling for all components
- Design tokens with Tailwind class mappings
- Component specifications and props
- Design principles and usage guidelines
- Layout patterns and responsive breakpoints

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

## 🛠️ Tech Stack

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS v3**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **pnpm**: Package manager (recommended)

## 📚 Template Features

- ✅ Complete component library (7 pre-built components)
- ✅ Comprehensive design system documentation
- ✅ Tailwind CSS v3 fully configured
- ✅ Responsive design patterns
- ✅ Production-ready setup
- ✅ ESLint and Prettier configured
- ✅ TypeScript-ready structure (can be migrated)

## 🎨 Design Principles

This template follows premium luxury design principles:
- Premium gradients and glossy blues
- Elevated cards with soft shadows
- Spacious typography
- High-quality visuals
- Strong whitespace
- Luxurious buttons with gradients
- Gold accents for premium indicators
- Cinematic hero sections

## 📖 Usage Guide

### For Developers

1. Use this template to start a new luxury car marketplace project
2. Follow the design system in `design/design-system.json`
3. Extend components following the established patterns
4. Maintain consistency with the design tokens

### For AI Agents

When building new features:
1. Reference `design/design-system.json` for exact styling specifications
2. Use design tokens (colors, typography, spacing) from the config
3. Follow component patterns and structure
4. Adhere to the design principles outlined in the documentation

## 🤝 Contributing

This is a template repository. To contribute improvements:
1. Fork this repository
2. Make your changes
3. Submit a pull request

## 📄 License

This template is provided as-is for use in your projects.

