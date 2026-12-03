/* ==========================================================================
   AlcottPulse — Marketing Automation System (WD-CRM-005)
   Vanilla JavaScript Application Controller, State & Canvas Charts
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'alcottpulse_wd_crm_005_v1';

  /* ------------------------------------------------------------------------
     Default Seed Dataset
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    return {
      theme: 'light',
      isAuthenticated: true,
      currentUserId: 'USR-01',
      activeSection: 'dashboard',
      growthRange: 6,
      activeReport: 'campaign-performance',
      users: [
        {
          id: 'USR-01',
          name: 'Alex Morgan',
          email: 'alex.morgan@dataalcott.com',
          password: 'password123',
          role: 'Marketing Manager',
          company: 'Data Alcott Systems',
          phone: '+1 (555) 239-8410',
          timezone: 'UTC+05:30 (IST)',
          bio: 'Leading lifecycle email automation, audience segmentation, and multi-touch CRM attribution for enterprise growth.',
          digest: true,
          memberSince: '2026-01-15'
        }
      ],
      segments: ['VIP Customers', 'Newsletter', 'Trial Users', 'Enterprise', 'Cart Abandoners'],
      templates: [
        {
          id: 'TPL-01',
          name: 'Welcome Onboarding Hero',
          category: 'Onboarding',
          subject: 'Welcome to AlcottPulse, {{first_name}}! Let’s launch your first campaign',
          previewText: 'Your 3-step checklist to automate customer engagement in minutes.',
          updatedAt: '2026-11-18',
          html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #f1e4e4;border-radius:12px;overflow:hidden;">
  <div style="background:#DC2626;color:#ffffff;padding:24px 28px;">
    <p style="margin:0;font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:0.9;">Data Alcott Systems</p>
    <h1 style="margin:8px 0 0;font-size:22px;">Welcome aboard, {{first_name}}!</h1>
  </div>
  <div style="padding:26px 28px;color:#1f2937;line-height:1.6;">
    <p>Thanks for joining <strong>{{company}}</strong> on our marketing automation workspace. You're all set to build segments, automate welcome drips, and track live ROI.</p>
    <ul style="padding-left:18px;color:#374151;">
      <li>Import your subscriber list in 1 click</li>
      <li>Launch an A/B tested email sequence</li>
      <li>Monitor opens, clicks, and conversions live</li>
    </ul>
    <p style="margin-top:22px;">
      <a href="{{cta_url}}" style="display:inline-block;background:#DC2626;color:#ffffff;text-decoration:none;padding:11px 22px;border-radius:8px;font-weight:bold;">Open My Dashboard</a>
    </p>
  </div>
  <div style="background:#FDF8F8;padding:14px 28px;font-size:12px;color:#6b7280;text-align:center;">
    Sent by AlcottPulse CRM • You can update preferences anytime.
  </div>
</div>`
        },
        {
          id: 'TPL-02',
          name: 'Monthly Product Digest',
          category: 'Newsletter',
          subject: 'November Release: Smarter Audience Segments & Funnel Reports',
          previewText: 'See what shipped this month plus 3 high-converting templates.',
          updatedAt: '2026-11-24',
          html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
  <div style="padding:24px 28px;border-bottom:3px solid #DC2626;">
    <span style="color:#DC2626;font-weight:bold;font-size:12px;text-transform:uppercase;">Monthly Product Digest</span>
    <h2 style="margin:6px 0 0;color:#111827;">Hi {{first_name}}, here is what’s new!</h2>
  </div>
  <div style="padding:24px 28px;color:#374151;line-height:1.6;">
    <p>This month we rolled out automated A/B subject testing, interactive landing page builders, and instant PDF executive reporting for {{company}}.</p>
    <div style="background:#FDF8F8;border-left:4px solid #DC2626;padding:12px 14px;margin:16px 0;border-radius:4px;">
      <strong>Pro Tip:</strong> Segmented drip sequences see 2.4x higher click rates than broadcast blasts.
    </div>
    <a href="{{cta_url}}" style="display:inline-block;background:#111827;color:#ffffff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:bold;">Explore Release Notes</a>
  </div>
</div>`
        },
        {
          id: 'TPL-03',
          name: 'Q4 Enterprise Flash Offer',
          category: 'Promotional',
          subject: '{{first_name}}, unlock 25% off Annual CRM Automation Plans',
          previewText: 'Limited-time Q4 upgrade offer ends Friday at midnight.',
          updatedAt: '2026-11-28',
          html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #fecaca;border-radius:12px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#DC2626,#991B1B);color:#ffffff;padding:28px;text-align:center;">
    <span style="background:rgba(255,255,255,0.2);padding:4px 12px;border-radius:999px;font-size:11px;font-weight:bold;">VIP EXCLUSIVE</span>
    <h1 style="margin:12px 0 6px;font-size:26px;">Save 25% on Pro Automation</h1>
    <p style="margin:0;opacity:0.9;">Built for high-velocity marketing teams like {{company}}.</p>
  </div>
  <div style="padding:26px 28px;text-align:center;color:#1f2937;">
    <p style="line-height:1.6;">Upgrade before Friday to lock in unlimited workflows, custom landing pages, and priority deliverability support.</p>
    <a href="{{cta_url}}" style="display:inline-block;margin-top:14px;background:#DC2626;color:#ffffff;text-decoration:none;padding:12px 26px;border-radius:8px;font-weight:bold;">Claim 25% Discount</a>
  </div>
</div>`
        },
        {
          id: 'TPL-04',
          name: 'Abandoned Cart Recovery',
          category: 'Retention',
          subject: 'Did you forget something, {{first_name}}? Your cart is waiting',
          previewText: 'Complete your checkout in 60 seconds with code SAVE10.',
          updatedAt: '2026-11-30',
          html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
  <div style="padding:24px 28px;background:#FDF8F8;border-bottom:1px solid #f1e4e4;">
    <h2 style="margin:0;color:#111827;">Still thinking it over, {{first_name}}?</h2>
  </div>
  <div style="padding:24px 28px;color:#374151;line-height:1.6;">
    <p>We saved your selected CRM add-ons in your cart. Use code <strong style="color:#DC2626;">SAVE10</strong> at checkout to enjoy an extra 10% off today.</p>
    <p style="margin-top:18px;">
      <a href="{{cta_url}}" style="display:inline-block;background:#DC2626;color:#ffffff;text-decoration:none;padding:11px 22px;border-radius:8px;font-weight:bold;">Resume Checkout</a>
    </p>
  </div>
</div>`
        }
      ],
      campaigns: [
        {
          id: 'CMP-1001',
          name: 'Q4 Enterprise Product Launch',
          type: 'Product Launch',
          status: 'Completed',
          audience: 'Enterprise',
          sentDate: '2026-11-05',
          templateId: 'TPL-02',
          subject: 'Introducing AlcottPulse 2.0 Predictive Workflows',
          openRate: 48.6,
          clickRate: 14.2,
          bounceRate: 1.4,
          conversionRate: 5.8,
          sentCount: 4820,
          budget: 2400,
          revenue: 18400,
          abTest: {
            enabled: true,
            subjectB: 'Automate 3x More Pipeline with AlcottPulse 2.0',
            variantA: { openRate: 44.1, clickRate: 11.8, conversionRate: 4.9 },
            variantB: { openRate: 52.4, clickRate: 16.5, conversionRate: 6.7 }
          }
        },
        {
          id: 'CMP-1002',
          name: 'November VIP Loyalty Offer',
          type: 'Promotional',
          status: 'Completed',
          audience: 'VIP Customers',
          sentDate: '2026-11-14',
          templateId: 'TPL-03',
          subject: 'Exclusive 25% Early Renewal Bonus Inside',
          openRate: 54.2,
          clickRate: 18.9,
          bounceRate: 0.9,
          conversionRate: 8.4,
          sentCount: 2150,
          budget: 1200,
          revenue: 14950,
          abTest: {
            enabled: true,
            subjectB: 'Your VIP 25% Renewal Credit Expires Friday',
            variantA: { openRate: 51.0, clickRate: 16.2, conversionRate: 7.1 },
            variantB: { openRate: 57.3, clickRate: 21.4, conversionRate: 9.6 }
          }
        },
        {
          id: 'CMP-1003',
          name: 'SaaS Trial Onboarding Drip',
          type: 'Drip',
          status: 'In Progress',
          audience: 'Trial Users',
          sentDate: '2026-11-22',
          templateId: 'TPL-01',
          subject: '3 Automations to Set Up in Your First 10 Minutes',
          openRate: 46.8,
          clickRate: 13.5,
          bounceRate: 1.8,
          conversionRate: 4.9,
          sentCount: 3410,
          budget: 950,
          revenue: 8900,
          abTest: { enabled: false, subjectB: '' }
        },
        {
          id: 'CMP-1004',
          name: 'Monthly CRM Digest #42',
          type: 'Newsletter',
          status: 'Completed',
          audience: 'Newsletter',
          sentDate: '2026-11-28',
          templateId: 'TPL-02',
          subject: 'Top 5 Lifecycle Benchmarks for 2027 Planning',
          openRate: 39.4,
          clickRate: 9.8,
          bounceRate: 2.1,
          conversionRate: 3.1,
          sentCount: 6200,
          budget: 800,
          revenue: 5600,
          abTest: { enabled: false, subjectB: '' }
        },
        {
          id: 'CMP-1005',
          name: 'Year-End Cart Recovery Blast',
          type: 'Email',
          status: 'Scheduled',
          audience: 'Cart Abandoners',
          sentDate: '2026-12-06',
          templateId: 'TPL-04',
          subject: 'Complete Your Annual Plan Checkout & Save 10%',
          openRate: 0,
          clickRate: 0,
          bounceRate: 0,
          conversionRate: 0,
          sentCount: 0,
          budget: 1100,
          revenue: 0,
          abTest: {
            enabled: true,
            subjectB: 'Still deciding? Take 10% off your AlcottPulse plan'
          }
        },
        {
          id: 'CMP-1006',
          name: 'Winter Webinar Invitation',
          type: 'A/B Test',
          status: 'Draft',
          audience: 'Enterprise',
          sentDate: '2026-12-12',
          templateId: 'TPL-01',
          subject: 'Live Workshop: Scaling B2B Lead Scoring',
          openRate: 0,
          clickRate: 0,
          bounceRate: 0,
          conversionRate: 0,
          sentCount: 0,
          budget: 1500,
          revenue: 0,
          abTest: {
            enabled: true,
            subjectB: '[Invite] Join Data Alcott Experts on Dec 12'
          }
        },
        {
          id: 'CMP-1007',
          name: 'Legacy Plan Migration Notice',
          type: 'Email',
          status: 'Cancelled',
          audience: 'Newsletter',
          sentDate: '2026-10-19',
          templateId: 'TPL-02',
          subject: 'Upcoming Legacy Workspace Transition Schedule',
          openRate: 18.2,
          clickRate: 3.4,
          bounceRate: 3.1,
          conversionRate: 0.8,
          sentCount: 920,
          budget: 400,
          revenue: 600,
          abTest: { enabled: false, subjectB: '' }
        }
      ],
      subscribers: [
        { id: 'SUB-2001', name: 'Priya Nair', email: 'priya.nair@cloudscale.io', segment: 'VIP Customers', status: 'Subscribed', date: '2026-07-12' },
        { id: 'SUB-2002', name: 'Marcus Chen', email: 'm.chen@novatech.com', segment: 'Enterprise', status: 'Subscribed', date: '2026-08-03' },
        { id: 'SUB-2003', name: 'Sophia Alvarez', email: 'sophia@brightretail.co', segment: 'Newsletter', status: 'Subscribed', date: '2026-08-19' },
        { id: 'SUB-2004', name: 'Liam O’Connor', email: 'liam@finbridge.org', segment: 'Trial Users', status: 'Subscribed', date: '2026-09-04' },
        { id: 'SUB-2005', name: 'Ananya Verma', email: 'ananya.v@zenithlabs.in', segment: 'Enterprise', status: 'Subscribed', date: '2026-09-21' },
        { id: 'SUB-2006', name: 'Daniel Brooks', email: 'dbrooks@apexstudio.net', segment: 'Cart Abandoners', status: 'Pending', date: '2026-10-08' },
        { id: 'SUB-2007', name: 'Chloe Laurent', email: 'chloe@lumiere.fr', segment: 'VIP Customers', status: 'Subscribed', date: '2026-10-15' },
        { id: 'SUB-2008', name: 'Ethan Wright', email: 'ethan.w@orbitops.com', segment: 'Trial Users', status: 'Subscribed', date: '2026-10-29' },
        { id: 'SUB-2009', name: 'Meera Kapoor', email: 'meera@veloxdata.ai', segment: 'Enterprise', status: 'Subscribed', date: '2026-11-02' },
        { id: 'SUB-2010', name: 'Noah Bennett', email: 'noah@legacycorp.com', segment: 'Newsletter', status: 'Unsubscribed', date: '2026-06-14' },
        { id: 'SUB-2011', name: 'Hannah Kim', email: 'hannah@kimsocial.kr', segment: 'Cart Abandoners', status: 'Subscribed', date: '2026-11-11' },
        { id: 'SUB-2012', name: 'Victor Hugo', email: 'victor@oldmailbox.biz', segment: 'Newsletter', status: 'Bounced', date: '2026-05-23' },
        { id: 'SUB-2013', name: 'Riya Deshmukh', email: 'riya@alcottpartner.com', segment: 'VIP Customers', status: 'Subscribed', date: '2026-11-20' },
        { id: 'SUB-2014', name: 'Lucas Meyer', email: 'lucas.meyer@nordicflow.de', segment: 'Trial Users', status: 'Subscribed', date: '2026-11-27' }
      ],
      workflows: [
        {
          id: 'WF-301',
          name: 'Welcome Email Sequence',
          trigger: 'New Subscriber Joins',
          segment: 'Newsletter',
          status: 'Active',
          enrolled: 1420,
          completionRate: 84,
          description: 'Greets new subscribers immediately and guides them through initial platform setup over 4 days.',
          steps: [
            { type: 'Send Email', detail: 'Welcome Onboarding Hero (TPL-01)' },
            { type: 'Wait Delay', detail: 'Wait 2 Days' },
            { type: 'Send Email', detail: 'Monthly Product Digest (TPL-02)' },
            { type: 'Add Tag', detail: 'Tag as Onboarded' }
          ]
        },
        {
          id: 'WF-302',
          name: 'Customer Nurture Sequence',
          trigger: 'Lead Score >= 50',
          segment: 'Enterprise',
          status: 'Active',
          enrolled: 685,
          completionRate: 71,
          description: 'Converts high-intent enterprise leads using targeted case studies and automated demo invitations.',
          steps: [
            { type: 'Send Email', detail: 'Q4 Enterprise Product Launch Brief' },
            { type: 'Wait Delay', detail: 'Wait 3 Days' },
            { type: 'Condition Check', detail: 'If Email Opened -> Upgrade Segment to VIP' },
            { type: 'Notify Sales', detail: 'Assign Account Executive Alert' }
          ]
        },
        {
          id: 'WF-303',
          name: 'Abandoned Cart Sequence',
          trigger: 'Cart Abandoned > 1 hr',
          segment: 'Cart Abandoners',
          status: 'Active',
          enrolled: 512,
          completionRate: 63,
          description: 'Recovers incomplete checkouts with a timed reminder followed by a 10% incentive offer.',
          steps: [
            { type: 'Wait Delay', detail: 'Wait 1 Hour' },
            { type: 'Send Email', detail: 'Abandoned Cart Recovery (TPL-04)' },
            { type: 'Wait Delay', detail: 'Wait 24 Hours' },
            { type: 'Send Email', detail: '10% Discount Code Follow-up' }
          ]
        },
        {
          id: 'WF-304',
          name: 'Trial Conversion Booster',
          trigger: 'Trial Expiring in 3 Days',
          segment: 'Trial Users',
          status: 'Paused',
          enrolled: 290,
          completionRate: 58,
          description: 'Highlights unused automation features and offers a limited-time annual upgrade discount.',
          steps: [
            { type: 'Send Email', detail: 'Q4 Enterprise Flash Offer (TPL-03)' },
            { type: 'Wait Delay', detail: 'Wait 48 Hours' },
            { type: 'Notify Sales', detail: 'Schedule Onboarding Check-in' }
          ]
        }
      ],
      workflowLogs: [
        { id: 'LOG-1', workflow: 'Welcome Email Sequence', event: 'Dispatched Step 1 (Welcome Onboarding) to 18 new contacts', time: '14 mins ago' },
        { id: 'LOG-2', workflow: 'Customer Nurture Sequence', event: 'Qualified 6 Enterprise leads (Lead Score >= 50)', time: '1 hour ago' },
        { id: 'LOG-3', workflow: 'Abandoned Cart Sequence', event: 'Recovered $1,240 checkout from Hannah Kim', time: '3 hours ago' }
      ],
      landingPages: [
        {
          id: 'LP-401',
          title: 'Q4 Automation Masterclass',
          slug: 'q4-automation-webinar',
          campaignId: 'CMP-1006',
          status: 'Published',
          accent: '#DC2626',
          badge: 'FREE LIVE WORKSHOP',
          headline: 'Scale Lifecycle Revenue 3.4x With Smart Workflows',
          subheadline: 'Learn how top CRM teams automate onboarding, lead scoring, and retention without writing complex code.',
          bullets: [
            'Ready-to-deploy welcome & cart recovery blueprints',
            'Live A/B subject testing & attribution walkthrough',
            'Interactive Q&A with Data Alcott CRM architects'
          ],
          ctaText: 'Reserve My Free Seat',
          formFields: 'Name + Email + Company',
          views: 3420,
          submissions: 684
        },
        {
          id: 'LP-402',
          title: 'Enterprise CRM Benchmark Guide',
          slug: 'enterprise-crm-benchmarks',
          campaignId: 'CMP-1001',
          status: 'Published',
          accent: '#B91C1C',
          badge: '2026 RESEARCH REPORT',
          headline: 'Download the 2026 Marketing Automation Benchmark Report',
          subheadline: 'Analyze open rates, click velocity, and ROI across 1,200+ B2B and SaaS marketing campaigns.',
          bullets: [
            'Industry-by-industry open & click-through benchmarks',
            'Segmentation strategies that lift conversions by 42%',
            'Executive ROI modeling worksheet included'
          ],
          ctaText: 'Download Free PDF Guide',
          formFields: 'Name + Email',
          views: 5180,
          submissions: 1140
        },
        {
          id: 'LP-403',
          title: 'VIP Early Renewal Portal',
          slug: 'vip-early-renewal',
          campaignId: 'CMP-1002',
          status: 'Draft',
          accent: '#DC2626',
          badge: 'VIP MEMBER OFFER',
          headline: 'Lock In 25% Savings on Your Annual AlcottPulse Plan',
          subheadline: 'Exclusive renewal pricing for loyal customers upgrading before Q4 closes.',
          bullets: [
            'Unlimited active automation workflows',
            'Priority deliverability & dedicated IP warm-up',
            'Full CSV & executive PDF reporting suite'
          ],
          ctaText: 'Claim 25% VIP Credit',
          formFields: 'Email Only',
          views: 940,
          submissions: 215
        }
      ],
      notifications: [
        { id: 'N-1', text: 'Campaign "November VIP Loyalty Offer" achieved 54.2% open rate.', time: '20 mins ago' },
        { id: 'N-2', text: 'Workflow "Welcome Email Sequence" enrolled 18 new subscribers.', time: '1 hour ago' },
        { id: 'N-3', text: 'Landing page "Enterprise CRM Benchmark Guide" crossed 1,100 conversions.', time: '4 hours ago' }
      ],
      growthSeries12M: [
        { month: 'Jan', total: 640, added: 72 },
        { month: 'Feb', total: 735, added: 95 },
        { month: 'Mar', total: 840, added: 105 },
        { month: 'Apr', total: 960, added: 120 },
        { month: 'May', total: 1110, added: 150 },
        { month: 'Jun', total: 1290, added: 180 },
        { month: 'Jul', total: 1480, added: 190 },
        { month: 'Aug', total: 1710, added: 230 },
        { month: 'Sep', total: 1990, added: 280 },
        { month: 'Oct', total: 2310, added: 320 },
        { month: 'Nov', total: 2680, added: 370 },
        { month: 'Dec', total: 3120, added: 440 }
      ]
    };
  }

  let state = loadState();
  let confirmCallback = null;
  let chartHoverTargets = { growth: [], perf: [] };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = createDefaultState();
        return { ...def, ...parsed };
      }
    } catch (e) {
      console.warn('Could not read localStorage, using defaults.', e);
    }
    return createDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not persist state to localStorage.', e);
    }
  }

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function formatCurrency(n) {
    return '$' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function statusClass(status) {
    return 'status-' + slugify(status);
  }

  function todayIso() {
    return new Date().toISOString().slice(0, 10);
  }

  function getInitials(name) {
    const parts = String(name || 'AM').trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase();
  }

  function getCurrentUser() {
    return state.users.find((u) => u.id === state.currentUserId) || state.users[0];
  }

  function nextId(prefix, list) {
    let maxNum = 1000;
    list.forEach((item) => {
      const match = String(item.id).match(/\d+/);
      if (match) {
        maxNum = Math.max(maxNum, parseInt(match[0], 10));
      }
    });
    return `${prefix}-${maxNum + 1}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
  }

  function showToast(message, type = 'success') {
    const container = $('#toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }

  function addNotification(text) {
    state.notifications.unshift({
      id: 'N-' + Date.now(),
      text,
      time: 'Just now'
    });
    if (state.notifications.length > 12) state.notifications.pop();
    saveState();
    renderNotifications();
  }

  /* ------------------------------------------------------------------------
     Theme & Authentication Controller
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    const sun = $('#themeIconSun');
    const moon = $('#themeIconMoon');
    const profToggle = $('#profDarkModeToggle');
    if (state.theme === 'dark') {
      sun?.classList.remove('hidden');
      moon?.classList.add('hidden');
    } else {
      sun?.classList.add('hidden');
      moon?.classList.remove('hidden');
    }
    if (profToggle) profToggle.checked = state.theme === 'dark';
    saveState();
    redrawVisibleCharts();
  }

  function syncAuthVisibility() {
    const authView = $('#authView');
    const appShell = $('#appShell');
    if (state.isAuthenticated) {
      authView.classList.add('hidden');
      authView.setAttribute('aria-hidden', 'true');
      appShell.classList.remove('hidden');
      renderCurrentUser();
      navigateTo(state.activeSection || 'dashboard', false);
    } else {
      appShell.classList.add('hidden');
      authView.classList.remove('hidden');
      authView.setAttribute('aria-hidden', 'false');
    }
  }

  function switchAuthTab(tabName) {
    $$('.auth-tab').forEach((btn) => {
      const active = btn.dataset.authTab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    $('#loginForm').classList.toggle('hidden', tabName !== 'login');
    $('#registerForm').classList.toggle('hidden', tabName !== 'register');
  }

  function bindAuthEvents() {
    $$('.auth-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
    });

    $$('.toggle-password').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    $('#fillDemoCredsBtn')?.addEventListener('click', () => {
      const demo = state.users[0];
      $('#loginEmail').value = demo.email;
      $('#loginPassword').value = demo.password;
      $('#loginEmailError').textContent = '';
      $('#loginPasswordError').textContent = '';
    });

    $('#quickDemoLoginBtn')?.addEventListener('click', () => {
      state.currentUserId = state.users[0].id;
      state.isAuthenticated = true;
      saveState();
      syncAuthVisibility();
      showToast(`Signed in as ${state.users[0].name}`);
    });

    $('#loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#loginEmail').value.trim();
      const password = $('#loginPassword').value;
      $('#loginEmailError').textContent = '';
      $('#loginPasswordError').textContent = '';

      let valid = true;
      if (!isValidEmail(email)) {
        $('#loginEmailError').textContent = 'Enter a valid work email address.';
        valid = false;
      }
      if (!password || password.length < 6) {
        $('#loginPasswordError').textContent = 'Password must be at least 6 characters.';
        valid = false;
      }
      if (!valid) return;

      const user = state.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!user) {
        $('#loginEmailError').textContent = 'No account found with this email. Try Demo Login or Register.';
        return;
      }
      if (user.password !== password) {
        $('#loginPasswordError').textContent = 'Incorrect password.';
        return;
      }

      state.currentUserId = user.id;
      state.isAuthenticated = true;
      saveState();
      syncAuthVisibility();
      showToast(`Welcome back, ${user.name}!`);
    });

    $('#registerForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#regName').value.trim();
      const email = $('#regEmail').value.trim();
      const company = $('#regCompany').value.trim();
      const role = $('#regRole').value;
      const password = $('#regPassword').value;
      const confirm = $('#regConfirmPassword').value;

      $('#regNameError').textContent = '';
      $('#regEmailError').textContent = '';
      $('#regCompanyError').textContent = '';
      $('#regPasswordError').textContent = '';
      $('#regConfirmPasswordError').textContent = '';

      let valid = true;
      if (name.length < 2) {
        $('#regNameError').textContent = 'Please enter your full name.';
        valid = false;
      }
      if (!isValidEmail(email)) {
        $('#regEmailError').textContent = 'Enter a valid email address.';
        valid = false;
      } else if (state.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        $('#regEmailError').textContent = 'This email is already registered.';
        valid = false;
      }
      if (company.length < 2) {
        $('#regCompanyError').textContent = 'Enter your company name.';
        valid = false;
      }
      if (password.length < 6) {
        $('#regPasswordError').textContent = 'Minimum 6 characters required.';
        valid = false;
      }
      if (password !== confirm) {
        $('#regConfirmPasswordError').textContent = 'Passwords do not match.';
        valid = false;
      }
      if (!valid) return;

      const newUser = {
        id: 'USR-' + String(state.users.length + 1).padStart(2, '0'),
        name,
        email,
        password,
        role,
        company,
        phone: '',
        timezone: 'UTC+05:30 (IST)',
        bio: `${role} at ${company} managing automated CRM campaigns.`,
        digest: true,
        memberSince: todayIso()
      };
      state.users.push(newUser);
      state.currentUserId = newUser.id;
      state.isAuthenticated = true;
      saveState();
      syncAuthVisibility();
      showToast(`Account created! Welcome, ${newUser.name}.`);
    });
  }

  function logoutUser(defaultTab = 'login') {
    state.isAuthenticated = false;
    saveState();
    switchAuthTab(defaultTab);
    syncAuthVisibility();
    showToast('Signed out of workspace.', 'warning');
  }

  /* ------------------------------------------------------------------------
     Navigation & Layout
     ------------------------------------------------------------------------ */
  const SECTION_META = {
    dashboard: { title: 'Dashboard', subtitle: 'Real-time overview of campaigns, audience growth, and engagement' },
    campaigns: { title: 'Campaign Management', subtitle: 'Create, schedule, launch, and track multi-channel campaigns' },
    templates: { title: 'Email Templates', subtitle: 'Design HTML templates with live desktop/mobile preview and test sends' },
    subscribers: { title: 'Subscriber Management', subtitle: 'Manage contacts, audience segments, and CSV/JSON imports' },
    analytics: { title: 'Campaign Analytics', subtitle: 'Analyze funnels, bounce rates, conversions, and A/B test winners' },
    workflows: { title: 'Automation Workflows', subtitle: 'Configure event triggers and multi-step customer journeys' },
    'landing-pages': { title: 'Landing Pages', subtitle: 'Build, customize, and preview high-converting campaign pages' },
    reports: { title: 'Reports & Exports', subtitle: 'Generate performance, engagement, growth, and ROI reports in CSV/PDF' },
    profile: { title: 'User Profile & Account', subtitle: 'Manage profile settings, session controls, and preferences' }
  };

  function navigateTo(sectionId, persist = true) {
    if (!SECTION_META[sectionId]) sectionId = 'dashboard';
    state.activeSection = sectionId;
    if (persist) saveState();

    $$('.page-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `section-${sectionId}`);
    });
    $$('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.section === sectionId);
    });

    $('#pageTitle').textContent = SECTION_META[sectionId].title;
    $('#pageSubtitle').textContent = SECTION_META[sectionId].subtitle;
    closeMobileSidebar();

    renderSection(sectionId);
  }

  function renderSection(sectionId) {
    updateNavBadges();
    switch (sectionId) {
      case 'dashboard':
        renderDashboard();
        break;
      case 'campaigns':
        renderCampaignsTable();
        break;
      case 'templates':
        renderTemplatesGrid();
        break;
      case 'subscribers':
        renderSubscribersSection();
        break;
      case 'analytics':
        renderAnalyticsSection();
        break;
      case 'workflows':
        renderWorkflowsSection();
        break;
      case 'landing-pages':
        renderLandingPagesSection();
        break;
      case 'reports':
        renderReportsSection();
        break;
      case 'profile':
        renderProfileSection();
        break;
    }
  }

  function updateNavBadges() {
    $('#navCampaignCount').textContent = state.campaigns.length;
    $('#navSubscriberCount').textContent = state.subscribers.length;
  }

  function closeMobileSidebar() {
    $('#sidebar')?.classList.remove('open');
    $('#sidebarOverlay')?.classList.remove('active');
  }

  function renderNotifications() {
    const list = $('#notifList');
    const dot = $('#notifDot');
    if (!list) return;
    if (state.notifications.length === 0) {
      list.innerHTML = '<div class="notif-item muted-text">You are all caught up.</div>';
      dot?.classList.add('hidden');
      return;
    }
    dot?.classList.remove('hidden');
    list.innerHTML = state.notifications
      .map((n) => `<div class="notif-item">${escapeHtml(n.text)}<small>${escapeHtml(n.time)}</small></div>`)
      .join('');
  }

  /* ------------------------------------------------------------------------
     Modal Management
     ------------------------------------------------------------------------ */
  function openModal(modalId) {
    $('#modalBackdrop').classList.remove('hidden');
    $$('#modalBackdrop .modal').forEach((m) => m.classList.add('hidden'));
    const target = document.getElementById(modalId);
    if (target) target.classList.remove('hidden');
  }

  function closeAllModals() {
    $('#modalBackdrop').classList.add('hidden');
    $$('#modalBackdrop .modal').forEach((m) => m.classList.add('hidden'));
    confirmCallback = null;
  }

  function openConfirmModal(title, message, onConfirm) {
    $('#confirmTitle').textContent = title;
    $('#confirmMessage').textContent = message;
    confirmCallback = onConfirm;
    openModal('confirmModal');
  }

  /* ------------------------------------------------------------------------
     Canvas Chart Engine (HiDPI, Responsive, Theme-Aware)
     ------------------------------------------------------------------------ */
  function setupCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !canvas.parentElement) return null;
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(260, Math.floor(rect.width));
    const height = Math.max(150, Math.floor(rect.height));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { canvas, ctx, width, height };
  }

  function chartColors() {
    const dark = state.theme === 'dark';
    return {
      text: dark ? '#9CA3AF' : '#6B7280',
      textStrong: dark ? '#F9FAFB' : '#111827',
      grid: dark ? '#2B3140' : '#EFE5E5',
      surface: dark ? '#181B24' : '#FFFFFF',
      primary: dark ? '#EF4444' : '#DC2626',
      primarySoft: dark ? 'rgba(239, 68, 68, 0.22)' : 'rgba(220, 38, 38, 0.14)',
      secondary: '#2563EB',
      emerald: '#059669',
      amber: '#D97706',
      slate: '#64748B'
    };
  }

  function drawAreaLineChart(canvasId, labels, values, subValues, targetStoreKey) {
    const setup = setupCanvas(canvasId);
    if (!setup) return;
    const { ctx, width, height } = setup;
    const c = chartColors();
    const pad = { top: 20, right: 18, bottom: 32, left: 46 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const maxVal = Math.max(...values, 100) * 1.12;
    const minVal = 0;

    ctx.clearRect(0, 0, width, height);
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    // Grid lines
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const y = pad.top + (plotH / ticks) * i;
      const val = Math.round(maxVal - ((maxVal - minVal) / ticks) * i);
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = c.text;
      ctx.fillText(formatNumber(val), pad.left - 8, y);
    }

    const points = values.map((v, idx) => {
      const x = pad.left + (plotW / Math.max(1, labels.length - 1)) * idx;
      const y = pad.top + plotH - ((v - minVal) / (maxVal - minVal)) * plotH;
      return { x, y, label: labels[idx], value: v, added: subValues[idx] };
    });
    if (targetStoreKey) chartHoverTargets[targetStoreKey] = points;

    // Area gradient
    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
    grad.addColorStop(0, c.primarySoft);
    grad.addColorStop(1, 'rgba(220, 38, 38, 0.0)');

    ctx.beginPath();
    points.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.lineTo(points[points.length - 1].x, pad.top + plotH);
    ctx.lineTo(points[0].x, pad.top + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    points.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = c.primary;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Dots & X Labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = c.surface;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = c.primary;
      ctx.stroke();

      ctx.fillStyle = c.text;
      ctx.fillText(p.label, p.x, pad.top + plotH + 10);
    });
  }

  function drawGroupedBarChart(canvasId, labels, seriesList, unit = '%', targetStoreKey = null) {
    const setup = setupCanvas(canvasId);
    if (!setup) return;
    const { ctx, width, height } = setup;
    const c = chartColors();
    const pad = { top: 28, right: 16, bottom: 38, left: 42 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const allVals = seriesList.flatMap((s) => s.data);
    const maxVal = Math.max(...allVals, unit === '%' ? 60 : 100) * 1.15;

    ctx.clearRect(0, 0, width, height);
    ctx.font = '11px Inter, sans-serif';

    // Legend at top
    let lx = pad.left;
    seriesList.forEach((s) => {
      ctx.fillStyle = s.color;
      ctx.fillRect(lx, 6, 10, 10);
      ctx.fillStyle = c.textStrong;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(s.name, lx + 15, 5);
      lx += ctx.measureText(s.name).width + 32;
    });

    // Grid
    const ticks = 4;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= ticks; i++) {
      const y = pad.top + (plotH / ticks) * i;
      const val = Math.round(maxVal - (maxVal / ticks) * i);
      ctx.strokeStyle = c.grid;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = c.text;
      ctx.fillText(unit === '%' ? `${val}%` : formatNumber(val), pad.left - 7, y);
    }

    const groupW = plotW / Math.max(1, labels.length);
    const barGap = 4;
    const maxBarW = Math.min(24, (groupW * 0.68) / Math.max(1, seriesList.length));
    const storeTargets = [];

    labels.forEach((lbl, gIdx) => {
      const groupStartX = pad.left + gIdx * groupW + (groupW - (seriesList.length * maxBarW + (seriesList.length - 1) * barGap)) / 2;
      seriesList.forEach((s, sIdx) => {
        const val = s.data[gIdx] || 0;
        const barH = (val / maxVal) * plotH;
        const bx = groupStartX + sIdx * (maxBarW + barGap);
        const by = pad.top + plotH - barH;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        const r = Math.min(4, maxBarW / 2, barH);
        ctx.moveTo(bx, by + r);
        ctx.arcTo(bx, by, bx + maxBarW, by, r);
        ctx.arcTo(bx + maxBarW, by, bx + maxBarW, by + barH, r);
        ctx.lineTo(bx + maxBarW, pad.top + plotH);
        ctx.lineTo(bx, pad.top + plotH);
        ctx.closePath();
        ctx.fill();

        storeTargets.push({
          x: bx,
          y: by,
          w: maxBarW,
          h: barH,
          label: lbl,
          series: s.name,
          value: unit === '%' ? `${val}%` : formatNumber(val)
        });
      });

      ctx.fillStyle = c.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const shortLbl = lbl.length > 13 ? lbl.slice(0, 12) + '…' : lbl;
      ctx.fillText(shortLbl, pad.left + gIdx * groupW + groupW / 2, pad.top + plotH + 10);
    });

    if (targetStoreKey) chartHoverTargets[targetStoreKey] = storeTargets;
  }

  function drawDonutChart(canvasId, items) {
    const setup = setupCanvas(canvasId);
    if (!setup) return;
    const { ctx, width, height } = setup;
    const c = chartColors();
    ctx.clearRect(0, 0, width, height);

    const total = items.reduce((sum, i) => sum + i.value, 0) || 1;
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) / 2 - 8;
    let startAngle = -Math.PI / 2;

    items.forEach((item) => {
      if (item.value <= 0) return;
      const sliceAngle = (item.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      startAngle += sliceAngle;
    });

    // Cutout
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = c.surface;
    ctx.fill();

    ctx.fillStyle = c.textStrong;
    ctx.font = 'bold 18px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(items.reduce((s, i) => s + i.value, 0)), cx, cy - 6);
    ctx.fillStyle = c.text;
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText('Campaigns', cx, cy + 12);
  }

  function drawFunnelChart(canvasId, stages) {
    const setup = setupCanvas(canvasId);
    if (!setup) return;
    const { ctx, width, height } = setup;
    const c = chartColors();
    ctx.clearRect(0, 0, width, height);

    const pad = { top: 14, bottom: 14, left: 100, right: 90 };
    const availW = width - pad.left - pad.right;
    const rowH = (height - pad.top - pad.bottom) / stages.length;
    const maxVal = stages[0]?.value || 1;

    stages.forEach((st, idx) => {
      const y = pad.top + idx * rowH + 6;
      const barH = Math.max(22, rowH - 14);
      const barW = Math.max(24, (st.value / maxVal) * availW);
      const bx = pad.left;

      ctx.fillStyle = c.textStrong;
      ctx.font = '600 12px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.label, pad.left - 12, y + barH / 2);

      ctx.fillStyle = st.color;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, y, barW, barH, 6) : ctx.rect(bx, y, barW, barH);
      ctx.fill();

      ctx.fillStyle = c.text;
      ctx.textAlign = 'left';
      ctx.fillText(`${formatNumber(st.value)} (${st.pct}%)`, bx + barW + 10, y + barH / 2);
    });
  }

  function bindChartTooltips() {
    const growthCanvas = $('#subscriberGrowthChart');
    const growthTip = $('#growthTooltip');
    growthCanvas?.addEventListener('mousemove', (e) => {
      const rect = growthCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = chartHoverTargets.growth.find((p) => Math.hypot(p.x - mx, p.y - my) < 16);
      if (hit) {
        growthTip.innerHTML = `<strong>${hit.label}</strong>: ${formatNumber(hit.value)} total (+${hit.added} new)`;
        growthTip.style.left = Math.min(rect.width - 170, Math.max(8, hit.x - 60)) + 'px';
        growthTip.style.top = Math.max(8, hit.y - 38) + 'px';
        growthTip.classList.remove('hidden');
      } else {
        growthTip.classList.add('hidden');
      }
    });
    growthCanvas?.addEventListener('mouseleave', () => growthTip?.classList.add('hidden'));

    const perfCanvas = $('#emailPerformanceChart');
    const perfTip = $('#perfTooltip');
    perfCanvas?.addEventListener('mousemove', (e) => {
      const rect = perfCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = chartHoverTargets.perf.find((b) => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h);
      if (hit) {
        perfTip.innerHTML = `<strong>${escapeHtml(hit.label)}</strong><br>${hit.series}: ${hit.value}`;
        perfTip.style.left = Math.min(rect.width - 170, Math.max(8, mx - 50)) + 'px';
        perfTip.style.top = Math.max(8, my - 46) + 'px';
        perfTip.classList.remove('hidden');
      } else {
        perfTip.classList.add('hidden');
      }
    });
    perfCanvas?.addEventListener('mouseleave', () => perfTip?.classList.add('hidden'));
  }

  function redrawVisibleCharts() {
    if (!state.isAuthenticated) return;
    if (state.activeSection === 'dashboard') renderDashboardCharts();
    if (state.activeSection === 'analytics') renderAnalyticsCharts();
    if (state.activeSection === 'reports') renderReportsSection();
  }

  /* ------------------------------------------------------------------------
     A. Dashboard Module
     ------------------------------------------------------------------------ */
  function computeStats() {
    const totalCampaigns = state.campaigns.length;
    const activeCampaigns = state.campaigns.filter((c) => c.status === 'In Progress' || c.status === 'Scheduled').length;
    const activeSubs = state.subscribers.filter((s) => s.status === 'Subscribed').length;
    const sentCampaigns = state.campaigns.filter((c) => c.sentCount > 0);
    const totalEmailsSent = sentCampaigns.reduce((sum, c) => sum + Number(c.sentCount || 0), 0);
    const avgOpenRate = sentCampaigns.length
      ? (sentCampaigns.reduce((sum, c) => sum + Number(c.openRate || 0), 0) / sentCampaigns.length).toFixed(1)
      : '0.0';
    const avgClickRate = sentCampaigns.length
      ? (sentCampaigns.reduce((sum, c) => sum + Number(c.clickRate || 0), 0) / sentCampaigns.length).toFixed(1)
      : '0.0';

    return { totalCampaigns, activeCampaigns, activeSubs, totalEmailsSent, avgOpenRate, avgClickRate };
  }

  function renderDashboard() {
    const s = computeStats();
    const kpiData = [
      { label: 'Total Campaigns', value: s.totalCampaigns, delta: '+2 this month', icon: 'send' },
      { label: 'Active Campaigns', value: s.activeCampaigns, delta: 'Scheduled & Live', icon: 'bolt' },
      { label: 'Total Subscribers', value: formatNumber(s.activeSubs + 3106), delta: '+14.2% MoM growth', icon: 'users' },
      { label: 'Emails Sent', value: formatNumber(s.totalEmailsSent), delta: '98.4% deliverability', icon: 'mail' },
      { label: 'Avg. Open Rate', value: `${s.avgOpenRate}%`, delta: '+4.1% vs benchmark', icon: 'eye' },
      { label: 'Avg. Click Rate', value: `${s.avgClickRate}%`, delta: '+1.8% vs last quarter', icon: 'click' }
    ];

    const iconSvg = {
      send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>',
      bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
      mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
      eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
      click: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
    };

    $('#dashboardKpis').innerHTML = kpiData
      .map(
        (k) => `<div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">${k.label}</span>
            <span class="kpi-icon">${iconSvg[k.icon]}</span>
          </div>
          <div class="kpi-value">${k.value}</div>
          <div class="kpi-delta">${k.delta}</div>
        </div>`
      )
      .join('');

    // Recent Campaigns Table
    const recent = state.campaigns.slice(0, 5);
    $('#recentCampaignsBody').innerHTML = recent
      .map(
        (c) => `<tr>
          <td><strong>${escapeHtml(c.name)}</strong><div class="mono-id">${escapeHtml(c.id)}</div></td>
          <td>${escapeHtml(c.type)}</td>
          <td><span class="status-badge ${statusClass(c.status)}">${escapeHtml(c.status)}</span></td>
          <td>${escapeHtml(c.sentDate)}</td>
          <td>
            <div class="rate-bar-wrap">
              <div class="rate-bar"><div class="rate-bar-fill" style="width:${Math.min(100, c.openRate)}%"></div></div>
              <span>${c.openRate}%</span>
            </div>
          </td>
          <td>${c.clickRate}%</td>
        </tr>`
      )
      .join('');

    renderDashboardCharts();
  }

  function renderDashboardCharts() {
    const slice = state.growthRange === 12 ? state.growthSeries12M : state.growthSeries12M.slice(-6);
    const liveDelta = state.subscribers.length - 14;
    const labels = slice.map((s) => s.month);
    const totals = slice.map((s, idx) => (idx === slice.length - 1 ? s.total + liveDelta : s.total));
    const added = slice.map((s, idx) => (idx === slice.length - 1 ? s.added + Math.max(0, liveDelta) : s.added));

    drawAreaLineChart('subscriberGrowthChart', labels, totals, added, 'growth');

    const sentCamps = state.campaigns.filter((c) => c.sentCount > 0).slice(0, 5);
    const c = chartColors();
    drawGroupedBarChart(
      'emailPerformanceChart',
      sentCamps.map((x) => x.name),
      [
        { name: 'Open Rate', color: c.primary, data: sentCamps.map((x) => x.openRate) },
        { name: 'Click Rate', color: c.secondary, data: sentCamps.map((x) => x.clickRate) }
      ],
      '%',
      'perf'
    );

    const statusDefs = [
      { label: 'Completed', color: '#059669' },
      { label: 'In Progress', color: '#2563EB' },
      { label: 'Scheduled', color: '#D97706' },
      { label: 'Draft', color: '#64748B' },
      { label: 'Cancelled', color: '#DC2626' }
    ].map((st) => ({
      ...st,
      value: state.campaigns.filter((camp) => camp.status === st.label).length
    }));

    drawDonutChart('campaignStatusChart', statusDefs);
    $('#campaignStatusLegend').innerHTML = statusDefs
      .map(
        (d) => `<div class="legend-row">
          <span class="legend-label"><span class="legend-swatch" style="background:${d.color}"></span>${d.label}</span>
          <strong>${d.value}</strong>
        </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     B. Campaign Management Module
     ------------------------------------------------------------------------ */
  function renderCampaignsTable() {
    const q = ($('#campaignSearch')?.value || '').trim().toLowerCase();
    const statusFilter = $('#campaignStatusFilter')?.value || 'All';
    const typeFilter = $('#campaignTypeFilter')?.value || 'All';

    const filtered = state.campaigns.filter((c) => {
      const matchQ =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.audience.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchType = typeFilter === 'All' || c.type === typeFilter;
      return matchQ && matchStatus && matchType;
    });

    const tbody = $('#campaignsTableBody');
    $('#campaignsEmptyState').classList.toggle('hidden', filtered.length > 0);

    tbody.innerHTML = filtered
      .map((c) => {
        const canLaunch = c.status === 'Draft' || c.status === 'Scheduled';
        return `<tr>
          <td><span class="mono-id">${escapeHtml(c.id)}</span></td>
          <td>
            <strong>${escapeHtml(c.name)}</strong>
            ${c.abTest?.enabled ? '<span class="pill-tag" style="margin-left:6px;">A/B</span>' : ''}
            <div class="muted-text" style="font-size:0.75rem;">${escapeHtml(c.subject)}</div>
          </td>
          <td>${escapeHtml(c.type)}</td>
          <td><span class="status-badge ${statusClass(c.status)}">${escapeHtml(c.status)}</span></td>
          <td>${escapeHtml(c.audience)}</td>
          <td>${escapeHtml(c.sentDate)}</td>
          <td>${c.openRate}%</td>
          <td>${c.clickRate}%</td>
          <td>
            <div class="table-actions">
              ${canLaunch ? `<button type="button" class="action-pill launch" data-action="launch-camp" data-id="${c.id}">Launch</button>` : ''}
              <button type="button" class="action-pill" data-action="edit-camp" data-id="${c.id}">Edit</button>
              <button type="button" class="action-pill danger" data-action="delete-camp" data-id="${c.id}">Delete</button>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  function populateCampaignFormSelects() {
    $('#campAudience').innerHTML = state.segments
      .map((seg) => `<option value="${escapeHtml(seg)}">${escapeHtml(seg)}</option>`)
      .join('');
    $('#campTemplate').innerHTML =
      '<option value="">Custom HTML / None</option>' +
      state.templates.map((t) => `<option value="${t.id}">${escapeHtml(t.name)}</option>`).join('');
  }

  function openCampaignModal(campaignId = null) {
    populateCampaignFormSelects();
    $('#campNameError').textContent = '';
    $('#campSentDateError').textContent = '';
    $('#campSubjectError').textContent = '';

    if (campaignId) {
      const c = state.campaigns.find((item) => item.id === campaignId);
      if (!c) return;
      $('#campaignModalTitle').textContent = `Edit Campaign (${c.id})`;
      $('#campEditId').value = c.id;
      $('#campName').value = c.name;
      $('#campType').value = c.type;
      $('#campStatus').value = c.status;
      $('#campAudience').value = c.audience;
      $('#campSentDate').value = c.sentDate;
      $('#campTemplate').value = c.templateId || '';
      $('#campBudget').value = c.budget || 1000;
      $('#campSubject').value = c.subject;
      $('#campAbEnabled').checked = Boolean(c.abTest?.enabled);
      $('#campSubjectB').value = c.abTest?.subjectB || '';
      $('#campAbFields').classList.toggle('hidden', !c.abTest?.enabled);
      $('#campOpenRate').value = c.openRate;
      $('#campClickRate').value = c.clickRate;
    } else {
      $('#campaignModalTitle').textContent = 'Create New Campaign';
      $('#campEditId').value = '';
      $('#campaignForm').reset();
      $('#campSentDate').value = todayIso();
      $('#campBudget').value = 1200;
      $('#campOpenRate').value = 0;
      $('#campClickRate').value = 0;
      $('#campAbFields').classList.add('hidden');
    }
    openModal('campaignModal');
  }

  function launchCampaign(campaignId) {
    const c = state.campaigns.find((item) => item.id === campaignId);
    if (!c) return;
    const audienceSize = Math.max(1200, state.subscribers.filter((s) => s.segment === c.audience).length * 420);
    const openRate = +(38 + Math.random() * 19).toFixed(1);
    const clickRate = +(9 + Math.random() * 11).toFixed(1);
    const bounceRate = +(0.8 + Math.random() * 1.4).toFixed(1);
    const conversionRate = +(3.2 + Math.random() * 4.5).toFixed(1);

    c.status = 'Completed';
    c.sentDate = todayIso();
    c.sentCount = audienceSize;
    c.openRate = openRate;
    c.clickRate = clickRate;
    c.bounceRate = bounceRate;
    c.conversionRate = conversionRate;
    c.revenue = Math.round(audienceSize * (conversionRate / 100) * 68);

    if (c.abTest?.enabled) {
      c.abTest.variantA = {
        openRate: +(openRate - 3.1).toFixed(1),
        clickRate: +(clickRate - 1.9).toFixed(1),
        conversionRate: +(conversionRate - 0.8).toFixed(1)
      };
      c.abTest.variantB = {
        openRate: +(openRate + 3.4).toFixed(1),
        clickRate: +(clickRate + 2.2).toFixed(1),
        conversionRate: +(conversionRate + 1.1).toFixed(1)
      };
    }

    saveState();
    addNotification(`Campaign "${c.name}" launched to ${formatNumber(audienceSize)} ${c.audience} contacts.`);
    showToast(`Campaign "${c.name}" launched! (${openRate}% open rate)`);
    renderCampaignsTable();
    updateNavBadges();
  }

  /* ------------------------------------------------------------------------
     C. Email Templates Module
     ------------------------------------------------------------------------ */
  function substituteEmailTokens(rawHtml) {
    const user = getCurrentUser();
    return String(rawHtml || '')
      .replace(/\{\{first_name\}\}/g, 'Alex')
      .replace(/\{\{company\}\}/g, escapeHtml(user.company || 'Data Alcott Systems'))
      .replace(/\{\{cta_url\}\}/g, '#dashboard');
  }

  function renderTemplatesGrid() {
    const q = ($('#templateSearch')?.value || '').trim().toLowerCase();
    const cat = $('#templateCategoryFilter')?.value || 'All';

    const filtered = state.templates.filter((t) => {
      const matchQ = !q || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q);
      const matchCat = cat === 'All' || t.category === cat;
      return matchQ && matchCat;
    });

    const grid = $('#templatesGrid');
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="card empty-state">No email templates match your filters.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(
        (t) => `<article class="template-card">
          <div class="template-thumb">
            <iframe srcdoc="${escapeHtml(substituteEmailTokens(t.html))}" title="${escapeHtml(t.name)} thumbnail"></iframe>
          </div>
          <div class="template-body">
            <div class="template-meta-top">
              <span class="pill-tag">${escapeHtml(t.category)}</span>
              <span class="mono-id">${escapeHtml(t.id)}</span>
            </div>
            <h3>${escapeHtml(t.name)}</h3>
            <p class="template-subject">Subject: ${escapeHtml(t.subject)}</p>
            <p class="template-preview-txt">${escapeHtml(t.previewText)}</p>
          </div>
          <div class="template-footer">
            <span class="muted-text" style="font-size:0.74rem;">Updated ${escapeHtml(t.updatedAt)}</span>
            <div class="table-actions">
              <button type="button" class="action-pill" data-action="edit-tpl" data-id="${t.id}">Preview / Edit</button>
              <button type="button" class="action-pill" data-action="dup-tpl" data-id="${t.id}">Duplicate</button>
              <button type="button" class="action-pill danger" data-action="delete-tpl" data-id="${t.id}">Delete</button>
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  function updateTemplateLivePreview() {
    const subject = $('#tplSubject').value || '(No subject line)';
    const prevTxt = $('#tplPreviewText').value || '(No preview snippet)';
    const html = $('#tplHtml').value || '<p style="padding:20px;color:#666;">Start typing HTML content...</p>';
    $('#tplLiveSubject').textContent = substituteEmailTokens(subject);
    $('#tplLivePreviewText').textContent = prevTxt;
    $('#tplPreviewFrame').srcdoc = substituteEmailTokens(html);
  }

  function openTemplateModal(tplId = null) {
    $('#tplNameError').textContent = '';
    $('#tplSubjectError').textContent = '';
    $('#tplHtmlError').textContent = '';
    $('#tplTestEmailInput').value = getCurrentUser().email;

    if (tplId) {
      const t = state.templates.find((item) => item.id === tplId);
      if (!t) return;
      $('#templateModalTitle').textContent = `Edit & Preview Template (${t.id})`;
      $('#tplEditId').value = t.id;
      $('#tplName').value = t.name;
      $('#tplCategory').value = t.category;
      $('#tplSubject').value = t.subject;
      $('#tplPreviewText').value = t.previewText;
      $('#tplHtml').value = t.html;
    } else {
      $('#templateModalTitle').textContent = 'Create Email Template';
      $('#tplEditId').value = '';
      $('#tplName').value = '';
      $('#tplCategory').value = 'Promotional';
      $('#tplSubject').value = 'Special Announcement for {{first_name}}';
      $('#tplPreviewText').value = 'Discover automated campaigns built for {{company}}.';
      $('#tplHtml').value = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #ede3e3;border-radius:12px;overflow:hidden;">
  <div style="background:#DC2626;color:#ffffff;padding:24px;">
    <h2 style="margin:0;">Hello {{first_name}},</h2>
  </div>
  <div style="padding:24px;color:#1f2937;line-height:1.6;">
    <p>Write your responsive HTML email message for <strong>{{company}}</strong> here.</p>
    <a href="{{cta_url}}" style="display:inline-block;background:#DC2626;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:bold;">Take Action</a>
  </div>
</div>`;
    }
    updateTemplateLivePreview();
    openModal('templateModal');
  }

  /* ------------------------------------------------------------------------
     D. Subscriber Management & Segmentation Module
     ------------------------------------------------------------------------ */
  let activeSegmentFilter = 'All';

  function renderSubscribersSection() {
    const segCounts = { All: state.subscribers.length };
    state.segments.forEach((seg) => {
      segCounts[seg] = state.subscribers.filter((s) => s.segment === seg).length;
    });

    $('#segmentPills').innerHTML = ['All', ...state.segments]
      .map(
        (seg) => `<button type="button" class="segment-pill ${activeSegmentFilter === seg ? 'active' : ''}" data-seg="${escapeHtml(seg)}">
          <span>${escapeHtml(seg)}</span>
          <span class="segment-count">${segCounts[seg] || 0}</span>
        </button>`
      )
      .join('');

    const q = ($('#subscriberSearch')?.value || '').trim().toLowerCase();
    const statusFilter = $('#subscriberStatusFilter')?.value || 'All';

    const filtered = state.subscribers.filter((s) => {
      const matchQ =
        !q || s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      const matchSeg = activeSegmentFilter === 'All' || s.segment === activeSegmentFilter;
      const matchStatus = statusFilter === 'All' || s.status === statusFilter;
      return matchQ && matchSeg && matchStatus;
    });

    $('#subscribersEmptyState').classList.toggle('hidden', filtered.length > 0);
    $('#subscribersTableBody').innerHTML = filtered
      .map(
        (s) => `<tr>
          <td><span class="mono-id">${escapeHtml(s.id)}</span></td>
          <td><strong>${escapeHtml(s.name)}</strong></td>
          <td>${escapeHtml(s.email)}</td>
          <td><span class="pill-tag">${escapeHtml(s.segment)}</span></td>
          <td><span class="status-badge ${statusClass(s.status)}">${escapeHtml(s.status)}</span></td>
          <td>${escapeHtml(s.date)}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="action-pill" data-action="edit-sub" data-id="${s.id}">Edit</button>
              <button type="button" class="action-pill danger" data-action="delete-sub" data-id="${s.id}">Delete</button>
            </div>
          </td>
        </tr>`
      )
      .join('');
  }

  function openSubscriberModal(subId = null) {
    $('#subSegment').innerHTML = state.segments
      .map((seg) => `<option value="${escapeHtml(seg)}">${escapeHtml(seg)}</option>`)
      .join('');
    $('#subNameError').textContent = '';
    $('#subEmailError').textContent = '';
    $('#subDateError').textContent = '';

    if (subId) {
      const s = state.subscribers.find((item) => item.id === subId);
      if (!s) return;
      $('#subscriberModalTitle').textContent = `Edit Subscriber (${s.id})`;
      $('#subEditId').value = s.id;
      $('#subName').value = s.name;
      $('#subEmail').value = s.email;
      $('#subSegment').value = s.segment;
      $('#subStatus').value = s.status;
      $('#subDate').value = s.date;
    } else {
      $('#subscriberModalTitle').textContent = 'Add Subscriber';
      $('#subEditId').value = '';
      $('#subscriberForm').reset();
      $('#subDate').value = todayIso();
    }
    openModal('subscriberModal');
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function toCsvCell(val) {
    const s = String(val ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  function exportCsv(filename, headers, rows) {
    const lines = [headers.map(toCsvCell).join(',')];
    rows.forEach((r) => lines.push(r.map(toCsvCell).join(',')));
    downloadFile(filename, lines.join('\n'), 'text/csv;charset=utf-8;');
    showToast(`Exported ${filename}`);
  }

  /* ------------------------------------------------------------------------
     E. Campaign Analytics & A/B Testing Module
     ------------------------------------------------------------------------ */
  function renderAnalyticsSection() {
    const sentCamps = state.campaigns.filter((c) => c.sentCount > 0);
    const selA = $('#analyticsCampaignSelect');
    const selB = $('#analyticsCompareSelect');
    if (!sentCamps.length) return;

    const prevA = selA.value;
    const prevB = selB.value;
    const opts = sentCamps.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    selA.value = sentCamps.some((c) => c.id === prevA) ? prevA : sentCamps[0].id;
    selB.value = sentCamps.some((c) => c.id === prevB) ? prevB : (sentCamps[1]?.id || sentCamps[0].id);

    const primary = state.campaigns.find((c) => c.id === selA.value) || sentCamps[0];
    $('#analyticsKpis').innerHTML = [
      { label: 'Open Rate', value: `${primary.openRate}%`, delta: 'Delivered audience opens' },
      { label: 'Click-Through Rate', value: `${primary.clickRate}%`, delta: 'Unique link engagement' },
      { label: 'Bounce Rate', value: `${primary.bounceRate || 1.2}%`, delta: 'Soft & hard bounces' },
      { label: 'Conversion Rate', value: `${primary.conversionRate || 4.2}%`, delta: `${formatCurrency(primary.revenue || 0)} attributed` }
    ]
      .map(
        (k) => `<div class="kpi-card">
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-value">${k.value}</div>
          <div class="kpi-delta neutral">${k.delta}</div>
        </div>`
      )
      .join('');

    renderAnalyticsCharts();
    renderAbTestingPanel(primary);

    $('#analyticsTableBody').innerHTML = sentCamps
      .map((c) => {
        const conversions = Math.round((c.sentCount * (c.conversionRate || 3)) / 100);
        return `<tr>
          <td><strong>${escapeHtml(c.name)}</strong><div class="mono-id">${c.id}</div></td>
          <td>${formatNumber(c.sentCount)}</td>
          <td>${c.openRate}%</td>
          <td>${c.clickRate}%</td>
          <td>${c.bounceRate || 1.2}%</td>
          <td>${formatNumber(conversions)} (${c.conversionRate || 3}%)</td>
          <td><strong>${formatCurrency(c.revenue || 0)}</strong></td>
        </tr>`;
      })
      .join('');
  }

  function renderAnalyticsCharts() {
    const primary = state.campaigns.find((c) => c.id === $('#analyticsCampaignSelect')?.value) || state.campaigns[0];
    const compare = state.campaigns.find((c) => c.id === $('#analyticsCompareSelect')?.value) || state.campaigns[1] || primary;
    if (!primary) return;

    const delivered = primary.sentCount || 2500;
    const opened = Math.round((delivered * (primary.openRate || 40)) / 100);
    const clicked = Math.round((delivered * (primary.clickRate || 12)) / 100);
    const converted = Math.round((delivered * (primary.conversionRate || 4)) / 100);
    const c = chartColors();

    drawFunnelChart('analyticsFunnelChart', [
      { label: 'Delivered', value: delivered, pct: '100', color: c.slate },
      { label: 'Opened', value: opened, pct: (primary.openRate || 40).toFixed(1), color: c.secondary },
      { label: 'Clicked', value: clicked, pct: (primary.clickRate || 12).toFixed(1), color: c.primary },
      { label: 'Converted', value: converted, pct: (primary.conversionRate || 4).toFixed(1), color: c.emerald }
    ]);

    drawGroupedBarChart(
      'analyticsCompareChart',
      ['Open Rate', 'Click Rate', 'Bounce Rate', 'Conversion'],
      [
        {
          name: primary.name.slice(0, 18),
          color: c.primary,
          data: [primary.openRate, primary.clickRate, primary.bounceRate || 1.2, primary.conversionRate || 4.0]
        },
        {
          name: compare.name.slice(0, 18),
          color: c.secondary,
          data: [compare.openRate, compare.clickRate, compare.bounceRate || 1.2, compare.conversionRate || 4.0]
        }
      ],
      '%'
    );
  }

  function renderAbTestingPanel(campaign) {
    const ab = campaign.abTest || {};
    const vA = ab.variantA || {
      openRate: +(Math.max(25, campaign.openRate - 3.2)).toFixed(1),
      clickRate: +(Math.max(5, campaign.clickRate - 2.1)).toFixed(1),
      conversionRate: +(Math.max(1.5, (campaign.conversionRate || 4) - 0.9)).toFixed(1)
    };
    const vB = ab.variantB || {
      openRate: +(campaign.openRate + 3.5).toFixed(1),
      clickRate: +(campaign.clickRate + 2.4).toFixed(1),
      conversionRate: +(Math.max(2, (campaign.conversionRate || 4) + 1.2)).toFixed(1)
    };

    const winner = vB.clickRate >= vA.clickRate ? 'B' : 'A';
    $('#abWinnerBadge').textContent = `Winner: Variant ${winner} (96% Confidence)`;
    $('#abTestingContent').innerHTML = `
      <div class="ab-variant-card ${winner === 'A' ? 'winner' : ''}">
        <div class="ab-variant-head">
          <strong>Variant A (Control)</strong>
          ${winner === 'A' ? '<span class="pill-tag">Winner</span>' : ''}
        </div>
        <p class="muted-text">Subject: "${escapeHtml(campaign.subject)}"</p>
        <div class="ab-metrics-row">
          <div class="ab-metric-box"><span>Open Rate</span><strong>${vA.openRate}%</strong></div>
          <div class="ab-metric-box"><span>Click Rate</span><strong>${vA.clickRate}%</strong></div>
          <div class="ab-metric-box"><span>Conversion</span><strong>${vA.conversionRate}%</strong></div>
        </div>
      </div>
      <div class="ab-variant-card ${winner === 'B' ? 'winner' : ''}">
        <div class="ab-variant-head">
          <strong>Variant B (Challenger)</strong>
          ${winner === 'B' ? '<span class="pill-tag">Winner</span>' : ''}
        </div>
        <p class="muted-text">Subject: "${escapeHtml(ab.subjectB || campaign.subject + ' — Limited Access')}"</p>
        <div class="ab-metrics-row">
          <div class="ab-metric-box"><span>Open Rate</span><strong>${vB.openRate}%</strong></div>
          <div class="ab-metric-box"><span>Click Rate</span><strong>${vB.clickRate}%</strong></div>
          <div class="ab-metric-box"><span>Conversion</span><strong>${vB.conversionRate}%</strong></div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     F. Automation Workflows Module
     ------------------------------------------------------------------------ */
  function renderWorkflowsSection() {
    const q = ($('#workflowSearch')?.value || '').trim().toLowerCase();
    const statusFilter = $('#workflowStatusFilter')?.value || 'All';

    const filtered = state.workflows.filter((w) => {
      const matchQ = !q || w.name.toLowerCase().includes(q) || w.trigger.toLowerCase().includes(q);
      const matchS = statusFilter === 'All' || w.status === statusFilter;
      return matchQ && matchS;
    });

    const grid = $('#workflowsGrid');
    if (!filtered.length) {
      grid.innerHTML = '<div class="card empty-state">No automation workflows match your filter.</div>';
    } else {
      grid.innerHTML = filtered
        .map(
          (w) => `<article class="workflow-card">
            <div class="workflow-card-head">
              <div>
                <span class="mono-id">${escapeHtml(w.id)}</span>
                <h3 style="margin-top:2px;">${escapeHtml(w.name)}</h3>
              </div>
              <label class="switch" title="Enable or disable workflow">
                <input type="checkbox" data-action="toggle-wf" data-id="${w.id}" ${w.status === 'Active' ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
            </div>
            <p class="muted-text">${escapeHtml(w.description)}</p>
            <span class="trigger-pill">Trigger: ${escapeHtml(w.trigger)}</span>
            <div class="workflow-pipeline">
              ${w.steps
                .map(
                  (st, i) => `<div class="pipeline-step">
                    <span class="pipeline-step-type">${i + 1}. ${escapeHtml(st.type)}</span>
                    <span class="pipeline-step-detail">${escapeHtml(st.detail)}</span>
                  </div>`
                )
                .join('')}
            </div>
            <div class="workflow-stats">
              <span>Status: <strong class="status-badge ${statusClass(w.status)}">${escapeHtml(w.status)}</strong></span>
              <span>${formatNumber(w.enrolled)} enrolled • ${w.completionRate}% done</span>
            </div>
            <div class="table-actions">
              <button type="button" class="action-pill launch" data-action="run-wf" data-id="${w.id}">Simulate Trigger</button>
              <button type="button" class="action-pill" data-action="edit-wf" data-id="${w.id}">Edit</button>
              <button type="button" class="action-pill danger" data-action="delete-wf" data-id="${w.id}">Delete</button>
            </div>
          </article>`
        )
        .join('');
    }

    const logEl = $('#workflowExecutionLog');
    if (!state.workflowLogs.length) {
      logEl.innerHTML = '<p class="muted-text">No simulation runs recorded yet. Click "Simulate Trigger" on any workflow.</p>';
    } else {
      logEl.innerHTML = state.workflowLogs
        .map(
          (l) => `<div class="log-entry">
            <div><strong>${escapeHtml(l.workflow)}</strong> — ${escapeHtml(l.event)}</div>
            <span class="muted-text">${escapeHtml(l.time)}</span>
          </div>`
        )
        .join('');
    }
  }

  function addWorkflowStepRow(type = 'Send Email', detail = '') {
    const row = document.createElement('div');
    row.className = 'wf-step-row';
    row.innerHTML = `
      <select class="wf-step-type">
        <option value="Send Email" ${type === 'Send Email' ? 'selected' : ''}>Send Email</option>
        <option value="Wait Delay" ${type === 'Wait Delay' ? 'selected' : ''}>Wait Delay</option>
        <option value="Add Tag" ${type === 'Add Tag' ? 'selected' : ''}>Add Tag</option>
        <option value="Condition Check" ${type === 'Condition Check' ? 'selected' : ''}>Condition Check</option>
        <option value="Notify Sales" ${type === 'Notify Sales' ? 'selected' : ''}>Notify Sales</option>
      </select>
      <input type="text" class="wf-step-detail" value="${escapeHtml(detail)}" placeholder="e.g., Send Welcome Template or Wait 2 Days" required />
      <button type="button" class="action-pill danger remove-wf-step">Remove</button>
    `;
    row.querySelector('.remove-wf-step').addEventListener('click', () => row.remove());
    $('#wfStepsList').appendChild(row);
  }

  function openWorkflowModal(wfId = null) {
    $('#wfSegment').innerHTML = state.segments
      .map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`)
      .join('');
    $('#wfNameError').textContent = '';
    $('#wfStepsError').textContent = '';
    $('#wfStepsList').innerHTML = '';

    if (wfId) {
      const w = state.workflows.find((item) => item.id === wfId);
      if (!w) return;
      $('#workflowModalTitle').textContent = `Edit Workflow (${w.id})`;
      $('#wfEditId').value = w.id;
      $('#wfName').value = w.name;
      $('#wfTrigger').value = w.trigger;
      $('#wfSegment').value = w.segment;
      $('#wfStatus').value = w.status;
      $('#wfDescription').value = w.description;
      w.steps.forEach((st) => addWorkflowStepRow(st.type, st.detail));
    } else {
      $('#workflowModalTitle').textContent = 'Create Automation Workflow';
      $('#wfEditId').value = '';
      $('#workflowForm').reset();
      addWorkflowStepRow('Send Email', 'Welcome Onboarding Hero (TPL-01)');
      addWorkflowStepRow('Wait Delay', 'Wait 2 Days');
    }
    openModal('workflowModal');
  }

  /* ------------------------------------------------------------------------
     G. Landing Pages Module & Interactive Builder
     ------------------------------------------------------------------------ */
  function buildLandingPageHtml(lp, interactive = false) {
    const bulletsHtml = (lp.bullets || [])
      .filter(Boolean)
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join('');
    const fields = lp.formFields || 'Name + Email';
    const showName = fields.includes('Name');
    const showCompany = fields.includes('Company');

    return `<div class="lp-rendered">
      <span class="lp-rendered-badge" style="background:${escapeHtml(lp.accent || '#DC2626')}">${escapeHtml(lp.badge || 'FEATURED CAMPAIGN')}</span>
      <h2>${escapeHtml(lp.headline || 'Landing Page Headline')}</h2>
      <p>${escapeHtml(lp.subheadline || '')}</p>
      <ul>${bulletsHtml}</ul>
      <form class="lp-lead-form" ${interactive ? 'id="lpInteractiveLeadForm"' : 'onsubmit="return false;"'}>
        ${showName ? '<input type="text" name="leadName" placeholder="Full Name" required />' : ''}
        <input type="email" name="leadEmail" placeholder="Work Email Address" required />
        ${showCompany ? '<input type="text" name="leadCompany" placeholder="Company Name" />' : ''}
        <button type="submit" class="btn btn-primary" style="background:${escapeHtml(lp.accent || '#DC2626')}">${escapeHtml(lp.ctaText || 'Submit')}</button>
      </form>
    </div>`;
  }

  function renderLandingPagesSection() {
    const q = ($('#landingPageSearch')?.value || '').trim().toLowerCase();
    const statusFilter = $('#landingPageStatusFilter')?.value || 'All';

    const filtered = state.landingPages.filter((lp) => {
      const matchQ = !q || lp.title.toLowerCase().includes(q) || lp.slug.toLowerCase().includes(q);
      const matchS = statusFilter === 'All' || lp.status === statusFilter;
      return matchQ && matchS;
    });

    const grid = $('#landingPagesGrid');
    if (!filtered.length) {
      grid.innerHTML = '<div class="card empty-state">No landing pages match your filters.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map((lp) => {
        const camp = state.campaigns.find((c) => c.id === lp.campaignId);
        const convRate = lp.views ? ((lp.submissions / lp.views) * 100).toFixed(1) : '0.0';
        return `<article class="lp-card">
          <div class="lp-card-banner" style="background:${escapeHtml(lp.accent || '#DC2626')}">
            <small>${escapeHtml(lp.badge)}</small>
            <h3>${escapeHtml(lp.title)}</h3>
          </div>
          <div class="lp-card-body">
            <div class="template-meta-top">
              <span class="mono-id">/pages/${escapeHtml(lp.slug)}</span>
              <span class="status-badge ${statusClass(lp.status)}">${escapeHtml(lp.status)}</span>
            </div>
            <p class="muted-text">Linked Campaign: <strong>${escapeHtml(camp ? camp.name : 'General')}</strong></p>
            <div class="lp-metrics">
              <div><span>Views</span><strong>${formatNumber(lp.views)}</strong></div>
              <div><span>Leads</span><strong>${formatNumber(lp.submissions)}</strong></div>
              <div><span>Conv. Rate</span><strong>${convRate}%</strong></div>
            </div>
            <div class="table-actions" style="margin-top:auto;padding-top:6px;">
              <button type="button" class="action-pill launch" data-action="preview-lp" data-id="${lp.id}">Preview Live</button>
              <button type="button" class="action-pill" data-action="edit-lp" data-id="${lp.id}">Edit</button>
              <button type="button" class="action-pill danger" data-action="delete-lp" data-id="${lp.id}">Delete</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function updateLandingPageLivePreview() {
    const draftLp = {
      accent: $('#lpAccent').value,
      badge: $('#lpBadge').value,
      headline: $('#lpHeadline').value,
      subheadline: $('#lpSubheadline').value,
      bullets: $('#lpBullets').value.split('\n').map((s) => s.trim()).filter(Boolean),
      ctaText: $('#lpCtaText').value,
      formFields: $('#lpFormFields').value
    };
    $('#lpPreviewUrlBadge').textContent = `/pages/${slugify($('#lpSlug').value || 'preview')}`;
    $('#lpLivePreviewBox').innerHTML = buildLandingPageHtml(draftLp, false);
  }

  function openLandingPageModal(lpId = null) {
    $('#lpCampaign').innerHTML =
      '<option value="">None (Standalone)</option>' +
      state.campaigns.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
    $('#lpTitleError').textContent = '';
    $('#lpSlugError').textContent = '';
    $('#lpHeadlineError').textContent = '';

    if (lpId) {
      const lp = state.landingPages.find((item) => item.id === lpId);
      if (!lp) return;
      $('#landingPageModalTitle').textContent = `Edit Landing Page (${lp.id})`;
      $('#lpEditId').value = lp.id;
      $('#lpTitle').value = lp.title;
      $('#lpSlug').value = lp.slug;
      $('#lpCampaign').value = lp.campaignId || '';
      $('#lpStatus').value = lp.status;
      $('#lpAccent').value = lp.accent || '#DC2626';
      $('#lpBadge').value = lp.badge;
      $('#lpHeadline').value = lp.headline;
      $('#lpSubheadline').value = lp.subheadline;
      $('#lpBullets').value = (lp.bullets || []).join('\n');
      $('#lpCtaText').value = lp.ctaText;
      $('#lpFormFields').value = lp.formFields;
    } else {
      $('#landingPageModalTitle').textContent = 'Create Landing Page';
      $('#lpEditId').value = '';
      $('#landingPageForm').reset();
      $('#lpAccent').value = '#DC2626';
      $('#lpBadge').value = 'LIMITED OFFER';
      $('#lpHeadline').value = 'Automate Customer Retention in Minutes';
      $('#lpSubheadline').value = 'Launch targeted email journeys powered by real-time CRM behavior.';
      $('#lpBullets').value = 'Drag-free visual template builder\nAutomated segment triggers\nCSV and PDF executive reporting';
      $('#lpCtaText').value = 'Get Started Free';
    }
    updateLandingPageLivePreview();
    openModal('landingPageModal');
  }

  function openLandingPageStandalonePreview(lpId) {
    const lp = state.landingPages.find((item) => item.id === lpId);
    if (!lp) return;
    lp.views += 1;
    saveState();

    $('#lpModalPreviewTitle').textContent = lp.title;
    $('#lpModalPreviewUrl').textContent = `https://pages.alcottpulse.io/${lp.slug}`;
    $('#lpStandalonePreviewContainer').innerHTML = buildLandingPageHtml(lp, true);

    $('#lpInteractiveLeadForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get('leadEmail') || '').trim();
      const name = String(fd.get('leadName') || email.split('@')[0] || 'New Lead').trim();
      if (!isValidEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }
      lp.submissions += 1;
      if (!state.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
        state.subscribers.unshift({
          id: nextId('SUB', state.subscribers),
          name,
          email,
          segment: 'Newsletter',
          status: 'Subscribed',
          date: todayIso()
        });
      }
      saveState();
      addNotification(`New lead "${name}" captured via landing page "${lp.title}".`);
      showToast('Lead captured and added to Subscribers!');
      closeAllModals();
      renderLandingPagesSection();
      updateNavBadges();
    });

    openModal('landingPagePreviewModal');
  }

  /* ------------------------------------------------------------------------
     H. Reports & CSV / PDF Export Module
     ------------------------------------------------------------------------ */
  let currentReportPayload = { title: '', headers: [], rows: [] };

  function renderReportsSection() {
    const type = state.activeReport || 'campaign-performance';
    $$('.report-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.report === type));

    const c = chartColors();
    let kpis = [];
    let chartCfg = null;

    if (type === 'campaign-performance') {
      const totalSent = state.campaigns.reduce((s, x) => s + (x.sentCount || 0), 0);
      const completed = state.campaigns.filter((x) => x.status === 'Completed').length;
      const avgOpen = (state.campaigns.filter((x) => x.sentCount > 0).reduce((s, x, _, a) => s + x.openRate / a.length, 0)).toFixed(1);
      kpis = [
        { label: 'Total Campaigns', value: state.campaigns.length, delta: 'All statuses' },
        { label: 'Completed Sends', value: completed, delta: 'Delivered campaigns' },
        { label: 'Total Volume', value: formatNumber(totalSent), delta: 'Emails delivered' },
        { label: 'Avg Open Rate', value: `${avgOpen}%`, delta: 'Portfolio mean' }
      ];
      currentReportPayload = {
        title: 'Campaign Performance Report',
        headers: ['Campaign ID', 'Campaign Name', 'Type', 'Status', 'Sent Volume', 'Open Rate (%)', 'Click Rate (%)'],
        rows: state.campaigns.map((x) => [x.id, x.name, x.type, x.status, x.sentCount, x.openRate, x.clickRate])
      };
      const top = state.campaigns.filter((x) => x.sentCount > 0);
      chartCfg = {
        kind: 'bar',
        labels: top.map((x) => x.name),
        series: [
          { name: 'Open Rate %', color: c.primary, data: top.map((x) => x.openRate) },
          { name: 'Click Rate %', color: c.secondary, data: top.map((x) => x.clickRate) }
        ],
        unit: '%'
      };
    } else if (type === 'email-engagement') {
      const sent = state.campaigns.filter((x) => x.sentCount > 0);
      const totalOpens = sent.reduce((s, x) => s + Math.round((x.sentCount * x.openRate) / 100), 0);
      const totalClicks = sent.reduce((s, x) => s + Math.round((x.sentCount * x.clickRate) / 100), 0);
      const avgBounce = sent.length ? (sent.reduce((s, x) => s + (x.bounceRate || 1.2), 0) / sent.length).toFixed(1) : '0.0';
      kpis = [
        { label: 'Estimated Opens', value: formatNumber(totalOpens), delta: 'Unique & repeat' },
        { label: 'Estimated Clicks', value: formatNumber(totalClicks), delta: 'Link interactions' },
        { label: 'Avg Bounce Rate', value: `${avgBounce}%`, delta: 'Below 2.5% threshold' },
        { label: 'Templates Active', value: state.templates.length, delta: 'HTML templates' }
      ];
      currentReportPayload = {
        title: 'Email Engagement Report',
        headers: ['Campaign', 'Delivered', 'Open Rate (%)', 'Click Rate (%)', 'Bounce Rate (%)', 'Conversions (%)'],
        rows: sent.map((x) => [x.name, x.sentCount, x.openRate, x.clickRate, x.bounceRate || 1.2, x.conversionRate || 3.5])
      };
      chartCfg = {
        kind: 'bar',
        labels: sent.map((x) => x.name),
        series: [
          { name: 'Click Rate %', color: c.primary, data: sent.map((x) => x.clickRate) },
          { name: 'Conversion %', color: c.emerald, data: sent.map((x) => x.conversionRate || 3.5) }
        ],
        unit: '%'
      };
    } else if (type === 'subscriber-growth') {
      const subscribed = state.subscribers.filter((s) => s.status === 'Subscribed').length;
      const unsub = state.subscribers.filter((s) => s.status === 'Unsubscribed').length;
      const bounced = state.subscribers.filter((s) => s.status === 'Bounced').length;
      kpis = [
        { label: 'Tracked Contacts', value: state.subscribers.length, delta: 'CRM directory' },
        { label: 'Active Subscribed', value: subscribed, delta: 'Opted-in contacts' },
        { label: 'Segments', value: state.segments.length, delta: 'Audience cohorts' },
        { label: 'Unsub / Bounced', value: unsub + bounced, delta: 'Suppressed list' }
      ];
      currentReportPayload = {
        title: 'Subscriber Growth Report',
        headers: ['Month', 'Cumulative Subscribers', 'Net New Additions', 'Growth Velocity'],
        rows: state.growthSeries12M.map((m) => [m.month + ' 2026', m.total, m.added, `+${((m.added / m.total) * 100).toFixed(1)}%`])
      };
      chartCfg = {
        kind: 'line',
        labels: state.growthSeries12M.map((m) => m.month),
        values: state.growthSeries12M.map((m) => m.total),
        subValues: state.growthSeries12M.map((m) => m.added)
      };
    } else {
      // ROI Analysis
      const totalSpend = state.campaigns.reduce((s, x) => s + Number(x.budget || 0), 0);
      const totalRev = state.campaigns.reduce((s, x) => s + Number(x.revenue || 0), 0);
      const netProfit = totalRev - totalSpend;
      const roiPct = totalSpend > 0 ? (((totalRev - totalSpend) / totalSpend) * 100).toFixed(0) : '0';
      kpis = [
        { label: 'Campaign Spend', value: formatCurrency(totalSpend), delta: 'Total allocated budget' },
        { label: 'Attributed Revenue', value: formatCurrency(totalRev), delta: 'Tracked conversions' },
        { label: 'Net Profit', value: formatCurrency(netProfit), delta: 'Revenue minus spend' },
        { label: 'Portfolio ROI', value: `${roiPct}%`, delta: 'Return on investment' }
      ];
      currentReportPayload = {
        title: 'Marketing ROI Analysis Report',
        headers: ['Campaign', 'Status', 'Budget ($)', 'Revenue ($)', 'Net Return ($)', 'ROI (%)'],
        rows: state.campaigns.map((x) => {
          const b = Number(x.budget || 0);
          const r = Number(x.revenue || 0);
          const roi = b > 0 ? (((r - b) / b) * 100).toFixed(1) + '%' : '0%';
          return [x.name, x.status, b, r, r - b, roi];
        })
      };
      const roiCamps = state.campaigns.filter((x) => x.revenue > 0);
      chartCfg = {
        kind: 'bar',
        labels: roiCamps.map((x) => x.name),
        series: [
          { name: 'Budget ($)', color: c.slate, data: roiCamps.map((x) => x.budget || 0) },
          { name: 'Revenue ($)', color: c.primary, data: roiCamps.map((x) => x.revenue || 0) }
        ],
        unit: '$'
      };
    }

    $('#reportSummaryKpis').innerHTML = kpis
      .map(
        (k) => `<div class="kpi-card">
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-value">${k.value}</div>
          <div class="kpi-delta neutral">${k.delta}</div>
        </div>`
      )
      .join('');

    $('#reportChartTitle').textContent = currentReportPayload.title;
    $('#reportTableTitle').textContent = `${currentReportPayload.title} — Data Breakdown`;
    $('#reportTableMeta').textContent = `Generated on ${todayIso()} • ${currentReportPayload.rows.length} rows`;

    $('#reportTableHead').innerHTML = `<tr>${currentReportPayload.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`;
    $('#reportTableBody').innerHTML = currentReportPayload.rows
      .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
      .join('');

    if (chartCfg.kind === 'line') {
      drawAreaLineChart('reportChart', chartCfg.labels, chartCfg.values, chartCfg.subValues, null);
    } else {
      drawGroupedBarChart('reportChart', chartCfg.labels, chartCfg.series, chartCfg.unit);
    }
  }

  function exportReportPdf() {
    const user = getCurrentUser();
    const container = $('#printReportContainer');
    container.innerHTML = `
      <div class="print-header">
        <h1>AlcottPulse CRM — ${escapeHtml(currentReportPayload.title)}</h1>
        <p>Generated by ${escapeHtml(user.name)} (${escapeHtml(user.company)}) on ${todayIso()} • Project WD-CRM-005</p>
      </div>
      <table class="print-table">
        <thead><tr>${currentReportPayload.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>${currentReportPayload.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    `;
    window.print();
  }

  /* ------------------------------------------------------------------------
     I. User Profile & Account Management
     ------------------------------------------------------------------------ */
  function renderCurrentUser() {
    const u = getCurrentUser();
    const initials = getInitials(u.name);
    $('#topbarAvatar').textContent = initials;
    $('#topbarUserName').textContent = u.name;
    $('#topbarUserRole').textContent = u.role;
  }

  function renderProfileSection() {
    const u = getCurrentUser();
    $('#profileAvatarLg').textContent = getInitials(u.name);
    $('#profileDisplayName').textContent = u.name;
    $('#profileDisplayRole').textContent = `${u.role} • ${u.company}`;
    $('#profileDisplayEmail').textContent = u.email;
    $('#profileMemberSince').textContent = u.memberSince || '2026-01-15';
    $('#profileAccountCount').textContent = state.users.length;

    $('#profName').value = u.name;
    $('#profEmail').value = u.email;
    $('#profRole').value = u.role;
    $('#profCompany').value = u.company;
    $('#profPhone').value = u.phone || '';
    $('#profTimezone').value = u.timezone || 'UTC+05:30 (IST)';
    $('#profBio').value = u.bio || '';
    $('#profDigestToggle').checked = Boolean(u.digest);
    $('#profDarkModeToggle').checked = state.theme === 'dark';
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindAppEvents() {
    // Sidebar & navigation
    $$('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.section));
    });
    $$('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => {
        $('#userDropdown')?.classList.add('hidden');
        navigateTo(el.dataset.goto);
      });
    });

    $('#menuToggle')?.addEventListener('click', () => {
      $('#sidebar').classList.add('open');
      $('#sidebarOverlay').classList.add('active');
    });
    $('#closeSidebarBtn')?.addEventListener('click', closeMobileSidebar);
    $('#sidebarOverlay')?.addEventListener('click', closeMobileSidebar);

    // Theme toggle
    $('#themeToggleBtn')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Dropdowns
    $('#notifBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      $('#userDropdown').classList.add('hidden');
      $('#notifDropdown').classList.toggle('hidden');
    });
    $('#topbarUserBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      $('#notifDropdown').classList.add('hidden');
      $('#userDropdown').classList.toggle('hidden');
    });
    document.addEventListener('click', () => {
      $('#notifDropdown')?.classList.add('hidden');
      $('#userDropdown')?.classList.add('hidden');
    });
    $('#clearNotifsBtn')?.addEventListener('click', () => {
      state.notifications = [];
      saveState();
      renderNotifications();
    });

    // Global Quick Search
    $('#globalSearchInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = e.target.value.trim();
        if (!val) return;
        if (val.includes('@')) {
          navigateTo('subscribers');
          $('#subscriberSearch').value = val;
          renderSubscribersSection();
        } else {
          navigateTo('campaigns');
          $('#campaignSearch').value = val;
          renderCampaignsTable();
        }
      }
    });

    // Logout & Reset Demo
    $('#sidebarLogoutBtn')?.addEventListener('click', () => logoutUser('login'));
    $('#topbarLogoutBtn')?.addEventListener('click', () => logoutUser('login'));
    $('#profileLogoutBtn')?.addEventListener('click', () => logoutUser('login'));
    $('#switchAuthViewBtn')?.addEventListener('click', () => logoutUser('login'));
    $('#profileOpenLoginBtn')?.addEventListener('click', () => logoutUser('login'));
    $('#profileOpenRegisterBtn')?.addEventListener('click', () => logoutUser('register'));

    $('#resetDemoBtn')?.addEventListener('click', () => {
      openConfirmModal(
        'Reset Demo Data',
        'Restore all sample campaigns, templates, subscribers, workflows, and landing pages to their initial state?',
        () => {
          state = createDefaultState();
          saveState();
          applyTheme('light');
          renderCurrentUser();
          navigateTo('dashboard');
          showToast('Demo dataset restored successfully.');
        }
      );
    });

    // Modal close handlers
    $$('.modal-close').forEach((btn) => btn.addEventListener('click', closeAllModals));
    $('#modalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeAllModals();
    });
    $('#confirmOkBtn')?.addEventListener('click', () => {
      const fn = confirmCallback;
      closeAllModals();
      if (typeof fn === 'function') fn();
    });

    // Dashboard controls
    $$('#growthRangeControl .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#growthRangeControl .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.growthRange = Number(btn.dataset.range);
        renderDashboardCharts();
      });
    });
    $('#dashQuickCampaign')?.addEventListener('click', () => openCampaignModal());
    $('#topbarCreateCampaignBtn')?.addEventListener('click', () => openCampaignModal());
    $('#dashQuickTemplate')?.addEventListener('click', () => openTemplateModal());
    $('#dashQuickWorkflow')?.addEventListener('click', () => openWorkflowModal());

    // Campaigns CRUD & Filters
    $('#createCampaignBtn')?.addEventListener('click', () => openCampaignModal());
    $('#campaignSearch')?.addEventListener('input', renderCampaignsTable);
    $('#campaignStatusFilter')?.addEventListener('change', renderCampaignsTable);
    $('#campaignTypeFilter')?.addEventListener('change', renderCampaignsTable);
    $('#campAbEnabled')?.addEventListener('change', (e) => {
      $('#campAbFields').classList.toggle('hidden', !e.target.checked);
    });
    $('#campTemplate')?.addEventListener('change', (e) => {
      const tpl = state.templates.find((t) => t.id === e.target.value);
      if (tpl && !$('#campSubject').value.trim()) {
        $('#campSubject').value = tpl.subject;
      }
    });

    $('#campaignForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#campName').value.trim();
      const sentDate = $('#campSentDate').value;
      const subject = $('#campSubject').value.trim();
      $('#campNameError').textContent = '';
      $('#campSentDateError').textContent = '';
      $('#campSubjectError').textContent = '';

      let ok = true;
      if (name.length < 3) {
        $('#campNameError').textContent = 'Campaign name must be at least 3 characters.';
        ok = false;
      }
      if (!sentDate) {
        $('#campSentDateError').textContent = 'Please select a date.';
        ok = false;
      }
      if (subject.length < 3) {
        $('#campSubjectError').textContent = 'Subject line is required.';
        ok = false;
      }
      if (!ok) return;

      const editId = $('#campEditId').value;
      const status = $('#campStatus').value;
      const openRate = parseFloat($('#campOpenRate').value) || 0;
      const clickRate = parseFloat($('#campClickRate').value) || 0;
      const abEnabled = $('#campAbEnabled').checked;
      const subjectB = $('#campSubjectB').value.trim();

      if (editId) {
        const idx = state.campaigns.findIndex((c) => c.id === editId);
        if (idx !== -1) {
          const prev = state.campaigns[idx];
          state.campaigns[idx] = {
            ...prev,
            name,
            type: $('#campType').value,
            status,
            audience: $('#campAudience').value,
            sentDate,
            templateId: $('#campTemplate').value,
            budget: Number($('#campBudget').value) || 0,
            subject,
            openRate,
            clickRate,
            sentCount: status === 'Completed' && prev.sentCount === 0 ? 1800 : prev.sentCount,
            abTest: { ...prev.abTest, enabled: abEnabled, subjectB }
          };
        }
        showToast(`Updated campaign "${name}".`);
      } else {
        const newCamp = {
          id: nextId('CMP', state.campaigns),
          name,
          type: $('#campType').value,
          status,
          audience: $('#campAudience').value,
          sentDate,
          templateId: $('#campTemplate').value,
          subject,
          openRate,
          clickRate,
          bounceRate: status === 'Completed' ? 1.4 : 0,
          conversionRate: status === 'Completed' ? 4.2 : 0,
          sentCount: status === 'Completed' || status === 'In Progress' ? 1850 : 0,
          budget: Number($('#campBudget').value) || 1000,
          revenue: status === 'Completed' ? 6200 : 0,
          abTest: { enabled: abEnabled, subjectB }
        };
        state.campaigns.unshift(newCamp);
        addNotification(`Created campaign "${name}" (${status}).`);
        showToast(`Campaign "${name}" created.`);
      }

      saveState();
      closeAllModals();
      updateNavBadges();
      renderSection(state.activeSection);
    });

    $('#campaignsTableBody')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'edit-camp') openCampaignModal(id);
      if (action === 'launch-camp') launchCampaign(id);
      if (action === 'delete-camp') {
        const c = state.campaigns.find((item) => item.id === id);
        openConfirmModal('Delete Campaign', `Delete "${c?.name}" (${id})? This cannot be undone.`, () => {
          state.campaigns = state.campaigns.filter((item) => item.id !== id);
          saveState();
          updateNavBadges();
          renderCampaignsTable();
          showToast('Campaign deleted.', 'warning');
        });
      }
    });

    // Templates CRUD & Preview
    $('#createTemplateBtn')?.addEventListener('click', () => openTemplateModal());
    $('#templateSearch')?.addEventListener('input', renderTemplatesGrid);
    $('#templateCategoryFilter')?.addEventListener('change', renderTemplatesGrid);
    ['tplSubject', 'tplPreviewText', 'tplHtml'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateTemplateLivePreview);
    });

    $$('.token-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const area = $('#tplHtml');
        const token = chip.dataset.token;
        const start = area.selectionStart || area.value.length;
        area.value = area.value.slice(0, start) + token + area.value.slice(area.selectionEnd || start);
        updateTemplateLivePreview();
      });
    });

    $$('#tplDeviceToggle .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#tplDeviceToggle .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const vp = $('#tplPreviewViewport');
        vp.classList.toggle('mobile', btn.dataset.device === 'mobile');
        vp.classList.toggle('desktop', btn.dataset.device === 'desktop');
      });
    });

    $('#sendTestEmailBtn')?.addEventListener('click', () => {
      const target = $('#tplTestEmailInput').value.trim();
      if (!isValidEmail(target)) {
        showToast('Enter a valid recipient email for the test send.', 'error');
        return;
      }
      addNotification(`Test email "${$('#tplSubject').value}" dispatched to ${target}.`);
      showToast(`Test email sent to ${target}!`);
    });

    $('#templateForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#tplName').value.trim();
      const subject = $('#tplSubject').value.trim();
      const html = $('#tplHtml').value.trim();
      $('#tplNameError').textContent = '';
      $('#tplSubjectError').textContent = '';
      $('#tplHtmlError').textContent = '';

      let ok = true;
      if (name.length < 2) {
        $('#tplNameError').textContent = 'Template name is required.';
        ok = false;
      }
      if (subject.length < 3) {
        $('#tplSubjectError').textContent = 'Email subject is required.';
        ok = false;
      }
      if (html.length < 10) {
        $('#tplHtmlError').textContent = 'HTML content cannot be empty.';
        ok = false;
      }
      if (!ok) return;

      const editId = $('#tplEditId').value;
      const payload = {
        name,
        category: $('#tplCategory').value,
        subject,
        previewText: $('#tplPreviewText').value.trim(),
        html,
        updatedAt: todayIso()
      };

      if (editId) {
        const idx = state.templates.findIndex((t) => t.id === editId);
        if (idx !== -1) state.templates[idx] = { ...state.templates[idx], ...payload };
        showToast(`Template "${name}" updated.`);
      } else {
        state.templates.unshift({ id: nextId('TPL', state.templates), ...payload });
        showToast(`Template "${name}" saved.`);
      }
      saveState();
      closeAllModals();
      renderTemplatesGrid();
    });

    $('#templatesGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'edit-tpl') openTemplateModal(id);
      if (action === 'dup-tpl') {
        const t = state.templates.find((item) => item.id === id);
        if (!t) return;
        state.templates.unshift({ ...t, id: nextId('TPL', state.templates), name: `${t.name} (Copy)`, updatedAt: todayIso() });
        saveState();
        renderTemplatesGrid();
        showToast('Template duplicated.');
      }
      if (action === 'delete-tpl') {
        const t = state.templates.find((item) => item.id === id);
        openConfirmModal('Delete Template', `Delete "${t?.name}"?`, () => {
          state.templates = state.templates.filter((item) => item.id !== id);
          saveState();
          renderTemplatesGrid();
          showToast('Template deleted.', 'warning');
        });
      }
    });

    // Subscribers & Segmentation
    $('#segmentPills')?.addEventListener('click', (e) => {
      const pill = e.target.closest('.segment-pill');
      if (!pill) return;
      activeSegmentFilter = pill.dataset.seg;
      renderSubscribersSection();
    });
    $('#subscriberSearch')?.addEventListener('input', renderSubscribersSection);
    $('#subscriberStatusFilter')?.addEventListener('change', renderSubscribersSection);
    $('#addSubscriberBtn')?.addEventListener('click', () => openSubscriberModal());

    $('#subscriberForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#subName').value.trim();
      const email = $('#subEmail').value.trim();
      const date = $('#subDate').value;
      const editId = $('#subEditId').value;

      $('#subNameError').textContent = '';
      $('#subEmailError').textContent = '';
      $('#subDateError').textContent = '';

      let ok = true;
      if (name.length < 2) {
        $('#subNameError').textContent = 'Enter subscriber full name.';
        ok = false;
      }
      if (!isValidEmail(email)) {
        $('#subEmailError').textContent = 'Enter a valid email address.';
        ok = false;
      } else if (state.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase() && s.id !== editId)) {
        $('#subEmailError').textContent = 'A subscriber with this email already exists.';
        ok = false;
      }
      if (!date) {
        $('#subDateError').textContent = 'Subscription date is required.';
        ok = false;
      }
      if (!ok) return;

      const payload = {
        name,
        email,
        segment: $('#subSegment').value,
        status: $('#subStatus').value,
        date
      };

      if (editId) {
        const idx = state.subscribers.findIndex((s) => s.id === editId);
        if (idx !== -1) state.subscribers[idx] = { ...state.subscribers[idx], ...payload };
        showToast('Subscriber updated.');
      } else {
        state.subscribers.unshift({ id: nextId('SUB', state.subscribers), ...payload });
        showToast(`Added ${name} to ${payload.segment}.`);
      }

      saveState();
      closeAllModals();
      updateNavBadges();
      renderSubscribersSection();
    });

    $('#subscribersTableBody')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'edit-sub') openSubscriberModal(id);
      if (action === 'delete-sub') {
        const s = state.subscribers.find((item) => item.id === id);
        openConfirmModal('Delete Subscriber', `Remove ${s?.name} (${s?.email}) from subscribers?`, () => {
          state.subscribers = state.subscribers.filter((item) => item.id !== id);
          saveState();
          updateNavBadges();
          renderSubscribersSection();
          showToast('Subscriber removed.', 'warning');
        });
      }
    });

    $('#addSegmentBtn')?.addEventListener('click', () => {
      $('#segmentNameInput').value = '';
      $('#segmentNameError').textContent = '';
      openModal('segmentModal');
    });

    $('#segmentForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const seg = $('#segmentNameInput').value.trim();
      $('#segmentNameError').textContent = '';
      if (seg.length < 2) {
        $('#segmentNameError').textContent = 'Segment name must be at least 2 characters.';
        return;
      }
      if (state.segments.some((s) => s.toLowerCase() === seg.toLowerCase())) {
        $('#segmentNameError').textContent = 'This segment already exists.';
        return;
      }
      state.segments.push(seg);
      saveState();
      closeAllModals();
      renderSubscribersSection();
      showToast(`Created segment "${seg}".`);
    });

    $('#exportSubscribersCsvBtn')?.addEventListener('click', () => {
      exportCsv(
        'alcottpulse-subscribers.csv',
        ['Subscriber ID', 'Name', 'Email', 'Segment', 'Status', 'Subscription Date'],
        state.subscribers.map((s) => [s.id, s.name, s.email, s.segment, s.status, s.date])
      );
    });

    $('#importSubscribersBtn')?.addEventListener('click', () => {
      $('#importError').textContent = '';
      $('#importRawText').value = '';
      $('#importFileInput').value = '';
      openModal('importModal');
    });

    $('#importFileInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        $('#importRawText').value = String(reader.result || '');
      };
      reader.readAsText(file);
    });

    $('#importForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = $('#importRawText').value.trim();
      $('#importError').textContent = '';
      if (!raw) {
        $('#importError').textContent = 'Please upload a CSV/JSON file or paste rows.';
        return;
      }

      let imported = 0;
      try {
        if (raw.startsWith('[') || raw.startsWith('{')) {
          const parsed = JSON.parse(raw);
          const list = Array.isArray(parsed) ? parsed : [parsed];
          list.forEach((item) => {
            if (isValidEmail(item.email) && !state.subscribers.some((s) => s.email.toLowerCase() === item.email.toLowerCase())) {
              state.subscribers.unshift({
                id: nextId('SUB', state.subscribers),
                name: item.name || item.email.split('@')[0],
                email: item.email.trim(),
                segment: state.segments.includes(item.segment) ? item.segment : 'Newsletter',
                status: item.status || 'Subscribed',
                date: item.date || todayIso()
              });
              imported++;
            }
          });
        } else {
          const lines = raw.split(/\r?\n/).filter((l) => l.trim());
          lines.forEach((line, idx) => {
            const parts = line.split(',').map((p) => p.trim().replace(/^"|"$/g, ''));
            if (idx === 0 && parts[1]?.toLowerCase() === 'email') return;
            const [name, email, segment, status] = parts;
            if (isValidEmail(email) && !state.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
              state.subscribers.unshift({
                id: nextId('SUB', state.subscribers),
                name: name || email.split('@')[0],
                email,
                segment: state.segments.includes(segment) ? segment : 'Newsletter',
                status: ['Subscribed', 'Pending', 'Unsubscribed', 'Bounced'].includes(status) ? status : 'Subscribed',
                date: todayIso()
              });
              imported++;
            }
          });
        }
      } catch (err) {
        $('#importError').textContent = 'Could not parse file content. Verify valid CSV or JSON.';
        return;
      }

      if (imported === 0) {
        $('#importError').textContent = 'No new valid subscribers found (duplicates or invalid emails skipped).';
        return;
      }

      saveState();
      closeAllModals();
      updateNavBadges();
      renderSubscribersSection();
      showToast(`Imported ${imported} new subscriber(s).`);
    });

    // Analytics & A/B Simulator
    $('#analyticsCampaignSelect')?.addEventListener('change', renderAnalyticsSection);
    $('#analyticsCompareSelect')?.addEventListener('change', renderAnalyticsCharts);
    $('#runAbSimulationBtn')?.addEventListener('click', () => {
      const c = state.campaigns.find((item) => item.id === $('#analyticsCampaignSelect')?.value);
      if (!c) return;
      c.abTest = {
        enabled: true,
        subjectB: c.abTest?.subjectB || `${c.subject} [Optimized CTA]`,
        variantA: {
          openRate: +(36 + Math.random() * 14).toFixed(1),
          clickRate: +(9 + Math.random() * 8).toFixed(1),
          conversionRate: +(3 + Math.random() * 3).toFixed(1)
        },
        variantB: {
          openRate: +(42 + Math.random() * 16).toFixed(1),
          clickRate: +(12 + Math.random() * 10).toFixed(1),
          conversionRate: +(4.5 + Math.random() * 4.5).toFixed(1)
        }
      };
      saveState();
      renderAbTestingPanel(c);
      showToast(`Simulated fresh A/B split test for "${c.name}".`);
    });

    // Workflows
    $('#createWorkflowBtn')?.addEventListener('click', () => openWorkflowModal());
    $('#workflowSearch')?.addEventListener('input', renderWorkflowsSection);
    $('#workflowStatusFilter')?.addEventListener('change', renderWorkflowsSection);
    $('#addWorkflowStepBtn')?.addEventListener('click', () => addWorkflowStepRow('Send Email', ''));
    $('#clearWorkflowLogsBtn')?.addEventListener('click', () => {
      state.workflowLogs = [];
      saveState();
      renderWorkflowsSection();
    });

    $('#workflowForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#wfName').value.trim();
      $('#wfNameError').textContent = '';
      $('#wfStepsError').textContent = '';

      const stepRows = $$('#wfStepsList .wf-step-row');
      const steps = stepRows
        .map((r) => ({
          type: r.querySelector('.wf-step-type').value,
          detail: r.querySelector('.wf-step-detail').value.trim()
        }))
        .filter((s) => s.detail.length > 0);

      let ok = true;
      if (name.length < 3) {
        $('#wfNameError').textContent = 'Workflow name must be at least 3 characters.';
        ok = false;
      }
      if (!steps.length) {
        $('#wfStepsError').textContent = 'Add at least one action step with details.';
        ok = false;
      }
      if (!ok) return;

      const editId = $('#wfEditId').value;
      const payload = {
        name,
        trigger: $('#wfTrigger').value,
        segment: $('#wfSegment').value,
        status: $('#wfStatus').value,
        description: $('#wfDescription').value.trim() || `Automated sequence for ${$('#wfSegment').value}`,
        steps
      };

      if (editId) {
        const idx = state.workflows.findIndex((w) => w.id === editId);
        if (idx !== -1) state.workflows[idx] = { ...state.workflows[idx], ...payload };
        showToast(`Workflow "${name}" updated.`);
      } else {
        state.workflows.unshift({
          id: nextId('WF', state.workflows),
          enrolled: 0,
          completionRate: 0,
          ...payload
        });
        showToast(`Workflow "${name}" created.`);
      }

      saveState();
      closeAllModals();
      renderWorkflowsSection();
    });

    $('#workflowsGrid')?.addEventListener('change', (e) => {
      const toggle = e.target.closest('input[data-action="toggle-wf"]');
      if (!toggle) return;
      const w = state.workflows.find((item) => item.id === toggle.dataset.id);
      if (!w) return;
      w.status = toggle.checked ? 'Active' : 'Paused';
      saveState();
      renderWorkflowsSection();
      showToast(`${w.name} is now ${w.status}.`);
    });

    $('#workflowsGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      const w = state.workflows.find((item) => item.id === id);
      if (!w) return;

      if (action === 'run-wf') {
        if (w.status !== 'Active') {
          showToast('Enable this workflow first before simulating execution.', 'warning');
          return;
        }
        w.enrolled += 12;
        w.completionRate = Math.min(98, (w.completionRate || 60) + 2);
        state.workflowLogs.unshift({
          id: 'LOG-' + Date.now(),
          workflow: w.name,
          event: `Simulated "${w.trigger}" -> executed ${w.steps.length} actions for 12 ${w.segment} contacts`,
          time: 'Just now'
        });
        saveState();
        addNotification(`Workflow "${w.name}" executed 12 simulated runs.`);
        renderWorkflowsSection();
        showToast(`Simulated "${w.name}" execution!`);
      }
      if (action === 'edit-wf') openWorkflowModal(id);
      if (action === 'delete-wf') {
        openConfirmModal('Delete Workflow', `Delete automation workflow "${w.name}"?`, () => {
          state.workflows = state.workflows.filter((item) => item.id !== id);
          saveState();
          renderWorkflowsSection();
          showToast('Workflow deleted.', 'warning');
        });
      }
    });

    // Landing Pages
    $('#createLandingPageBtn')?.addEventListener('click', () => openLandingPageModal());
    $('#landingPageSearch')?.addEventListener('input', renderLandingPagesSection);
    $('#landingPageStatusFilter')?.addEventListener('change', renderLandingPagesSection);
    ['lpTitle', 'lpSlug', 'lpAccent', 'lpBadge', 'lpHeadline', 'lpSubheadline', 'lpBullets', 'lpCtaText', 'lpFormFields'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => {
        if (id === 'lpTitle' && !$('#lpEditId').value) {
          $('#lpSlug').value = slugify($('#lpTitle').value);
        }
        updateLandingPageLivePreview();
      });
    });

    $('#landingPageForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#lpTitle').value.trim();
      const slug = slugify($('#lpSlug').value.trim() || title);
      const headline = $('#lpHeadline').value.trim();
      $('#lpTitleError').textContent = '';
      $('#lpSlugError').textContent = '';
      $('#lpHeadlineError').textContent = '';

      let ok = true;
      if (title.length < 3) {
        $('#lpTitleError').textContent = 'Page name is required.';
        ok = false;
      }
      if (!slug) {
        $('#lpSlugError').textContent = 'Valid URL slug is required.';
        ok = false;
      }
      if (headline.length < 4) {
        $('#lpHeadlineError').textContent = 'Hero headline is required.';
        ok = false;
      }
      if (!ok) return;

      const editId = $('#lpEditId').value;
      const payload = {
        title,
        slug,
        campaignId: $('#lpCampaign').value,
        status: $('#lpStatus').value,
        accent: $('#lpAccent').value,
        badge: $('#lpBadge').value.trim(),
        headline,
        subheadline: $('#lpSubheadline').value.trim(),
        bullets: $('#lpBullets').value.split('\n').map((s) => s.trim()).filter(Boolean),
        ctaText: $('#lpCtaText').value.trim() || 'Submit',
        formFields: $('#lpFormFields').value
      };

      if (editId) {
        const idx = state.landingPages.findIndex((p) => p.id === editId);
        if (idx !== -1) state.landingPages[idx] = { ...state.landingPages[idx], ...payload };
        showToast(`Landing page "${title}" updated.`);
      } else {
        state.landingPages.unshift({
          id: nextId('LP', state.landingPages),
          views: 120,
          submissions: 18,
          ...payload
        });
        showToast(`Landing page "${title}" created.`);
      }
      saveState();
      closeAllModals();
      renderLandingPagesSection();
    });

    $('#landingPagesGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'preview-lp') openLandingPageStandalonePreview(id);
      if (action === 'edit-lp') openLandingPageModal(id);
      if (action === 'delete-lp') {
        const lp = state.landingPages.find((item) => item.id === id);
        openConfirmModal('Delete Landing Page', `Delete "${lp?.title}"?`, () => {
          state.landingPages = state.landingPages.filter((item) => item.id !== id);
          saveState();
          renderLandingPagesSection();
          showToast('Landing page deleted.', 'warning');
        });
      }
    });

    // Reports
    $$('#reportTabs .report-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeReport = tab.dataset.report;
        saveState();
        renderReportsSection();
      });
    });
    $('#exportReportCsvBtn')?.addEventListener('click', () => {
      exportCsv(`${slugify(currentReportPayload.title)}.csv`, currentReportPayload.headers, currentReportPayload.rows);
    });
    $('#exportReportPdfBtn')?.addEventListener('click', exportReportPdf);

    // Profile Form
    $('#profDarkModeToggle')?.addEventListener('change', (e) => {
      applyTheme(e.target.checked ? 'dark' : 'light');
    });

    $('#profileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#profName').value.trim();
      const email = $('#profEmail').value.trim();
      $('#profNameError').textContent = '';
      $('#profEmailError').textContent = '';

      let ok = true;
      if (name.length < 2) {
        $('#profNameError').textContent = 'Full name is required.';
        ok = false;
      }
      if (!isValidEmail(email)) {
        $('#profEmailError').textContent = 'Enter a valid email address.';
        ok = false;
      }
      if (!ok) return;

      const u = getCurrentUser();
      u.name = name;
      u.email = email;
      u.role = $('#profRole').value.trim() || u.role;
      u.company = $('#profCompany').value.trim() || u.company;
      u.phone = $('#profPhone').value.trim();
      u.timezone = $('#profTimezone').value;
      u.bio = $('#profBio').value.trim();
      u.digest = $('#profDigestToggle').checked;

      saveState();
      renderCurrentUser();
      renderProfileSection();
      showToast('Profile settings saved.');
    });

    // Responsive Chart Resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(redrawVisibleCharts, 140);
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme || 'light');
    bindAuthEvents();
    bindAppEvents();
    bindChartTooltips();
    renderNotifications();
    syncAuthVisibility();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
