# Trade Hub Investments - Next.js Website

A premium cryptocurrency investment platform built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **15+ Pages**: Home, About, Services, Markets (live crypto data), Results, FAQ, Blog, Contact, Login, Register, Dashboard, Deposit, Withdraw, Settings, Onboarding
- **Live Crypto Data**: Real-time prices from CoinGecko API with 30-second auto-refresh
- **User Portal**: Registration, login, deposit, withdrawal, account settings
- **Premium Design**: Dark theme, gradient accents, smooth animations, responsive layout
- **WhatsApp Integration**: Quick contact button (+44 7768 172246)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Database**: Supabase (optional)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables

Create a `.env.local` file with your credentials:

```env
# Supabase (optional - for real database)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# EmailJS (optional - for email notifications)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Admin
ADMIN_EMAIL=tradehubltd@proton.me
```

## Database Setup (Supabase)

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `supabase-schema.sql` in the SQL Editor
3. Get your Project URL and anon key from Settings > API
4. Add them to your `.env.local`

## Deployment to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/crpt-next)

### Option 2: Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Set environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy to production
vercel --prod
```

### Environment Variables on Vercel

Add these in your Vercel project settings:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## Project Structure

```
crpt-next/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home
│   │   ├── about/page.tsx        # About
│   │   ├── markets/page.tsx      # Live crypto prices
│   │   ├── dashboard/page.tsx    # User dashboard
│   │   ├── deposit/page.tsx      # Deposit funds
│   │   ├── withdraw/page.tsx     # Withdraw funds
│   │   ├── settings/page.tsx     # Account settings
│   │   ├── register/page.tsx     # User registration
│   │   ├── login/page.tsx        # User login
│   │   ├── api/
│   │   │   └── register/route.ts # Registration API
│   │   └── ...
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   └── lib/
│       └── supabase.ts           # Supabase client
├── public/
├── supabase-schema.sql           # Database schema
├── vercel.json                   # Vercel config
└── README.md
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, features, stats |
| About | `/about` | Company information |
| Services | `/services` | Investment plans and options |
| Markets | `/markets` | Live cryptocurrency prices |
| Results | `/results` | Investment results showcase |
| FAQ | `/faq` | Frequently asked questions |
| Blog | `/blog` | News and articles |
| Contact | `/contact` | Contact form |
| Login | `/login` | User login |
| Register | `/register` | User registration |
| Dashboard | `/dashboard` | User portfolio dashboard |
| Deposit | `/deposit` | Fund deposit page |
| Withdraw | `/withdraw` | Fund withdrawal page |
| Settings | `/settings` | Account settings |
| Onboarding | `/onboarding` | New user onboarding |
| Admin | `/admin/notifications` | Admin notification panel |

## Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: '#3b82f6',    // Blue
  secondary: '#06b6d4',   // Cyan
  accent: '#10b981',     // Green
  dark: '#0a0a0f',
}
```

### WhatsApp Number

Update the WhatsApp button in `src/app/layout.tsx`:

```typescript
const WhatsAppNumber = "447768172246"; // Replace with your number
```

### Contact Email

Update the admin email in `.env.local`:

```env
ADMIN_EMAIL=tradehubltd@proton.me
```

## License

Private - All rights reserved
