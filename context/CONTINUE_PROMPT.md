# ExTra: continue where we left off

Paste everything below the line into a new chat inside the ExTra project. Attach the images from `context/images/` if the new chat can't read them from the repo.

---

I'm continuing work on **ExTra**, my personal finance and expense tracking dashboard. Please pick up exactly where the last chat left off.

## Project

- **Local path:** `C:\Users\ACER\Desktop\WebProjects\ExTra` (folders: `frontend/`, `backend/`, `context/`)
- **Frontend:** React 19, TypeScript, Vite, CSS Modules, Framer Motion, Axios
- **Backend:** Express, MongoDB/Mongoose, JWT auth
- **Local dev:** Docker Compose. Production target: Vercel (frontend), Render (backend), MongoDB Atlas
- **Docs to read first:** `README.md` and the docs it links (`AI_CONTEXT`, `PROJECT_STATUS`, the UI docs, `CHART_RULES`, `DATA_RULES`, `DEPLOYMENT_CONTEXT`, `GIT_CONVENTIONS`)

## Design rules

- Matte black leather and gold, business style, compact and dense.
- Gold gradient serif headings (Cormorant Garamond via `--font-display`), Inter for body text.
- Green for income and primary buttons (`--accent-money-green`, `btnGreenSolid`), red for expenses, `btnMatteDark` for secondary buttons.
- Cards use `--panel-texture`. Background is the `AppBackground` black matte texture with a light sweep.
- UI edit safety rule: change padding, gap, height and font-size. Leave `display`, `position`, grid/flex and `z-index` alone unless a layout change is needed. One component group at a time.
- Backend does all filtering and totals. The frontend only displays, sorts, takes top 5, formats.

## What was done last session

1. **Landing page mockup** was built as a design called **"ExTra landing page"**, based on the style reference `01-landing-style-reference.png`. Sections, top to bottom:
   - **Navbar:** reuses the dashboard header design (gold "ExTra" title left, coin logo pill centered, same 3-column grid). Dashboard buttons (Add Entry, Settings, panel menu) removed. Right side has Features, Preview, How It Works, a quiet **Log in**, and a green **Get Started**.
   - **Hero:** headline over the coin, leather book and phone image (`bg-intro.webp`, see `02-hero-intro-coin-book-phone.png`). Green primary button plus a gold-outlined secondary button.
   - **Features:** three dark cards with gold line icons (Track Entries, See Insights, Reach Your Goals).
   - **Dashboard preview:** a simplified drawing of the three panels (totals, entry list, heatmap, bar strip, green savings card).
   - **Cream "steps" section:** three numbered green steps, with the turtleneck photo (`03-landing-steps-turtleneck.png`).
   - **Green CTA band:** with the suit photo (`04-landing-cta-suit.png`) and a gold button.
   - **Footer:** coin logo, short tagline, Product / Account / Connect columns, GitHub, Email, ©2026.
   - No testimonials, user counts or pricing (no real ones yet).
2. **Copy was simplified** to be broad (no "Peso" in text):
   - Hero: "Know Where Your Money Goes." / "Track your income, expenses, bills and savings in one simple dashboard." / button "Get Started Free"
   - Features heading: "Everything in One Place." (one plain sentence per card, e.g. "Set a savings goal, follow your progress and never miss a bill.")
   - Preview: "See It All at a Glance."
   - Steps: "Getting Started Is Easy." → "Create an account", "Add your entries", "See your progress"
   - CTA band: "Ready to Take Control of Your Money?"
   - Footer tagline: "A simple way to track your income, expenses and savings."
   - The ₱ amounts inside the dashboard preview were kept (open question: switch to neutral numbers or $).
3. **Removed the obsolete `version: "3.9"` line** from `docker-compose.yml`.
4. **Wired the real landing page into the app:**
   - New: `pages/LandingPage/LandingPage.tsx`, `LandingPage.module.css`, and `assets/landing-steps.webp` (turtleneck) and `assets/landing-cta.webp` (suit).
   - Changed: `App.tsx` now has a `"landing"` view that signed-out visitors see first. Log in → Login page, Get Started / Get Started Free → Register. Sign in and log out still go to Login.
   - Features, Preview and How It Works scroll smoothly. The page scrolls in its own container because `body` has `overflow: hidden`.
   - Type check passed. The dev server wasn't run, so the look is not yet checked in a browser.

## Open items / next steps

- Run `npm run dev` and check the landing page visually against the mockup.
- Add a "← Back to home" link on Login and Register (currently no way back to the landing page).
- Decide whether the preview should use ₱ amounts or neutral numbers.
- Pre-existing lint error in `App.tsx`: `setAuthView` called inside a `useEffect` (not caused by the landing page).
- **Git:** nothing is committed. I'm on `hotfix/UI-fixes`, which also has uncommitted reminder changes (reminder modals, reminder/notification API files, `reminderEngine.js`, README). Move the landing page work to a `feature/landing-page` branch and commit the docker-compose cleanup as a separate `chore/` commit.
- Later: a phone-width version of the landing page; continue the 7-phase right panel redo.

## Image references (in `context/images/`)

| File | What it is |
|---|---|
| `01-landing-style-reference.png` | Main landing page style reference (dark leather, gold serif, green buttons, cream section) |
| `02-hero-intro-coin-book-phone.png` | Current intro screen; its background is `bg-intro.webp`, used for the hero |
| `03-landing-steps-turtleneck.png` | Photo for the steps section (`landing-steps.webp`) |
| `04-landing-cta-suit.png` | Photo for the green CTA band (`landing-cta.webp`) |
| `05-dashboard-mockup-v2.png` | Dashboard design reference, newer |
| `06-dashboard-mockup-v1.png` | Dashboard design reference, older |
| `07-register-screen.png` | Current Register screen |
| `08-summary-cards.png` | Current summary cards (income, expenses, net balance) |
| `09-reminders-panel.png` | Current Reminders panel |
| `10-daily-insight-popup.png` | Heatmap daily insight popup |
| `11-mobile-insights-panel.png` | Mobile insights panel |

Start by reading the README and this file, confirm the current git state, then tell me you're ready.
