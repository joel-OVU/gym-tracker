# Gym Operating System (GymOS)

A premium, mobile-first training operating system built for single-user execution. It is designed to remove all decision fatigue when you step into the gym.

## Core Features

- **Smart Dashboard**: Auto-detects today's focus based on the current day of the week and your alternating Week A/B rotation.
- **Two-Week Cycle Plan**: Displays your entire training rotation (Week A/B: Mon/Wed/Fri lifts, Tue/Thu walks/cardio).
- **Active Workout Session Tracker**: Allows you to log weights, reps, and RIR with simple tactile counters (steppers). Runs a live elapsed timer.
- **Progressive Overload Targets**: Pulls your exact performance stats from your last completed log of that exercise, formulating target suggestions (e.g. increase reps or weight) to push your limits.
- **29-Exercise Library**: Filterable by muscle group (Chest, Back, Shoulders, Arms, Legs, Core, Neck) with full-text search, setup instructions, and alternative exercises.
- **Training History Journal**: A chronological index of completed training sessions with detailed sets/weight drill-downs and delete capability.

---

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router & client-side hydration wrappers)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Persistence**: Browser `localStorage` (Structured storage layer ready for Supabase upgrade)

---

## Getting Started

### 1. Installation
Clone or navigate to the project directory and install the dependencies:
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser (preferably set your browser inspector to mobile view or load it on a mobile device for the full premium experience).

### 3. Build for Production
To test build compilation and static optimization:
```bash
npm run build
```

---

## Future Proofing: Migrating to Supabase

The application's data persistence is fully decoupled. All actions interact with a unified broker layer defined in [storage.ts](file:///Users/j.ndlovu/Library/Mobile%20Documents/com~apple~CloudDocs/personal_projects/gym-tracking-app/src/services/storage.ts).

To migrate to a PostgreSQL backend using Supabase:
1. Setup a Supabase project and create the corresponding tables: `exercises`, `workout_templates`, `workout_sessions`, and `logged_sets`.
2. Install the Supabase client: `npm install @supabase/supabase-js`.
3. Update [storage.ts](file:///Users/j.ndlovu/Library/Mobile%20Documents/com~apple~CloudDocs/personal_projects/gym-tracking-app/src/services/storage.ts) to query the Supabase client instead of reading/writing to `localStorage` (e.g., swapping `localStorage.getItem` for `supabase.from('table').select()`).
4. Since the pages rely on client-side state hooks loaded from this file, no UI components or page files need refactoring.

---

## Vercel Deployment

Deploy directly to Vercel without configuring any databases or server environment variables:

1. Push your code to GitHub.
2. Import the repository into the [Vercel Dashboard](https://vercel.com).
3. Click **Deploy**.
