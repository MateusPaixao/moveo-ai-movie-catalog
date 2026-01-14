# Movie Catalog

A modern, client-side movie discovery application built with React and Tailwind CSS.

## Features

- **Browse Movies** – Explore a comprehensive catalog of movies with poster images, titles, release years, and ratings
- **Search** – Filter movies by title with instant client-side search across the entire dataset
- **Movie Details** – Click any movie to expand and view additional information including cast lists
- **Responsive Design** – Optimized for all screen sizes with smooth animations

## Tech Stack

- React 19
- TypeScript
- Tailwind CSS
- Vite
- Jest & React Testing Library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Testing

```bash
npm test                # Run tests once
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## Project Structure

```
src/
├── components/        # Reusable UI components
├── hooks/            # Custom React hooks
├── services/         # API and data services
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## How It Works

1. **Data Loading** – Fetches paginated movie data from the static JSON endpoint
2. **Client-Side Search** – Loads all data upfront and filters locally for instant results
3. **Expandable Details** – Click any movie to reveal cast information with smooth animations

## License

MIT
