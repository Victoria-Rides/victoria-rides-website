import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Car,
  FileCheck2,
  Landmark,
  ScanFace,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import driversCabinImg from '../assets/pages/drivers-cabin.jpg';
import driversHeroImg from '../assets/pages/drivers-hero.jpg';
import { DRIVER_FEATURES } from '../data/platformFeatures';

const KYC_DOCUMENTS = [
  {
    name: "Driver's License",
    detail: 'Valid class license clearly showing photo, license number, and expiry date.',
  },
  {
    name: 'NIN Slip / National ID',
    detail: 'Official Nigerian National Identification Number slip or card.',
  },
  {
    name: 'Proof of Address',
    detail: 'Recent utility bill or bank statement matching your registered LGA & State.',
  },
  {
    name: 'Vehicle Registration',
    detail: 'Current proof of vehicle ownership matching the plate number registered in-app.',
  },
  {
    name: 'Vehicle Insurance',
    detail: 'Active motor insurance certificate alongside front & back vehicle photos.',
  },
];

export default function Drivers({ vehicleCategories = [], onOpenDownload }) {
  return (
    <div className="bg-[#FBF9F8]">
      {/* Hero */}
      <section className="bg-[#002106] text-white py-14 sm:py-20 border-b border-[#019934]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#33CC33]/15 border border-[#33CC33]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
                <Car className="h-3.5 w-3.5" />
                VT Rides Driver • Partner Portal
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Drive your category. Keep full control of your payouts.
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Partner with Victoria Travels Bus Company Nigeria Limited. Onboard
                digitally through our structured KYC pipeline, go online on your
                schedule, and withdraw earnings directly to your verified Nigerian
                bank account.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDownload('driver')}
                  className="rounded-2xl bg-[#33CC33] px-6 py-3.5 text-sm font-extrabold text-[#002106] hover:bg-[#8CFA92] transition-colors"
                >
                  Download Driver App
                </button>
                <Link
                  to="/legal/driver-terms"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Driver Partner Terms
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#8CFA92]/25 bg-[#001704] shadow-emerald-glow aspect-[4/3]">
                <img
                  src={driversHeroImg}
                  alt="Smiling Nigerian VT Rides Captain in emerald polo standing beside a clean white sedan"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#002106]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-[#002106]/85 backdrop-blur-md border border-white/15 px-4 py-2.5 text-xs">
                  <span className="font-bold text-white">
                    Verified Captains • Direct Naira Withdrawals
                  </span>
                  <span className="rounded-full bg-[#8CFA92] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#002106]">
                    VT Rides Driver
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Captain Features */}
      <section className="py-16 sm:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {DRIVER_FEATURES.map((f) => (
            <div
              key={f.id}
              className="rounded-3xl bg-white p-7 border border-slate-200 shadow-soft-card"
            >
              <span className="inline-block rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold text-[#8CFA92] mb-3">
                {f.tag}
              </span>
              <h2 className="text-lg font-extrabold text-slate-900 mb-2">
                {f.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>

        {/* 5-Document KYC Checklist + Vehicle Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-white p-8 border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <FileCheck2 className="h-6 w-6 text-[#019934]" />
              <h2 className="text-2xl font-extrabold text-slate-900">
                Captain Onboarding &amp; 5-Document KYC Checklist
              </h2>
            </div>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Everything is uploaded right inside the Driver app (JPEG, PNG, or
              PDF up to 2MB per file). Standard admin review takes 24–48 business
              hours with live status polling.
            </p>

            <div className="space-y-3.5">
              {KYC_DOCUMENTS.map((doc, idx) => (
                <div
                  key={doc.name}
                  className="flex items-start gap-3.5 rounded-2xl bg-[#FBF9F8] p-4 border border-slate-200/80"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#006B23] text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {doc.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#019934]/10 px-3 py-2 text-[#006B23]">
                <ScanFace className="h-4 w-4" />
                ML Kit Selfie Verification
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#019934]/10 px-3 py-2 text-[#006B23]">
                <ShieldCheck className="h-4 w-4" />
                Background Check Consent
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-soft-card">
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src={driversCabinImg}
                  alt="Smiling VT Rides Captain behind the wheel with mounted dashboard phone ready for dispatch"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-6 py-4 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#006B23]">
                    Real-Time Dispatch Ready
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Go Online when ready and track every stopover transparently.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <Landmark className="h-6 w-6 text-[#019934]" />
                <h2 className="text-xl font-extrabold text-slate-900">
                  Flexible Nigerian Bank Payouts
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Track daily and weekly earnings charts in real time. Add any
                major Nigerian bank account (Access, GTBank, UBA, Zenith, First
                Bank, Kuda, Moniepoint, PalmPay, and more), set your default,
                and request withdrawals anytime.
              </p>
              <div className="rounded-2xl bg-[#FBF9F8] p-4 border border-slate-200/80 flex items-center gap-3 text-xs font-bold text-slate-800">
                <Wallet className="h-4 w-4 text-[#019934]" />
                <span>Automated Naira kobo ledger + Paystack verification</span>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 text-white p-8">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92] mb-3">
                <Building2 className="h-4 w-4" />
                Eligible Fleet Categories
              </div>
              <div className="space-y-2.5">
                {vehicleCategories.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 border border-white/10"
                  >
                    <span className="text-sm font-bold">{c.name}</span>
                    <BadgeCheck className="h-4 w-4 text-[#33CC33]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
