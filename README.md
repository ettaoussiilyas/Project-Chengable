# CVBuilder.ai — AI-Powered CV & Portfolio Builder

A SaaS platform for generating professional CVs and portfolios in seconds using AI. **No sign-up required.**

## Features

- **No-Auth Flow** — Zero friction, no account needed. Session persistence via localStorage.
- **AI CV Parsing** — Upload a PDF/DOCX/TXT CV and the AI extracts structured data automatically.
- **AI Content Optimizer** — Enhance descriptions, fix grammar, optimize keywords with one click.
- **5 Modern Templates** — Professional, creative, technical, and minimal designs with live preview.
- **Real-Time Editor** — Side-by-side editing with instant preview. Switch templates without losing data.
- **PDF Export** — Download high-quality PDF using @react-pdf/renderer.
- **Web Portfolio** — Publish your portfolio at a unique URL with one click.
- **Ad Integration Ready** — Strategic ad placements (Carbon Ads, EthicalAds, AdSense, Ezoic).
- **Rate Limiting** — Built-in API rate limiting for security.

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | Next.js 15 (App Router), TypeScript |
| Styling | Tailwind CSS v4 + Shadcn/UI |
| Backend | Next.js API Routes + Server Actions |
| AI/LLM | OpenAI GPT-4o-mini (with simulation fallback) |
| PDF Engine | @react-pdf/renderer |
| Session | localStorage (No-Auth) |

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/ettaoussiilyas/Project-Chengable.git
cd Project-Chengable
npm install
```

### Configuration

Copy the environment file and add your API keys:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Optional — app works in simulation mode without this
OPENAI_API_KEY=your_openai_api_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── create/            # Data collection (upload + form)
│   ├── templates/         # Template gallery
│   ├── editor/            # CV editor with live preview
│   ├── result/            # Export & publish page
│   ├── portfolio/[id]/    # Published portfolio page
│   └── api/               # API routes
│       ├── parse/         # CV parsing endpoint
│       ├── optimize/      # Content optimization endpoint
│       └── publish/       # Portfolio publishing endpoint
├── components/
│   ├── ui/                # Shadcn/UI components
│   ├── layout/            # Header, Footer
│   ├── landing/           # Hero, Features, HowItWorks
│   ├── create/            # CVUpload, CVForm
│   ├── templates/         # TemplateCard, TemplateGallery
│   ├── editor/            # CVPreview
│   ├── portfolio/         # PortfolioView
│   ├── ads/               # AdBanner
│   └── pdf/               # PDF document renderer
├── lib/                   # Utilities
│   ├── ai.ts             # AI parsing & optimization
│   ├── pdf.ts            # PDF generation
│   ├── session.ts        # No-Auth session management
│   ├── templates.ts      # Template definitions
│   └── utils.ts          # General utilities
└── types/
    └── cv.ts             # TypeScript types
```

## User Flow

1. **Landing Page** — Engaging hero with "Start Now" CTA
2. **Data Collection** — Upload existing CV (AI parsing) or fill manual form
3. **Template Selection** — Browse 5 modern templates with category filtering
4. **Editor** — Edit content with real-time preview, AI content optimization
5. **Export** — Download PDF or publish as web portfolio with unique URL

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/parse` | POST | Parse uploaded CV file (PDF/DOCX/TXT) |
| `/api/optimize` | POST | AI-optimize text content |
| `/api/publish` | POST | Publish portfolio, returns unique ID |
| `/api/publish?id=xxx` | GET | Retrieve published portfolio data |

## Ad Integration

Ad placements are ready for production integration:

- **Sidebar** — Carbon Ads / EthicalAds (developer audience)
- **Footer** — Google AdSense (mass volume)
- **Generation Buffer** — Video/Display ad during PDF generation
- **Success Page** — Partner offers after download

## Deployment

### Vercel (Recommended)

```bash
npm run build
# Deploy via Vercel CLI or GitHub integration
```

Set environment variables in Vercel dashboard:
- `OPENAI_API_KEY` (optional)

### Production Enhancements

For production, consider adding:
- **Redis (Upstash)** for server-side session storage with TTL
- **PostgreSQL (Neon)** for permanent portfolio storage
- **Upstash Rate Limit** for production-grade rate limiting

## Architecture Decisions

- **No-Auth**: localStorage-based session persistence maximizes conversion by eliminating sign-up friction.
- **AI Fallback**: App works fully without OpenAI key using simulation mode — great for development and demos.
- **Client-side PDF**: Uses @react-pdf/renderer for serverless-compatible PDF generation.
- **Stateless API**: All API routes are stateless with in-memory rate limiting (swap for Upstash in production).
- **Template System**: Templates are React components with configurable color schemes — easy to extend.

## License

MIT
