# Shubham Jha — AI & Automation Engineer Portfolio

Live at **[https://shubhamjha.dev](https://shubhamjha.dev)**

Personal portfolio showcasing enterprise automation systems, AI agents, pricing platforms, healthcare RPA, and SRE toil-reduction work across LinkedIn, Kenvue, R1 RCM, and Infosys.

## Features

- **Flagship & Case Study Grid**: Highlights key work (including LinkedIn's Unified Pricing Platform and Dynamics 365 Revenue Leakage Guardrail) alongside side projects like the [Personal Finance Cashflow Tracker](https://shubham-finance.onrender.com/).
- **Interactive System Architecture Flow**: Case study modals auto-step through each pipeline stage (`Ingest → Execute → Guardrail → Outcome`) with manual node inspection and `Previous` / `Next` (`←` / `→`) navigation.
- **`ask s.` (`⌘K` / `Ctrl+K`) Assistant**: Built-in local Q&A palette covering career highlights, metrics, and tech stack.
- **Shipping Activity Pulse Grid**: Deterministic 30-week activity matrix with hover tooltips and interactive pixel pings.
- **Direct Inquiry Form**: Spam-protected contact modal powered by Web3Forms, delivering inquiries straight to `work@shubhamjha.dev`.
- **Tactile UI**: Light/dark theme persistence, cursor-following card spotlights, click-splash ripples, and subtle Web Audio feedback.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons
- **Forms & Email**: Web3Forms + Cloudflare Email Routing (`work@shubhamjha.dev`)
- **Hosting & DNS**: Render Static Site (`render.yaml`) + Cloudflare Registrar/DNS

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── index.html                   # SEO, Open Graph & Twitter card metadata
├── render.yaml                  # Render Static Site Blueprint config
├── public/
│   ├── avatar.jpg               # Cropped profile portrait
│   ├── og-image.png             # 1200x630 social share card
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── App.tsx                  # Root state, keyboard shortcuts & modal orchestration
    ├── index.css                # Editorial ambient styles, animations & splash effects
    ├── data/portfolio.ts        # Typed projects, career timeline, stack & Q&A data
    ├── utils/tactile.ts         # Web Audio tap synthesizer & click splash helper
    └── components/
        ├── Header.tsx
        ├── WorkView.tsx
        ├── AboutView.tsx
        ├── CaseStudyModal.tsx
        ├── AskModal.tsx
        ├── ContactModal.tsx
        └── Footer.tsx
```

## Deployment

Deployed automatically from `main` as a **Render Static Site** via [render.yaml](render.yaml):

- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
