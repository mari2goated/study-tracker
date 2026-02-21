# StudyTracker

Personal productivity app for tracking study sessions and courses.

## Folder Structure

```
study-tracker/
├── app/
│   ├── layout.js          # Root layout (dark mode default)
│   ├── page.js            # Home page
│   ├── globals.css        # Tailwind + global styles
│   ├── (auth)/            # Auth route group (login, signup)
│   │   ├── login/page.js
│   │   └── signup/page.js
│   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── layout.js
│   │   ├── dashboard/page.js
│   │   ├── sessions/page.js
│   │   ├── calendar/page.js
│   │   └── achievements/page.js
│   └── api/
│       ├── auth/[...nextauth]/route.js
│       ├── courses/route.js
│       └── sessions/route.js
├── components/
│   ├── ui/                # Reusable UI components
│   ├── layout/            # Layout components (nav, header)
│   └── forms/             # Form components
├── lib/
│   ├── db.js              # MongoDB connection
│   ├── auth.js            # NextAuth config
│   └── scheduling.js      # Study distribution logic
├── models/
│   ├── User.js
│   ├── Course.js
│   ├── StudySession.js
│   └── Achievement.js
└── public/
```

## Setup

1. Copy `.env.example` to `.env` and add your values
2. Run `npm install`
3. Run `npm run dev`

## Development Order

1. ~~Folder structure~~
2. ~~MongoDB connection~~
3. Authentication
4. Course CRUD
5. Study Session CRUD
6. Scheduling logic
7. Frontend pages
8. Calendar
9. Achievements
10. UI polish
