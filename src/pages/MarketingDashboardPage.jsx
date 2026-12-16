import React, { useState } from 'react';
import SeoHead from '../components/seo/SeoHead';
import { getLocalMarketingEvents } from '../utils/analytics';

const MANUAL_METRICS_KEY = 'ss_manual_monthly_metrics_v1';

const DEFAULT_MANUAL_METRICS = {
  month: '',
  organicClicks: '',
  searchImpressions: '',
  avgPosition: '',
  organicVisitors: '',
  adSpend: '',
  adLeads: '',
};

const CHECKLIST_ITEMS = [
  { task: 'Technical SEO (sitemap.xml, robots.txt, 120 pre-rendered routes, canonicals)', status: 'Completed' },
  { task: 'On-Page SEO (live siteUrl, local Palani water keywords, title & meta tags)', status: 'Completed' },
  { task: 'GA4 / GTM Conversion Event Utility (whatsapp_click, phone_click, enquiry_submit)', status: 'Completed' },
  { task: 'Internal Marketing Dashboard (/marketing-dashboard/)', status: 'Completed' },
  { task: 'Keyword Mapping & 30-Day Content / Social Media Calendar', status: 'Completed' },
  { task: 'Google Ads Campaign Structure & Ad Copy (ready for approval)', status: 'Partially Completed' },
  { task: 'Google Search Console Verification & Sitemap Submission', status: 'Pending' },
  { task: 'GA4 / GTM Container ID Installation', status: 'Pending' },
  { task: 'Google Business Profile Optimisation & Local Citations', status: 'Pending' },
];

export default function MarketingDashboardPage() {
  const [events] = useState(() => getLocalMarketingEvents());
  const [metrics, setMetrics] = useState(() => {
    try {
      const saved = window.localStorage.getItem(MANUAL_METRICS_KEY);
      return saved ? { ...DEFAULT_MANUAL_METRICS, ...JSON.parse(saved) } : DEFAULT_MANUAL_METRICS;
    } catch {
      return DEFAULT_MANUAL_METRICS;
    }
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const handleChange = (field, value) => {
    setMetrics((prev) => ({ ...prev, [field]: value }));
    setSavedNotice(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(MANUAL_METRICS_KEY, JSON.stringify(metrics));
      setSavedNotice(true);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      <SeoHead
        title="Marketing Dashboard | SS Water Supply & Eco Products"
        description="Internal SEO and digital marketing tracking dashboard."
        canonicalPath="/marketing-dashboard/"
        noindex={true}
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-block rounded-full bg-cobalt/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cobalt">
            Internal Only · Noindex
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-ink-light sm:text-4xl">
            SEO &amp; Digital Marketing Dashboard
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Tracks real browser conversion events and provides a manual monthly log for Google Search Console, GA4, and Google Ads until API credentials are connected.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="mb-4 font-display text-xl font-semibold text-ink-light">
            Local Browser Conversion Events (GA4 / GTM Ready)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'WhatsApp Clicks', value: events.whatsapp_click },
              { label: 'Phone Call Clicks', value: events.phone_click },
              { label: 'Enquiry Submissions', value: events.enquiry_submit },
              { label: 'Catalogue Requests', value: events.catalogue_request },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-wider text-ink-muted">{item.label}</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink-light">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-10 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-2 font-display text-xl font-semibold text-ink-light">
            Manual Monthly SEO &amp; Ads Log
          </h2>
          <p className="mb-5 text-xs text-ink-muted">
            Enter verified numbers from Google Search Console, GA4, and Google Ads. No sample data is shown.
          </p>
          <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { key: 'month', label: 'Month (e.g. Dec 2026)', placeholder: 'Dec 2026' },
              { key: 'organicClicks', label: 'Organic Clicks (GSC)', placeholder: '0' },
              { key: 'searchImpressions', label: 'Search Impressions (GSC)', placeholder: '0' },
              { key: 'avgPosition', label: 'Avg Ranking Position (GSC)', placeholder: '0.0' },
              { key: 'organicVisitors', label: 'Organic Visitors (GA4)', placeholder: '0' },
              { key: 'adSpend', label: 'Google Ads Spend (INR)', placeholder: '0' },
              { key: 'adLeads', label: 'Google Ads Leads', placeholder: '0' },
            ].map((field) => (
              <label key={field.key} className="block">
                <span className="mb-1 block text-xs text-ink-muted">{field.label}</span>
                <input
                  type="text"
                  value={metrics[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-white/15 bg-obsidian px-3 py-2 text-sm text-ink-light focus:border-cobalt focus:outline-none"
                />
              </label>
            ))}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-cobalt px-4 py-2 text-sm font-semibold text-white transition hover:bg-cobalt/90"
              >
                Save Monthly Log
              </button>
            </div>
          </form>
          {savedNotice && (
            <p className="mt-3 text-xs text-emerald-400">Saved to this browser&apos;s local storage.</p>
          )}
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-4 font-display text-xl font-semibold text-ink-light">
            Digital Marketing Implementation Status
          </h2>
          <div className="space-y-3">
            {CHECKLIST_ITEMS.map((item) => (
              <div
                key={item.task}
                className="flex flex-col justify-between gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center"
              >
                <span className="text-sm text-ink-light">{item.task}</span>
                <span
                  className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                    item.status === 'Completed'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : item.status === 'Partially Completed'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-white/10 text-ink-muted'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
