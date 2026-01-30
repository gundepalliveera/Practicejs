# JS Interview Prep Platform - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional)
Create `.env.local` in the project root:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_JUDGE0_API_KEY=your_judge0_api_key
VITE_JUDGE0_API_HOST=https://judge0-ce.p.rapidapi.com
```

**Note:** The app works in demo mode without these credentials!

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## Features

- ✅ **Progressive Topic Unlocking** - Complete topics to unlock new ones
- ✅ **Interactive Quizzes** - Test your knowledge with instant feedback
- ✅ **Code Challenges** - Practice with Monaco Editor and test cases
- ✅ **Dark/Light Mode** - Beautiful theme switching
- ✅ **Progress Tracking** - Monitor your learning journey
- ✅ **Interview Q&A** - Common interview questions and answers

---

## Tech Stack

- React 18 + Vite + TypeScript
- Tailwind CSS + shadcn/ui
- Monaco Editor
- Framer Motion
- Zustand + TanStack Query
- Supabase (optional)

---

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Application pages
├── lib/            # Utilities and API clients
├── store/          # State management
├── data/           # Sample topic data
└── types/          # TypeScript definitions
```

---

## Demo Mode

Without Supabase configuration, the app runs in demo mode:
- Use any email/password to "sign in"
- All features work with local state
- Perfect for testing and development

---

## Adding Topics

Edit `src/data/topics.ts` to add more topics with:
- Learn content (definition, syntax, key points)
- Examples (easy, medium, hard)
- Quiz questions
- Code challenges with test cases
- Interview Q&A

---

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

---

## Support

For issues or questions, check the walkthrough.md file for detailed documentation.

Enjoy learning JavaScript! 🚀
