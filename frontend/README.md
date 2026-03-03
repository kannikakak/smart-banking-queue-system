# Smart Banking Queue System - Frontend

## Tech Stack
- Next.js 14.1.0
- React 18
- TypeScript
- Tailwind CSS
- Zustand (State Management)
- Axios

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure
```
src/
├── app/              # Next.js 14 App Router
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page
├── components/       # Reusable components
├── lib/             # Utilities and API client
├── store/           # Zustand state management
└── types/           # TypeScript type definitions
```

## Available Scripts

- `npm run dev` - Run development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features

- Server-side rendering with Next.js 14
- Type-safe development with TypeScript
- Responsive design with Tailwind CSS
- Global state management with Zustand
- API integration with Axios
- JWT authentication ready
