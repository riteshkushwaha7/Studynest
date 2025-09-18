# StudyNest

A study time management application built with Next.js, Supabase, and MongoDB.

## Features

- User authentication with email/password
- Create and manage study time blocks
- Email notifications for upcoming sessions
- Prevent overlapping study sessions
- Responsive design

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Supabase
- MongoDB

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
MONGODB_URI=your_mongodb_uri
MONGODB_DB_NAME=studynest
```

3. Run the development server:
```bash
npm run dev
```

