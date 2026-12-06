# ROADWISE AI — Pre-Login Landing Page

Intelligent Road Damage Detection, Prioritisation & Repair Verification Platform for road maintenance contractors and infrastructure maintenance companies.

## Stack
- **Frontend**: React 19, TypeScript 5.8, Vite 6.4, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react`
- **Motion**: `lenis@1.1.13` + unified `src/motion/` engine (single `requestAnimationFrame` loop, single `IntersectionObserver`, WAAPI curves, `prefers-reduced-motion` support)

## Quick Start
```bash
npm install
npm run dev      # Start local dev server (http://localhost:5173)
npm run build    # TypeScript check (tsc -b) + production bundle in dist/
npm run preview  # Preview production build
```

## Project Structure
```text
├── docs/
│   ├── ROADWISE_AI_PRD_v2.pdf   # Product requirements, roles, scoring & API specs
│   └── motion-map.md            # Complete animation & reduced-motion inventory
├── public/
│   ├── brand/                   # Logo SVGs & favicon
│   └── images/                  # Local documentary road photography + assets README
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Fixed 3-zone header + mobile menu drawer
│   │   ├── Hero.tsx             # Sky-extended hero + illustrative detection + 4-step strip
│   │   ├── sections/            # Problem, Approach, Capabilities, Verification, Recurrence, Workflow, CTA, Footer
│   │   └── ui/                  # Logo.tsx & Primitives.tsx
│   ├── data/landingContent.ts   # Typed copy & sample data (PRD-compliant)
│   ├── motion/                  # Unified motion tokens, Lenis engine & React hooks
│   └── styles/tokens.css        # Design tokens, fluid type scale & Lenis rules
└── stitch_roadwise_ai_hero_navbar/ # Original Stitch design exports (reference)
```

## Backend Integration Handoff
This repository currently contains the **pre-login landing page**. To connect the post-login application and backend:
1. Review `docs/ROADWISE_AI_PRD_v2.pdf` (Sections 5, 6, 9, 11–16) for the FastAPI + PostgreSQL/Supabase architecture, role permissions, priority score weights, and road responsibility rules.
2. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your FastAPI server URL.
3. Wire `handleAction` in `src/App.tsx` (currently showing a preview notice for `Sign In` and `Get Started`) to your authentication routes/router.
