# Sanjit Majumdar — Software Engineering Portfolio

Personal engineering portfolio for **Sanjit Majumdar**, Senior Software Engineer specializing in enterprise **.NET**, **Angular**, **TypeScript**, and **SQL Server** systems. Built with **Next.js 15 (Static Export)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, ready for automated deployment to **GitHub Pages**.

---

## Highlights

- **CV-Synced Career Profile** — Showcases 7+ years of production experience at Brain Station 23 PLC, enterprise Angular & Syncfusion applications for Norwegian clients (10,000+ active users), 5+ e-commerce/ERP integrations, 10+ custom nopCommerce plugins, Shopify plugin work, and leadership of a 7-member cross-functional squad.
- **Direct PDF CV Download & Executive Resume Modal** — Visitors can preview a print-ready resume summary or download the official CV PDF directly (`/public/assets/aistudio/Sanjit_Majumdar_SSE_II_3d7ca5ca.pdf`).
- **Selected Work & Live GitHub Sync** — Filterable showcase combining enterprise architecture case studies with live public repository metadata from [`github.com/Sanjit12`](https://github.com/sanjit12) (with built-in fallback when offline or rate-limited).
- **Static-First Architecture** — Configured with `output: "export"` and `public/.nojekyll` so the entire site builds into a clean static `out/` bundle with zero server runtime requirements.
- **Accessible Light & Dark Themes** — Dual-theme design system with persisted preference, keyboard-accessible modals (`Esc` to close), tabular metrics, and responsive mobile navigation.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + `@tailwindcss/postcss`
- **Icons & Motion:** `lucide-react`, `motion/react`
- **Testing:** Node.js built-in test runner (`node:test`) via `tsx`
- **Deployment:** GitHub Actions → GitHub Pages (`./out`)

---

## Project Structure

```text
.
├── app/
│   ├── globals.css           # Tailwind v4 imports, dark variant, print & motion rules
│   ├── layout.tsx            # Root metadata, SEO tags, and font loading
│   └── page.tsx              # Home page entry
├── components/
│   ├── Header.tsx            # 3-zone sticky navigation bar & mobile drawer
│   ├── HeroSection.tsx       # Split hero, direct CV download, theme switch, impact strip
│   ├── ArchitectureSection.tsx # 4-domain tech matrix & interactive engineering approach
│   ├── ExperienceSection.tsx # Career ledger, key achievements, education, certifications
│   ├── ProjectsSection.tsx   # Filterable project showcase with live GitHub metadata
│   ├── ProjectModal.tsx      # Architecture & repository detail dialog
│   ├── ResumeModal.tsx       # Print-ready resume preview & PDF download dialog
│   ├── ContactSection.tsx    # Direct contact details, profiles, and static-ready inquiry form
│   ├── Footer.tsx            # Quiet footer with theme switch & top anchor
│   └── PortfolioShell.tsx    # Client layout state coordinator
├── lib/
│   ├── portfolio-data.ts     # Single source of truth for CV content & projects
│   ├── portfolio-utils.ts    # Pure filtering, GitHub merge, validation & mailto helpers
│   ├── portfolio-utils.test.ts # Unit tests for pure logic
│   └── utils.ts              # Class-name helper
├── public/
│   ├── .nojekyll             # Ensures GitHub Pages serves _next/ static assets
│   ├── assets/aistudio/      # Official downloadable CV PDF
│   └── images/               # Editorial visuals & organization logos
├── .github/workflows/
│   ├── deploy.yml            # Automated build & deployment to GitHub Pages
│   └── prettier.yml          # Pull-request type check, unit tests & build verification
├── next.config.mjs           # Static export (`output: "export"`) & optional basePath config
└── .env.example              # Optional deployment environment variables
```

---

## Local Development

Requires **Node.js 20+** (Node 22 recommended) and **npm**.

```bash
# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev

# Run TypeScript type check
npm run lint

# Run unit tests
npm test

# Build static export into ./out
npm run build
```

---

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`, which automatically runs type-checking, unit tests, builds the Next.js static export (`./out`), and publishes to GitHub Pages on every push to `main` or `master` (or via manual **Run workflow** dispatch).

### 1. Enable GitHub Pages via GitHub Actions

1. Open your repository on GitHub (`sanjit12.github.io` or your portfolio repository).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` or `master` (or manually trigger **Actions → Deploy to GitHub Pages → Run workflow**).

### 2. Optional Repository Variables

Under **Settings → Secrets and variables → Actions → Variables**, you can optionally set:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Set to `/<repo-name>` **only** if deploying as a GitHub Pages project site (e.g. `username.github.io/portfolio`). Leave empty for `sanjit12.github.io` or a custom domain. | *(empty)* |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional static form endpoint (such as a Formspree URL `https://formspree.io/f/...`). When omitted, the form validates input and generates a pre-filled email draft and one-click copyable message. | *(empty)* |

### 3. Custom Domain (Optional)

If hosting on a custom domain such as `sanjit-majumdar.xyz`, configure your domain in **Settings → Pages → Custom domain** (or commit a `public/CNAME` file containing your domain name) and leave `NEXT_PUBLIC_BASE_PATH` empty.

---

## Updating Portfolio Content

- **Profile, Experience, Skills, Achievements & Projects:** Edit [`lib/portfolio-data.ts`](lib/portfolio-data.ts).
- **CV PDF File:** Replace the PDF in `public/assets/aistudio/` and update `PROFILE.resumePdfUrl` in `lib/portfolio-data.ts`.
- **Verification:** Run `npm run lint && npm test && npm run build` before pushing to verify clean static generation in `./out`.