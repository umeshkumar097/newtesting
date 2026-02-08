# SiteBoard - PRD

## Original Problem Statement
Create a clean, minimal, high-conversion landing page and basic system for "SiteBoard" - a real estate SaaS product. Collect pre-launch signups from real estate builders/developers in India. Admin dashboard to view leads.

## Architecture
- **Frontend**: React + Tailwind CSS (Manrope/Inter fonts)
- **Backend**: FastAPI (Python)
- **Database**: MongoDB (motor async driver)
- **Analytics**: Google Analytics GA4 (G-ZDY6WRYXEL)

## User Personas
1. Real estate developers/builders in India
2. Plotting project owners
3. Admin (product team) viewing leads

## Core Requirements (Static)
- Landing page with Hero, Problem, Solution, Who It's For, Pre-Launch, Signup Form, Footer
- Lead collection form (Name, Company, City, WhatsApp)
- MongoDB lead storage
- Admin dashboard (password protected) with lead table + count
- Google Analytics integration
- Mobile responsive

## What's Been Implemented (Feb 8, 2026)
- Full landing page with all 7 sections
- Plot grid visualization (Available/Booked/Sold color coding)
- Lead submission API with validation
- Admin login + dashboard with leads table
- Google Analytics GA4 script
- Responsive design
- Swiss Minimalist SaaS design (Manrope + Inter, slate palette)

## Testing Status
- Backend: 100% (7/7 tests passed)
- Frontend: 100% (18/18 tests passed)
- Integration: 100%

## Prioritized Backlog
- P0: None (MVP complete)
- P1: Export leads to CSV, email notifications on new leads
- P2: Lead analytics (daily/weekly signup trends), multi-admin support
- P3: CRM integrations, automated WhatsApp follow-up

## Next Tasks
- Add CSV export for leads
- Add email notification on new lead signup
- Add lead analytics dashboard
