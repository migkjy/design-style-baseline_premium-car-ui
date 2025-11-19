# Template Usage Guide

## What is This Template?

This is a **GitHub Template Repository** for creating luxury car marketplace UI applications. It provides:

- Complete design system implementation
- Pre-built React components
- Tailwind CSS v3 configuration
- Comprehensive design documentation
- Production-ready project structure

## How to Use This Template

### Method 1: GitHub Template (Recommended)

1. Click the **"Use this template"** button on GitHub
2. Choose **"Create a new repository"**
3. Name your new repository
4. Clone your new repository
5. Start developing!

### Method 2: Manual Clone

```bash
# Clone the template
git clone https://github.com/migkjy/design-style-baseline_premium-car-ui.git your-project-name
cd your-project-name

# Remove git history
rm -rf .git

# Initialize new repository
git init
git add .
git commit -m "Initial commit from template"

# Add your remote
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

## After Cloning

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start development server:**
   ```bash
   pnpm dev
   ```

3. **Customize for your project:**
   - Update `package.json` with your project name
   - Modify `design/design-system.json` if needed
   - Update README.md with your project details
   - Add your own components following the design system

## Making This Repository a Template

To make this repository a GitHub template:

1. Go to your repository on GitHub
2. Click **Settings**
3. Scroll to **Template repository** section
4. Check **"Template repository"**
5. Save changes

Now others can use the "Use this template" button!

## Template Structure

```
.
├── design/
│   └── design-system.json    # Complete design system guide
├── src/
│   ├── components/           # Pre-built components
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies
```

## Design System Reference

Always refer to `design/design-system.json` when:
- Creating new components
- Styling new pages
- Choosing colors or typography
- Implementing layouts
- Following design principles

This file contains everything needed to maintain design consistency.

