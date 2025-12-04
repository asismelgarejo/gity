# GOTY Tracker - Frontend

A simple Nuxt 3 application to track Game of the Year winners across different award shows.

## Project Overview

This is a non-production showcase project that displays GOTY (Game of the Year) winners from various gaming award ceremonies including:
- The Game Awards
- Golden Joystick Awards
- GDC Awards
- BAFTA Games

## Features

- 🏆 Display of GOTY winners by year
- 🎮 Game information including developer and awards won
- 🎨 Gaming-themed dark UI with gold accents
- 📱 Responsive design for mobile and desktop

## Project Structure

```
frontend/
├── app.vue                 # Main app wrapper
├── pages/
│   └── index.vue          # Home page with GOTY winners
├── tailwind.config.js     # Tailwind CSS configuration
├── nuxt.config.ts         # Nuxt configuration
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## Tech Stack

- **Nuxt 3** - Vue.js framework
- **Vue 3** - JavaScript framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **@nuxtjs/tailwindcss** - Tailwind module for Nuxt

## Development

### Install Dependencies

From the monorepo root (`pp/goty`):

```bash
pnpm install
```

### Run Development Server

```bash
cd apps/frontend
pnpm dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Known Issues

### Native Binding Error

You may encounter an error with `oxc-parser` native bindings during installation:

```
Cannot find native binding @oxc-parser/binding-linux-x64-gnu
```

**Workarounds**:
1. Install without scripts: `pnpm install --ignore-scripts`
2. The app should still work for development, the prepare script is optional
3. Try running `pnpm install` a second time after the first install completes

## Tailwind Configuration

The app uses custom Tailwind colors defined in `tailwind.config.js`:

```javascript
colors: {
  'goty-gold': '#d4af37',    // Trophy/award color
  'goty-dark': '#0f0f1e',    // Dark background
  'goty-card': '#1a1a2e',    // Card backgrounds
  'goty-accent': '#ff6b6b',  // Award badges
}
```

Use these custom colors with Tailwind utilities:
- `bg-goty-dark` - Dark background
- `text-goty-gold` - Gold text
- `bg-goty-card` - Card background
- `bg-goty-accent` - Accent color

## Future Enhancements

Potential features to add:
- Filter by year or award show
- Search functionality
- Individual game detail pages
- User ratings/comments
- Backend API integration
- Database for dynamic content
- Admin panel for managing games

## Monorepo Integration

This app is part of the `pp/goty` monorepo:

```
pp/goty/
├── apps/
│   ├── frontend/       # This Nuxt app
│   └── cdk/           # Infrastructure (if applicable)
├── package.json
└── pnpm-workspace.yaml
```

The monorepo uses pnpm workspaces for dependency management.

## License

This is a non-production showcase project for learning purposes.