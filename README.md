# Shohag Faraji - Data Engineering Portfolio

Single-page portfolio built with Next.js, TypeScript, Tailwind CSS, and React Icons.

## Project structure

- `app/`: Next.js entry points and global stylesheet imports
- `components/layout/`: shared page layout components
- `components/sections/`: one component per portfolio section
- `components/ui/`: reusable interface primitives
- `config/`: navigation and section configuration
- `data/`: portfolio content and technology metadata
- `styles/`: theme, base, navigation, section, and responsive styles
- `public/images/`: optimized portfolio assets

Content updates should normally be made in `data/portfolio.ts`. New section layouts belong in `components/sections/`.

## Development

```bash
npm install
npm run dev
```

Production output is statically exported to `out/` with `npm run build`.
