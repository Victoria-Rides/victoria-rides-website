import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SAFETY_PILLARS } from '../../data/platformFeatures';

export default function SafetyHighlight({ supportInfo }) {
  const emergencyList = supportInfo?.emergencyContacts || [];

  return (
    <section className="py-20 sm:py-24 bg-[#002106] text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#019934]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#33CC33]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#33CC33]" />
              VT Rides Shield™ Architecture
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Safety isn&apos;t an add-on. It&apos;s engineered into every request.
            </h2>

            <p className="text-slate-300 leading-relaxed">
              From on-device ML Kit captain photo checks and mandatory 5-document
              KYC before activation, to live emergency escalation numbers inside
              active trips — every ride is protected end to end.
            </p>

            {/* Live Emergency Quick Reference */}
            {emergencyList.length > 0 && (
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8CFA92]">
                  <PhoneCall className="h-3.5 w-3.5" />
                  Live In-App Emergency Hotlines
                </div>
                <div className="flex flex-wrap gap-2">
                  {emergencyList.map((ec) => (
                    <span
                      key={ec.id || ec.name}
                      className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <span>{ec.name}:</span>
                      <span className="text-[#8CFA92]">{ec.number}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/safety"
                className="inline-flex items-center gap-2 rounded-xl bg-[#33CC33] px-5 py-3 text-sm font-extrabold text-[#002106] hover:bg-[#8CFA92] transition-colors"
              >
                Explore Safety Standards
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/legal/safety-guidelines"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                Community Guidelines
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SAFETY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 hover:border-[#33CC33]/50 transition-colors"
              >
                <CheckCircle2 className="h-6 w-6 text-[#33CC33] mb-3" />
                <h3 className="text-base font-extrabold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
