import { useState } from 'react';
import { ChevronDown, FileText, Scale } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { LEGAL_DOCUMENTS } from '../../data/legal';

export default function LegalSidebar({ activeSlug }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const embedQuery = searchParams.get('embed') === 'true' ? '?embed=true' : '';

  const activeDoc =
    LEGAL_DOCUMENTS.find((d) => d.slug === activeSlug) || LEGAL_DOCUMENTS[0];

  const categories = [...new Set(LEGAL_DOCUMENTS.map((d) => d.category))];

  return (
    <>
      {/* Mobile Collapsible Policy Selector */}
      <div className="lg:hidden mb-6">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="w-full flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left shadow-sm"
        >
          <span className="flex items-center gap-2.5">
            <Scale className="h-4 w-4 text-[#019934]" />
            <span className="text-sm font-bold text-slate-900">
              {activeDoc.shortTitle}
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-500 transition-transform ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Legal policies"
            className="mt-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg space-y-1"
          >
            {LEGAL_DOCUMENTS.map((doc) => {
              const active = doc.slug === activeSlug;
              return (
                <Link
                  key={doc.slug}
                  to={`/legal/${doc.slug}${embedQuery}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#019934]/10 text-[#006B23]'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span>{doc.title}</span>
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Desktop Sticky Left Sidebar */}
      <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
        <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft-card space-y-6">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#019934]/10 text-[#006B23]">
              <Scale className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 leading-none">
                Legal Directory
              </h2>
              <p className="text-[11px] text-slate-500 mt-1">
                10 Store &amp; Regulatory Policies
              </p>
            </div>
          </div>

          <nav aria-label="Legal policy navigation" className="space-y-5">
            {categories.map((cat) => (
              <div key={cat} className="space-y-1.5">
                <div className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {cat}
                </div>
                {LEGAL_DOCUMENTS.filter((d) => d.category === cat).map((doc) => {
                  const active = doc.slug === activeSlug;
                  return (
                    <Link
                      key={doc.slug}
                      to={`/legal/${doc.slug}${embedQuery}`}
                      className={`block rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#006B23] text-white shadow-sm'
                          : 'text-slate-600 hover:bg-[#FBF9F8] hover:text-slate-900'
                      }`}
                    >
                      {doc.title}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
