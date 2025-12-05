# YOUWARE.md

This file provides guidance to YOUWARE Agent (youware.com) when working with code in this repository.

## Project Overview

**EcoQuest** is a gamified environmental action platform inspired by Duolingo. It encourages users to take daily eco-friendly actions, earn points, maintain streaks, and collect badges.

## Project Status

- **Project Type**: React + TypeScript Modern Web Application
- **Entry Point**: `src/main.tsx`
- **Build System**: Vite 7.0.0
- **Styling System**: Tailwind CSS 3.4.17 (Dark Mode enabled by default)
- **State Management**: Zustand (persisted to localStorage for theme, API for data)
- **Backend**: Cloudflare Workers + D1 Database (deployed at `https://backend.youware.com`)

## Architecture

### Directory Structure

```
src/
├── api/               # API client (client.ts) - Configured to talk to https://backend.youware.com/api
├── assets/            # Static assets
├── components/        # Reusable UI components
│   ├── home/          # Home-specific components
│   ├── layout/        # Layout components
│   ├── leaderboard/   # Leaderboard-specific components (Podium.tsx)
│   └── profile/       # Profile-specific components
├── data/              # Mock data (actions, badges, events, facts, leaderboard)
├── pages/             # Page components (Home, Leaderboard, Profile, Settings)
├── store/             # Zustand store (useStore.ts)
├── styles/            # Global styles
├── types/             # TypeScript interfaces
├── App.tsx            # Main Router configuration
└── main.tsx           # Entry point

backend/               # Backend Worker Project
├── src/               # Worker source code (index.ts)
├── schema.sql         # Database schema (Source of truth)
└── wrangler.toml      # Worker configuration
```

### Key Concepts

- **Store (`src/store/useStore.ts`)**: Centralized state. Fetches data from `src/api/client.ts`.
- **API (`src/api/client.ts`)**: Handles communication with backend.
- **Backend (`backend/src/index.ts`)**: Handles API requests, authentication, and database operations.
- **Database (D1)**: Stores Users, Events, UserEvents, and UserBadges.
  - `users`: User profiles and stats (points, streak).
  - `events`: Eco-events with rewards.
  - `user_events`: Event participation tracking.
  - `user_badges`: Earned badges.
- **Leaderboard Logic**: The frontend (`src/pages/Leaderboard.tsx`) merges real user data from the API with mock data (`src/data/leaderboard.ts`) to ensure the leaderboard always looks populated.

## Development Commands

- **Install dependencies**: `npm install` (Run if node_modules is missing)
- **Build project**: `npm run build` (Required after any frontend code change)
- **Deploy Backend**: `deploy_worker` tool (target `backend/`) - Required after backend code changes.
- **Database Schema**: `backend/schema.sql`. Use `yw_backend__execute_sql` to apply changes if needed.

## Design System

- **Colors**: Darker, richer gradients for better contrast in Dark Mode.
- **Logo**: "Earth smiling held by humans" illustration.
- **Dark Mode**: Default enabled.
- **Interactivity**: Framer Motion used for button presses and hover effects.
- **Icons**: Lucide React icons.

## Features

- **Gamification**: Points, Streaks, Badges.
- **Social**: Leaderboard with Global/Friends tabs and Podium for top 3.
- **Education**: Random Eco Facts.
- **Events**: "Mini Picks" section with clickable details.
- **Backend Integration**: Real-time data persistence.

## Troubleshooting

- **"Failed to fetch leaderboard"**: Ensure the backend is deployed (`deploy_worker`) and the `users` table exists. Check `src/api/client.ts` for error details.
- **Leaderboard Empty**: The leaderboard component merges API data with mock data. If it's empty, check if `fetchLeaderboard` is being called and if `mockLeaderboard` is correctly imported.
