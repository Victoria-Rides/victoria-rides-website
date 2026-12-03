import { Mail, MapPin, Phone, Shield, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import tLogo from '../../assets/t-logo.png';
import { formatPhoneDisplay } from '../../services/supportApi';

export default function Footer({ supportInfo, onOpenDownload }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#001805] text-slate-300 border-t border-[#019934]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src={tLogo}
                  alt="VT Rides logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="block text-lg font-extrabold text-white leading-none">
                  VT Rides
                </span>
                <span className="text-[11px] font-semibold text-[#8CFA92]">
                  Victoria Travels Bus Company Nigeria Ltd.
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Safe, verified urban mobility and express parcel delivery built for
              Nigerian cities. Powered by transparent backend fares, local
              gazetteer intelligence, and Paystack settlements.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenDownload('rider')}
                className="rounded-xl bg-[#019934] px-4 py-2 text-xs font-bold text-white hover:bg-[#33CC33] hover:text-[#002106] transition-colors"
              >
                Get Rider App
              </button>
              <button
                type="button"
                onClick={() => onOpenDownload('driver')}
                className="rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-2 text-xs font-bold text-white hover:border-[#8CFA92]/50 transition-colors"
              >
                Driver App
              </button>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/riders" className="hover:text-[#8CFA92] transition-colors">
                  For Riders
                </Link>
              </li>
              <li>
                <Link to="/drivers" className="hover:text-[#8CFA92] transition-colors">
                  Drive &amp; Earn
                </Link>
              </li>
              <li>
                <Link to="/safety" className="hover:text-[#8CFA92] transition-colors">
                  VT Rides Shield™ Safety
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-[#8CFA92] transition-colors">
                  Support &amp; FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Legal &amp; Compliance
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/legal/privacy-policy"
                  className="hover:text-[#8CFA92] transition-colors"
                >
                  Privacy Policy (NDPR &amp; GDPR)
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/rider-terms"
                  className="hover:text-[#8CFA92] transition-colors"
                >
                  Rider Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/driver-terms"
                  className="hover:text-[#8CFA92] transition-colors"
                >
                  Driver Partner Terms
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/package-delivery-terms"
                  className="hover:text-[#8CFA92] transition-colors"
                >
                  Package Delivery Terms
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/map-attributions"
                  className="hover:text-[#8CFA92] transition-colors"
                >
                  Map &amp; Place Data Attribution
                </Link>
              </li>
              <li>
                <Link
                  to="/delete-account"
                  className="inline-flex items-center gap-1.5 text-red-300 font-semibold hover:text-red-200 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete My Account
                </Link>
              </li>
              <li>
                <Link
                  to="/legal"
                  className="text-[#8CFA92] font-semibold hover:underline"
                >
                  View all 10 policies →
                </Link>
              </li>
            </ul>
          </div>

          {/* Live Support Info */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Contact &amp; Head Office
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#33CC33] shrink-0 mt-0.5" />
                <span>
                  {supportInfo.physicalAddress}, {supportInfo.city},{' '}
                  {supportInfo.state} State
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#33CC33] shrink-0" />
                <a
                  href={`mailto:${supportInfo.supportEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {supportInfo.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#33CC33] shrink-0" />
                <a
                  href={`tel:${supportInfo.supportPhone}`}
                  className="hover:text-white transition-colors"
                >
                  {formatPhoneDisplay(supportInfo.supportPhone)}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs text-[#8CFA92]">
                <Shield className="h-3.5 w-3.5 shrink-0" />
                <span>{supportInfo.operatingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year}{' '}
            <a
              href="https://victorialtravels.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 underline decoration-[#8CFA92]/60 underline-offset-4 hover:text-[#8CFA92] transition-colors"
            >
              Victoria Travels Bus Company Nigeria Limited
            </a>
            . All rights reserved.
          </p>
          <p>
            Maps powered by Mapbox, OpenStreetMap, Geoapify &amp; VT Rides
            Curated Gazetteer.
          </p>
        </div>
      </div>
    </footer>
  );
}
