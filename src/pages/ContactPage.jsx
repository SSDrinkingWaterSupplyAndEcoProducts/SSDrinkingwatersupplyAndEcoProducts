import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import {
  buildWhatsAppUrl,
  businessConfig,
  hasConfirmedPhone,
  hasConfirmedWhatsApp,
} from '../config/businessConfig';
import { allProducts } from '../data/products';
import { eventServices } from '../data/eventServices';
import { IconArrowRight, IconMapPin, IconPhone } from '../components/ui/Icons';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'all';
  const initialProduct = searchParams.get('product') || '';

  const [step, setStep] = useState(1);
  const [enquiryType, setEnquiryType] = useState(initialType);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [productOrService, setProductOrService] = useState(initialProduct);
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = searchParams.get('type');
    const p = searchParams.get('product');
    if (t) setEnquiryType(t);
    if (p) setProductOrService(p);
  }, [searchParams]);

  const productOptions = useMemo(() => {
    if (enquiryType === 'water') {
      return allProducts
        .filter((p) => p.categoryId === 'drinking-water')
        .map((p) => p.name);
    }
    if (enquiryType === 'eco' || enquiryType === 'bulk') {
      return allProducts
        .filter((p) => p.categoryId !== 'drinking-water')
        .map((p) => `${p.name} (${p.categoryName})`);
    }
    if (enquiryType === 'event') {
      return eventServices.map((e) => e.name);
    }
    return [
      ...allProducts.map((p) => `${p.name} (${p.categoryName})`),
      ...eventServices.map((e) => `${e.name} (Event)`),
    ];
  }, [enquiryType]);

  const chosenItem = productOrService || productOptions[0];

  const formattedSummary = useMemo(() => {
    const lines = [
      `Hello ${businessConfig.shortName},`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Product / Service: ${chosenItem}`,
      quantity.trim() ? `Quantity: ${quantity.trim()}` : null,
      `Location: ${location.trim()}`,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [name, phone, chosenItem, quantity, location, message]);

  const whatsappHref = buildWhatsAppUrl(formattedSummary);

  const handleNext = (e) => {
    e.preventDefault();
    setValidationError('');
    setCopied(false);

    if (step === 1) {
      if (!name.trim() || !phone.trim()) {
        setValidationError('Please enter your Name and Phone Number.');
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      setStep(3);
      return;
    }

    if (step === 3) {
      if (!location.trim()) {
        setValidationError('Please enter your Delivery Location / City.');
        return;
      }
      setStep(4);
    }
  };

  const handleBack = () => {
    setValidationError('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const { contact } = businessConfig;
  const progressPercent = (step / 4) * 100;

  return (
    <>
      <SeoHead
        title="Contact &amp; WhatsApp Enquiries | SS Water Supply &amp; Eco Products"
        description="Reach SS Water Supply &amp; Eco Products at Palani Rd, New, Ayakudi East, Tamil Nadu 624613 or WhatsApp +91 96775 40740."
        canonicalPath="/contact/"
        ogImage="/images/areas/new-ayakudi-palani-rd.jpg"
      />

      <CenteredHero
        bgImage="/images/areas/new-ayakudi-palani-rd.jpg"
        bgAlt="Palani Rd dispatch hub at New Ayakudi East, Tamil Nadu 624613"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Palani Rd, New, Ayakudi East, Tamil Nadu 624613 · +91 96775 40740"
        titleWhite="Quick 4-Step"
        titleAccent="WhatsApp Enquiry."
        description="Answer one simple question at a time and send your request directly to our WhatsApp."
      />

      <section className="py-16 md:py-20 bg-silver-light text-ink-dark">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 max-w-xl w-full bg-white border border-silver-line/80 shadow-lg p-7 sm:p-9 rounded-2xl">
            {/* Minimal Progress Bar */}
            <div className="mb-7">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2.5">
                <span className="text-cobalt">Step {step} of 4</span>
                <span className="text-ink-mutedDark">
                  {step === 1 && 'Your Details'}
                  {step === 2 && 'Product & Quantity'}
                  {step === 3 && 'Delivery Location'}
                  {step === 4 && 'Send to WhatsApp'}
                </span>
              </div>
              <div className="w-full h-2 bg-silver-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-cobalt rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {step < 4 ? (
              <form onSubmit={handleNext} className="space-y-5" noValidate>
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="field-name" className="block text-xs font-bold uppercase tracking-wider text-ink-dark mb-1.5">
                        Your Name <span className="text-cobalt">*</span>
                      </label>
                      <input
                        id="field-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name or business"
                        className="w-full px-4 py-3.5 text-sm bg-silver-paper/50 text-ink-dark placeholder:text-ink-mutedDark border border-silver-line focus:bg-white focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 focus:outline-none rounded-xl transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="field-phone" className="block text-xs font-bold uppercase tracking-wider text-ink-dark mb-1.5">
                        Phone / WhatsApp <span className="text-cobalt">*</span>
                      </label>
                      <input
                        id="field-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-3.5 text-sm bg-silver-paper/50 text-ink-dark placeholder:text-ink-mutedDark border border-silver-line focus:bg-white focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 focus:outline-none rounded-xl transition-all"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="field-product" className="block text-xs font-bold uppercase tracking-wider text-ink-dark mb-1.5">
                        Product or Service
                      </label>
                      <select
                        id="field-product"
                        value={productOrService}
                        onChange={(e) => setProductOrService(e.target.value)}
                        className="w-full px-4 py-3.5 text-sm bg-silver-paper/50 text-ink-dark border border-silver-line focus:bg-white focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 focus:outline-none rounded-xl transition-all"
                      >
                        <option value="">Select an item or service...</option>
                        {productOrService && !productOptions.includes(productOrService) && (
                          <option value={productOrService}>{productOrService}</option>
                        )}
                        {productOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="field-quantity" className="block text-xs font-bold uppercase tracking-wider text-ink-dark mb-1.5">
                        Quantity (Optional)
                      </label>
                      <input
                        id="field-quantity"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="e.g. 2 cans daily, 10 cases, or 2,000 plates"
                        className="w-full px-4 py-3.5 text-sm bg-silver-paper/50 text-ink-dark placeholder:text-ink-mutedDark border border-silver-line focus:bg-white focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 focus:outline-none rounded-xl transition-all"
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="field-location" className="block text-xs font-bold uppercase tracking-wider text-ink-dark mb-1.5">
                        Delivery Location / City <span className="text-cobalt">*</span>
                      </label>
                      <input
                        id="field-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Area in Palani (~10 km) or City / State"
                        className="w-full px-4 py-3.5 text-sm bg-silver-paper/50 text-ink-dark placeholder:text-ink-mutedDark border border-silver-line focus:bg-white focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 focus:outline-none rounded-xl transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="field-message" className="block text-xs font-bold uppercase tracking-wider text-ink-dark mb-1.5">
                        Notes (Optional)
                      </label>
                      <textarea
                        id="field-message"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Any timing or custom requirement..."
                        className="w-full px-4 py-3.5 text-sm bg-silver-paper/50 text-ink-dark placeholder:text-ink-mutedDark border border-silver-line focus:bg-white focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 focus:outline-none rounded-xl transition-all"
                      />
                    </div>
                  </div>
                )}

                {validationError && (
                  <div role="alert" className="p-3.5 bg-silver-surface border border-cobalt text-sm text-ink-dark font-medium rounded-xl">
                    {validationError}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-silver-line">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-5 py-3 border border-ink-dark/25 bg-white hover:border-cobalt text-ink-dark text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                    >
                      ← Back
                    </button>
                  ) : (
                    <span className="text-xs text-ink-mutedDark">Quick 4-step enquiry</span>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all"
                  >
                    <span>{step === 3 ? 'Review' : 'Next'}</span>
                    <IconArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-ink-dark">
                    Ready to Send on WhatsApp
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondaryDark">
                    Tap below to open WhatsApp (+91 96775 40740) with your details filled in.
                  </p>
                </div>

                <pre className="p-4 bg-silver-paper/60 border border-silver-line text-sm text-ink-dark whitespace-pre-wrap font-sans leading-relaxed rounded-xl">
                  {formattedSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-4 bg-cobalt hover:bg-cobalt-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all"
                    >
                      <span>Send Enquiry on WhatsApp</span>
                      <IconArrowRight className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-5 py-3.5 border border-ink-dark/30 text-ink-dark hover:bg-obsidian hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                  >
                    {copied ? 'Copied' : 'Copy Text'}
                  </button>

                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-5 py-3.5 border border-ink-dark/25 bg-white hover:border-cobalt text-ink-dark text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                  >
                    ← Edit
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-silver-paper border border-silver-line p-6 space-y-4 rounded-[2px]">
              <h2 className="font-display text-xl font-extrabold text-ink-dark">
                Direct WhatsApp &amp; Location
              </h2>

              <div className="space-y-4 pt-2 border-t border-silver-line text-sm">
                <div className="flex items-start gap-3">
                  <IconPhone className="w-4 h-4 text-cobalt mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold uppercase text-ink-mutedDark">Phone &amp; WhatsApp</p>
                    {hasConfirmedPhone() && (
                      <a href={`tel:${contact.phoneHref}`} className="font-bold text-ink-dark hover:text-cobalt block mt-0.5">
                        {contact.phoneDisplay}
                      </a>
                    )}
                    {hasConfirmedWhatsApp() && (
                      <a
                        href={buildWhatsAppUrl('Hello SS Water Supply & Eco Products, I have an enquiry.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 px-3 py-1.5 bg-cobalt text-white text-xs font-bold uppercase tracking-wider rounded-[2px] hover:bg-cobalt-hover"
                      >
                        Chat on WhatsApp →
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconMapPin className="w-4 h-4 text-cobalt mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold uppercase text-ink-mutedDark">Verified Address</p>
                    {contact.addressLines?.map((line) => (
                      <p key={line} className="font-semibold text-ink-dark">{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
