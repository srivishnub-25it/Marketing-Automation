# AlcottPulse — Marketing Automation System (WD-CRM-005)

A complete, responsive, frontend-only **Marketing Automation & CRM Platform** built for the **Data Alcott Systems** internship task (**WD-CRM-005**) using pure **HTML5**, **CSS3**, and **Vanilla JavaScript** with `localStorage` persistence and an interactive HTML5 `<canvas>` charting engine.

---

## Key Features

### Core Modules
1. **Dashboard**
   - Live KPI cards: Total Campaigns, Active Campaigns, Total Subscribers, Emails Sent, Average Open Rate, and Average Click Rate.
   - Interactive **Subscriber Growth** (6M / 12M toggle) and **Email Performance** charts with hover tooltips.
   - **Campaign Statistics** donut breakdown and **Recent Campaigns** quick-view table.
2. **Campaign Management**
   - Full CRUD operations (Create, Edit, Delete) + one-click **Launch Campaign** simulation.
   - Search by ID, name, audience, or subject; filter by status (`Draft`, `Scheduled`, `In Progress`, `Completed`, `Cancelled`) and type.
3. **Email Templates**
   - Create, edit, duplicate, and delete responsive HTML email templates.
   - Subject line, preview text, personalization token inserter (`{{first_name}}`, `{{company}}`, `{{cta_url}}`), live split-pane HTML preview with **Desktop / Mobile** toggle, and simulated **Test Email** dispatch.
4. **Subscriber Management**
   - Full contact CRUD, search, status management (`Subscribed`, `Pending`, `Unsubscribed`, `Bounced`), **Audience Segmentation** pills + custom segment creation, and **CSV/JSON Import & CSV Export**.
5. **Campaign Analytics**
   - Open rate, click-through rate, bounce rate, conversion tracking, conversion funnel chart, side-by-side **Campaign Comparison** chart, and **Simulated A/B Testing Lab**.
6. **Automation Workflows**
   - Enable/disable toggle switches, trigger configuration, multi-step ordered action builder (`Send Email`, `Wait Delay`, `Add Tag`, `Condition Check`, `Notify Sales`), live **Simulate Trigger** execution, and execution history log.
   - Pre-configured with **Welcome Email Sequence**, **Customer Nurture Sequence**, **Abandoned Cart Sequence**, and **Trial Conversion Booster**.
7. **Landing Pages**
   - Visual landing page builder linked to campaigns with live preview, customizable accent colors, lead capture form field selection, and interactive lead submission that adds leads directly to **Subscribers**.
8. **Reports & Exports**
   - Interactive reports for **Campaign Performance**, **Email Engagement**, **Subscriber Growth**, and **ROI Analysis**.
   - Real **CSV** file downloads and formatted **PDF** export via print-ready layout.
9. **User Management**
   - Simulated Login & Registration screens with form validation, demo quick-login, user profile editor, and session persistence.

### Bonus Features Implemented
- Custom HiDPI HTML5 `<canvas>` data visualization & interactive hover tooltips
- Email Desktop/Mobile preview & simulated test email sender
- CSV & print-ready PDF report exports
- Interactive Landing Page Builder with live lead capture
- Audience Segmentation & custom segment creation
- Simulated A/B Subject Line Testing with winner calculation
- Dark Mode toggle persisted in `localStorage`

---

## Technology Stack
- **HTML5**: Semantic layout, accessible forms, modal dialogs, embedded `srcdoc` email preview iframes.
- **CSS3**: Custom properties (`--primary: #DC2626`, `--surface: #FFFFFF`, `--bg: #FDF8F8`), dark mode theme tokens, CSS Grid/Flexbox, responsive breakpoints, print stylesheet (`@media print`).
- **Vanilla JavaScript (ES6+)**: Modular IIFE state management, `localStorage` persistence, client-side validation, CSV/JSON parsing & export, and custom HiDPI Canvas charting.

---

## Project Structure

```text
marketing-automation-system/
├── index.html
├── style.css
├── script.js
├── README.md
├── PROJECT_REPORT.md
└── assets/
    ├── icons/
    │   └── logo.svg
    └── images/
        ├── crm-banner.svg
        └── screenshots/
            ├── dashboard.png
            ├── campaign-list.png
            ├── create-campaign.png
            ├── email-templates.png
            └── mobile-view.png
```

---

## Setup & Local Development

No build step or backend installation is required.

1. Clone or download the `marketing-automation-system/` folder.
2. Run locally with `npm` (no `npm install` required):
   ```bash
   npm start
   # or:
   npm run dev
   ```
3. Visit `http://localhost:3000` in your browser (or open `index.html` directly).
4. Use the **Reset Demo Data** button in the sidebar footer anytime to restore the initial sample dataset.

---

## Deployment (GitHub Pages / Netlify / Vercel)

- **GitHub Pages**: Push this folder to a GitHub repository and enable **Settings → Pages → Deploy from main branch (`/` root)**.
- **Netlify**: Drag and drop the `marketing-automation-system/` folder into Netlify Drop, or connect the repository with empty build command and publish directory `.`.
- **Vercel**: Run `vercel` inside `marketing-automation-system/` (or import the repo as a static site with no build command).

---

## Screenshots

- **Dashboard**: `assets/images/screenshots/dashboard.png`
- **Campaign List**: `assets/images/screenshots/campaign-list.png`
- **Create Campaign Modal**: `assets/images/screenshots/create-campaign.png`
- **Email Templates**: `assets/images/screenshots/email-templates.png`
- **Mobile View**: `assets/images/screenshots/mobile-view.png`
