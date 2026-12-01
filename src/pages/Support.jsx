import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  HelpCircle,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PhoneCall,
  Search,
  Send,
} from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faqs';
import {
  buildWhatsAppUrl,
  formatPhoneDisplay,
  submitSupportInquiry,
} from '../services/supportApi';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  role: 'Rider',
  topic: 'Ride & Fare Inquiry',
  message: '',
};

export default function Support({ supportInfo, loadingSupport }) {
  // Searchable FAQ state
  const [faqSearch, setFaqSearch] = useState('');
  const [faqCategory, setFaqCategory] = useState('All');
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  // Contact Inquiry form state
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submissionResult, setSubmissionResult] = useState(null);

  const filteredFaqs = useMemo(() => {
    const q = faqSearch.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = faqCategory === 'All' || item.category === faqCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [faqSearch, faqCategory]);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.message.trim().length < 12) {
      next.message = 'Please describe your request (at least 12 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await submitSupportInquiry(form, supportInfo);
      setSubmissionResult(result);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to prepare support request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FBF9F8] min-h-screen">
      {/* Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-20 border-b border-[#019934]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#019934]/20 border border-[#33CC33]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
              <HelpCircle className="h-3.5 w-3.5" />
              Victoria Rides Support &amp; Contact Hub
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              How can we assist you today?
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Browse instant answers across Riders, Drivers, Wallet &amp;
              Paystack, Parcel Delivery, and Safety — or reach our live support
              desks connected directly to the Victoria Rides backend.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* 1. Live Backend-Connected Support Directory */}
        <section aria-labelledby="support-directory-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2
                id="support-directory-heading"
                className="text-2xl sm:text-3xl font-extrabold text-slate-900"
              >
                Official Support Channels &amp; Offices
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Dynamically loaded from{' '}
                <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs font-mono">
                  GET /api/v1/support
                </code>{' '}
                ({supportInfo.source === 'live' ? 'Live API Connected' : 'Synced Directory'})
              </p>
            </div>

            {loadingSupport && (
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#006B23]">
                <Loader2 className="h-4 w-4 animate-spin" />
                Refreshing live directory…
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Email Card */}
            <a
              href={`mailto:${supportInfo.supportEmail}`}
              className="rounded-3xl bg-white p-6 border border-slate-200 shadow-soft-card hover:border-[#019934]/50 transition-all group"
            >
              <div className="h-10 w-10 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-4 group-hover:bg-[#006B23] group-hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Support Email
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-1 break-all">
                {supportInfo.supportEmail}
              </div>
              <div className="text-xs text-[#006B23] font-semibold mt-2">
                {supportInfo.operatingHours}
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={`tel:${supportInfo.supportPhone}`}
              className="rounded-3xl bg-white p-6 border border-slate-200 shadow-soft-card hover:border-[#019934]/50 transition-all group"
            >
              <div className="h-10 w-10 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-4 group-hover:bg-[#006B23] group-hover:text-white transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Support Hotlines
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-1">
                {formatPhoneDisplay(supportInfo.supportPhone)}
              </div>
              {supportInfo.supportPhoneAlt && (
                <div className="text-xs text-slate-600 font-semibold mt-1">
                  Alt: {formatPhoneDisplay(supportInfo.supportPhoneAlt)}
                </div>
              )}
            </a>

            {/* WhatsApp Card */}
            <a
              href={buildWhatsAppUrl(
                supportInfo.whatsappNumber || supportInfo.supportPhone
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl bg-white p-6 border border-slate-200 shadow-soft-card hover:border-[#019934]/50 transition-all group"
            >
              <div className="h-10 w-10 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-4 group-hover:bg-[#006B23] group-hover:text-white transition-colors">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                WhatsApp Desk
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-1">
                {formatPhoneDisplay(
                  supportInfo.whatsappNumber || supportInfo.supportPhone
                )}
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-[#006B23] mt-2">
                Chat on WhatsApp <ExternalLink className="h-3 w-3" />
              </div>
            </a>

            {/* Physical Address Card */}
            <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-soft-card">
              <div className="h-10 w-10 rounded-2xl bg-[#019934]/10 text-[#006B23] flex items-center justify-center mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Physical Office
              </div>
              <div className="text-xs font-bold text-slate-900 mt-1 leading-relaxed">
                {supportInfo.physicalAddress}
              </div>
              <div className="text-xs text-slate-600 mt-1">
                {supportInfo.city}, {supportInfo.state} State
              </div>
            </div>
          </div>

          {/* Regional Offices + Emergency Contacts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {supportInfo.offices?.length > 0 && (
              <div className="lg:col-span-7 rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <Building2 className="h-5 w-5 text-[#019934]" />
                  <span>Regional Customer Service Centers</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {supportInfo.offices.map((office) => (
                    <div
                      key={office.id}
                      className="rounded-2xl bg-[#FBF9F8] p-4 border border-slate-200/80 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-[#019934]/10 px-2.5 py-0.5 text-[11px] font-extrabold text-[#006B23]">
                          {office.location}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                          <Clock className="h-3 w-3" />
                          {office.operatingHours}
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {office.name}
                      </div>
                      <p className="text-xs text-slate-600">{office.address}</p>
                      <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                        {office.mobileNumber && (
                          <a
                            href={`tel:${office.mobileNumber}`}
                            className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-slate-800 hover:border-[#019934]"
                          >
                            {formatPhoneDisplay(office.mobileNumber)}
                          </a>
                        )}
                        {office.email && (
                          <a
                            href={`mailto:${office.email}`}
                            className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[#006B23] hover:border-[#019934]"
                          >
                            {office.email}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {supportInfo.emergencyContacts?.length > 0 && (
              <div className="lg:col-span-5 rounded-3xl bg-[#002106] text-white p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <PhoneCall className="h-4 w-4" />
                  Live Emergency Dispatch Numbers
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Directly mirrored inside active trip safety sheets. Tap any
                  service below to dial on mobile devices.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {supportInfo.emergencyContacts.map((ec) => (
                    <a
                      key={ec.id || ec.name}
                      href={`tel:${ec.number}`}
                      className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 hover:bg-[#019934]/40 transition-colors border border-white/10"
                    >
                      <span className="text-sm font-bold">{ec.name}</span>
                      <span className="text-base font-extrabold text-[#8CFA92]">
                        {ec.number}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 2. Searchable FAQ Accordion + Contact Inquiry Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 cols: Searchable Categorized FAQs */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Filter by category or search topics like KYC, Paystack,
                stopovers, or deliveries.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search FAQs (e.g., KYC, Paystack, stopovers, helmet, delivery)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#019934] focus:outline-none focus:ring-2 focus:ring-[#019934]/20"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
              {FAQ_CATEGORIES.map((cat) => {
                const active = faqCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFaqCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#006B23] text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-[#019934]/40'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Accordion Items */}
            <div className="space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
                  No FAQ entries matched &ldquo;{faqSearch}&rdquo;. Use the
                  support form to ask our team directly.
                </div>
              ) : (
                filteredFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/70 transition-colors"
                      >
                        <div>
                          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#006B23] mb-0.5">
                            {item.category}
                          </span>
                          <div className="text-sm sm:text-base font-bold text-slate-900">
                            {item.question}
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180 text-[#019934]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right 5 cols: Contact Ticket Form */}
          <div className="lg:col-span-5 rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-soft-card">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Send a Support Request
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6 leading-relaxed">
              Submit your question or trip issue below to dispatch directly to{' '}
              <span className="font-semibold text-[#006B23]">
                {supportInfo.supportEmail}
              </span>{' '}
              and our customer desk.
            </p>

            {submissionResult ? (
              <div className="rounded-2xl border border-[#019934]/30 bg-[#019934]/5 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#019934] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      Support Ticket Prepared ({submissionResult.referenceId})
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {submissionResult.mode === 'api'
                        ? 'Your inquiry was delivered directly to the Victoria Rides support backend.'
                        : `Your inquiry (${submissionResult.referenceId}) is ready for one-tap delivery to ${submissionResult.targetEmail} or our WhatsApp Support Desk.`}
                    </p>
                  </div>
                </div>

                {submissionResult.mode === 'relay' && (
                  <div className="flex flex-col gap-2.5 pt-2">
                    <a
                      href={submissionResult.mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#006B23] px-4 py-3 text-sm font-bold text-white hover:bg-[#019934] transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email App
                    </a>
                    <a
                      href={submissionResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
                    >
                      <MessageSquare className="h-4 w-4 text-[#33CC33]" />
                      Send via WhatsApp Desk
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSubmissionResult(null)}
                  className="text-xs font-bold text-[#006B23] hover:underline"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {submitError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-center gap-2 text-xs font-semibold text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="support-name"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Terfa Binda"
                    className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="support-email"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="support-phone"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="support-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="0803 000 0000"
                      className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="support-role"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      I am a
                    </label>
                    <select
                      id="support-role"
                      value={form.role}
                      onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-3 py-2.5 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                    >
                      <option>Rider</option>
                      <option>Driver Partner</option>
                      <option>Package Sender / Merchant</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="support-topic"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="support-topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm({ ...form, topic: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-3 py-2.5 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                    >
                      <option>Ride &amp; Fare Inquiry</option>
                      <option>Driver KYC Approval</option>
                      <option>Wallet &amp; Paystack Payout</option>
                      <option>Package Delivery Support</option>
                      <option>Safety &amp; Emergency Report</option>
                      <option>Account Deletion / Privacy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="support-message"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Share your trip details, registered email/phone, or question..."
                    className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#006B23] px-5 py-3.5 text-sm font-extrabold text-white hover:bg-[#019934] disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Preparing Inquiry…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Support Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
