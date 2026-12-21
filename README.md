# Find My Bus — College Transportation Intelligence Website

A complete, responsive enterprise SaaS marketing website, interactive simulated GPS bus tracking demonstration, secure enquiry backend (FastAPI + Supabase PostgreSQL), and private administrator inquiry dashboard for **Find My Bus**.

> **Tagline:** "College Transportation, Made Clearer for Parents and Smarter for Institutions."

## Project Structure

```text
Find My Bus Website/
├── backend/
│   ├── app/
│   │   ├── config.py         # Environment configuration
│   │   ├── db.py             # Supabase PostgreSQL (prod) + SQLite (local fallback)
│   │   ├── demo_data.py      # Simulated fleet data for interactive map demo
│   │   ├── email_notify.py   # Resend SDK primary + SMTP fallback alert sender
│   │   ├── main.py           # FastAPI routes + SPA static serving
│   │   ├── schemas.py        # Pydantic validation rules
│   │   └── security.py       # PBKDF2 password hashing, signed tokens, rate limiter
│   ├── .env.example          # Environment configuration template
│   └── requirements.txt
├── frontend/
│   ├── css/styles.css        # Precision Transit Editorial design system
│   ├── js/
│   │   ├── app.js            # SPA History router & UI controllers
│   │   ├── data.js           # Grounded content & feature status flags
│   │   ├── icons.js          # Inline SVG icons & preserved Find My Bus logo
│   │   ├── components/       # Hero transit stage, product mockups, SVG charts, Leaflet map
│   │   └── pages/            # Home, About, Features, Parent App, Admin Platform, How It Works, Live Demo, FAQ, Forms, Contact, Privacy, Terms, Admin Portal
│   └── index.html
└── supabase/
    └── migrations/
        └── 001_customer_inquiries.sql   # PostgreSQL schema with strict RLS
```

## Quick Start (Local)

1. Navigate to the backend folder and start FastAPI (it serves both the API and the entire frontend):

```powershell
cd backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

2. Open in your browser:
   - Public Website: `http://127.0.0.1:8000`
   - Live Tracking Demo: `http://127.0.0.1:8000/live-demo`
   - FAQ: `http://127.0.0.1:8000/faq`
   - Request a Demo: `http://127.0.0.1:8000/request-demo`
   - Request a Quote: `http://127.0.0.1:8000/request-quote`
   - Privacy Policy / Terms: `/privacy-policy` & `/terms`
   - Private Admin Inquiry Portal: `http://127.0.0.1:8000/admin`

   Default local development admin credentials (override in `backend/.env` for production):
   - **Username:** `admin@findmybus.in`
   - **Password:** `FindMyBusAdmin2026!`

## Connecting Supabase PostgreSQL

1. Run [`supabase/migrations/001_customer_inquiries.sql`](supabase/migrations/001_customer_inquiries.sql) inside the Supabase SQL Editor.
   - Creates `public.customer_inquiries` with strict validation constraints and **Row Level Security enabled** (public visitors cannot read/write directly).
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, a strong `SESSION_SECRET`, and a hashed admin password generated via:
   ```powershell
   python -m app.security "YourStrongPassword"
   ```
   Paste the output into `ADMIN_PASSWORD_HASH`.
4. **Security note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in any frontend file.

## Verified Business Guardrails

- **No pricing**, Buy Now buttons, shopping carts, or payment gateways anywhere on the site.
- **No AI model training or dataset collection** descriptions.
- **Honest capability labeling:** Distinguishes *Available*, *Planned* (e.g., Tamil voice assistance, complaint tracking workflow), and *Hardware / Integration Dependent* (e.g., fuel monitoring).
- **Simulated demo notice:** All hero and map locations are clearly labeled as demonstration/simulated content.
