# Portfolio context

The repository root contains the Next.js portfolio deployed on Vercel. The FastAPI chat backend lives in `backend/` and deploys separately. See the [frontend README](README.md) and [backend README](backend/README.md) for setup.

## Visitor flows

- The contact form posts to `/api/contact`. A successful Resend submission clears the form. A provider rejection returns HTTP 502 and leaves the visitor’s draft available to retry.
- The chat widget keeps the full conversation on screen and sends the latest 20 history entries to `/api/chat`. The Vercel frontend proxies those requests to `PORTFOLIO_CHAT_API_URL`.
- The featured lineup in `src/components/projects.tsx` is OpenScout Intelligence, Markwise OMR, TaskFlow AI, Humanoid & Robotics Book, Smart Seat Selector, and Timeless Collections. The cards load immediately. OpenScout uses a dashboard image from its GitHub repository. Markwise and TaskFlow use the provided dashboard and landing-page screenshots. Smart Seat Selector and Timeless Collections use screenshots from their public demos. Sanity supplies images for cards without bundled previews when their GitHub URLs match. Showcase List supports hover, tap, Enter, and Space.
- Google Analytics initializes once from the root layout when `NEXT_PUBLIC_GA_ID` contains a GA4 measurement ID. Set the variable in the intended Vercel environment before building.

## Build scope

Run `npm run lint` and `npm run build` from the repository root. The portfolio’s TypeScript configuration includes root configuration files, `src/`, and generated Next.js types. The separate local `my-knowledge-sor/` project has its own configuration.

## Latest verification

On 2026-12-04 the local production build, ESLint, and all nine Python 3.12 backend tests passed.

- Chromium loaded the production homepage with an empty CMS response, displayed all six fallback cards, and selected projects with Enter and Space. With mocked contact responses, a failed send retained the draft and a successful send cleared it.
- Mocked API checks covered Resend acceptance and rejection, 15 consecutive chat questions, and GA4 initialization with and without a measurement ID.
- All six fallback demos returned HTTP 200, and their source repositories appeared in the owner’s public GitHub repository list.

## Production deployment

The production portfolio is [my-portfolio-nine-chi-62.vercel.app](https://my-portfolio-nine-chi-62.vercel.app/). Vercel builds from the connected GitHub repository’s `master` branch. Check the deployment status for the release commit and smoke-test the public hostname after each release.

On 2026-12-04 Vercel deployed application commit `6308452` to production. The public homepage returned HTTP 200 and served the updated project controls. Chromium selected Resume Builder with Enter. Both the contact and chat endpoints returned HTTP 400 for empty submissions. [Vercel release](https://vercel.com/abdullahs-projects-29d79fb9/my-portfolio/BwZhRLihzy2tHyLmAGwPM9PoqaN4)
