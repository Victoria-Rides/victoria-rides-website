import {
  AlertTriangle,
  BadgeCheck,
  KeyRound,
  PhoneCall,
  ScanFace,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SAFETY_PILLARS } from '../data/platformFeatures';
import { formatPhoneDisplay } from '../services/supportApi';

export default function Safety({ supportInfo }) {
  const emergencyContacts = supportInfo?.emergencyContacts || [];

  return (
    <div className="bg-[#FBF9F8]">
      {/* Header */}
      <section className="bg-[#002106] text-white py-16 sm:py-24 border-b border-[#019934]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#33CC33]/15 border border-[#33CC33]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Victoria Shield™ Safety Center
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Verified people, protected accounts, 24/7 response.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Security at Victoria Rides spans physical captain vetting, active
              trip telemetry &amp; emergency escalation, and modern account
              protections including TOTP Two-Factor Authentication.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SAFETY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-3xl bg-white p-8 border border-slate-200 shadow-soft-card"
            >
              <BadgeCheck className="h-7 w-7 text-[#019934] mb-4" />
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Account Security & Emergency Contacts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-white p-8 border border-slate-200 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Account &amp; Biometric Protections
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FBF9F8] p-5 border border-slate-200/80">
                <KeyRound className="h-5 w-5 text-[#019934] mb-2.5" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  TOTP Two-Factor Auth (2FA)
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Protect logins with any authenticator app plus one-time
                  recovery codes in Profile → Security across both Rider and
                  Driver apps.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FBF9F8] p-5 border border-slate-200/80">
                <ScanFace className="h-5 w-5 text-[#019934] mb-2.5" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  ML Kit Photo Checks
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Google ML Kit confirms every captain uploads a single, clear
                  facial portrait before KYC submission — processed locally on
                  device.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FBF9F8] p-5 border border-slate-200/80">
                <AlertTriangle className="h-5 w-5 text-amber-600 mb-2.5" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Zero-Tolerance Conduct
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Harassment, impaired driving, off-platform fare coercion, or
                  dangerous driving result in immediate suspension pending
                  review.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FBF9F8] p-5 border border-slate-200/80">
                <Trash2 className="h-5 w-5 text-red-600 mb-2.5" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Instant Account Deletion
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Delete your account permanently inside Profile → Settings →
                  Delete Account (`DELETE /api/v1/users/me`), clearing tokens
                  and personal data.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/legal/safety-guidelines"
                className="inline-flex items-center gap-2 rounded-xl bg-[#006B23] px-5 py-3 text-sm font-bold text-white hover:bg-[#019934] transition-colors"
              >
                Read Full Safety &amp; Community Guidelines
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-slate-950 text-white p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-3">
                <PhoneCall className="h-4 w-4" />
                Emergency &amp; Rapid Support
              </div>
              <h2 className="text-2xl font-extrabold mb-2">
                24/7 Dispatch Assistance
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Emergency contacts are retrieved live from the Victoria Rides
                backend directory (`GET /api/v1/support`) and mirrored inside
                active rides.
              </p>

              <div className="space-y-3">
                {emergencyContacts.map((item) => (
                  <a
                    key={item.id || item.name}
                    href={`tel:${item.number}`}
                    className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3.5 hover:bg-[#019934]/30 transition-colors border border-white/10"
                  >
                    <span className="font-bold text-sm">{item.name}</span>
                    <span className="text-base font-extrabold text-[#8CFA92]">
                      {item.number}
                    </span>
                  </a>
                ))}

                <a
                  href={`tel:${supportInfo.supportPhone}`}
                  className="flex items-center justify-between rounded-2xl bg-[#019934] px-4 py-3.5 hover:bg-[#33CC33] hover:text-[#002106] transition-colors"
                >
                  <span className="font-bold text-sm">Victoria Support Desk</span>
                  <span className="text-sm font-extrabold">
                    {formatPhoneDisplay(supportInfo.supportPhone)}
                  </span>
                </a>
              </div>
            </div>

            <Link
              to="/support"
              className="text-center rounded-xl border border-white/20 py-3 text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Open Full Support Directory →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
