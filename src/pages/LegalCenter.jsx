import { useEffect, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Globe2,
  Hash,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { useParams, useSearchParams } from 'react-router-dom';
import LegalSidebar from '../components/layout/LegalSidebar';
import { DEFAULT_LEGAL_SLUG, getLegalDocument } from '../data/legal';
import {
  FALLBACK_GAZETTEER_SOURCES,
  fetchGazetteerAttribution,
} from '../services/supportApi';

export default function LegalCenter({ supportInfo }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const isEmbedded = searchParams.get('embed') === 'true';

  const activeDoc = getLegalDocument(slug || DEFAULT_LEGAL_SLUG);
  const [attributionSources, setAttributionSources] = useState(
    FALLBACK_GAZETTEER_SOURCES
  );
  const [attributionOrigin, setAttributionOrigin] = useState('fallback');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeDoc.slug]);

  useEffect(() => {
    if (activeDoc.slug !== 'map-attributions') return;
    let mounted = true;
    fetchGazetteerAttribution().then(({ sources, source }) => {
      if (!mounted) return;
      setAttributionSources(sources);
      setAttributionOrigin(source);
    });
    return () => {
      mounted = false;
    };
  }, [activeDoc.slug]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FBF9F8] min-h-screen">
      {/* Top Banner (compact in ?embed=true mobile WebView mode) */}
      {!isEmbedded ? (
        <section className="bg-slate-950 text-white py-12 sm:py-16 border-b border-[#019934]/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#019934]/20 border border-[#33CC33]/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Compliance &amp; Governance Center
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Legal, Privacy &amp; Attribution Hub
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Complete terms, NDPA/GDPR privacy disclosures, parcel delivery
                rules, and open-data mapping credits for Victoria Rides
                (Victoria Travels Bus Company Nigeria Limited).
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="border-b border-slate-200 bg-white px-4 py-3 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#006B23]">
            Victoria Rides Legal Center
          </span>
          <span className="text-[11px] text-slate-500">WebView Mode</span>
        </div>
      )}

      {/* Main Content Layout */}
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isEmbedded ? 'py-6' : 'py-10 sm:py-14'
        }`}
      >
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
          <LegalSidebar activeSlug={activeDoc.slug} />

          <article className="lg:col-span-8 xl:col-span-9 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-soft-card">
            {/* Document Metadata Header */}
            <div className="pb-6 border-b border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#019934]/10 px-3 py-1 text-xs font-bold text-[#006B23]">
                  <Calendar className="h-3.5 w-3.5" />
                  Effective: {activeDoc.effectiveDate}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  <RefreshCw className="h-3 w-3" />
                  Last Updated: {activeDoc.lastUpdated}
                </span>
                <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-800">
                  {activeDoc.category}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {activeDoc.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeDoc.summary}
              </p>

              {/* Smooth Section Jump-Links */}
              {activeDoc.sections.length > 1 && (
                <div className="pt-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                    On this page
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeDoc.sections.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#FBF9F8] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#019934]/50 hover:text-[#006B23] transition-colors"
                      >
                        <Hash className="h-3 w-3 text-[#019934]" />
                        {sec.heading}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Legal Sections */}
            <div className="legal-prose pt-4">
              {activeDoc.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2>{section.heading}</h2>

                  {section.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}

                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {/* Dynamic API Gazetteer Attribution Cards for /legal/map-attributions */}
                  {section.liveAttributionList && (
                    <div className="not-prose mt-5 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#006B23]">
                          <Globe2 className="h-4 w-4" />
                          Gazetteer Data Sources (
                          {attributionOrigin === 'live'
                            ? 'Live from Koyeb API'
                            : 'Cached Mirror'}
                          )
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {attributionSources.map((src) => {
                          const urlMatch = (src.attribution || '').match(
                            /https?:\/\/[^\s)]+/
                          );
                          const linkUrl = src.url || (urlMatch ? urlMatch[0] : null);
                          return (
                            <div
                              key={src.name}
                              className="rounded-2xl border border-slate-200 bg-[#FBF9F8] p-4 space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                                  {src.name}
                                </span>
                                <span className="rounded-lg bg-[#006B23] px-2.5 py-0.5 text-[11px] font-bold text-white">
                                  {src.license}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed m-0">
                                {src.attribution}
                              </p>
                              {linkUrl && (
                                <a
                                  href={linkUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-bold text-[#006B23] hover:underline"
                                >
                                  Inspect source
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Footer Legal Contact Note */}
            <div className="mt-10 rounded-2xl border border-[#019934]/20 bg-[#019934]/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold text-slate-900">
                  Questions regarding this policy?
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Victoria Travels Bus Company Nigeria Limited •{' '}
                  {supportInfo.physicalAddress}, {supportInfo.city}
                </div>
              </div>
              <a
                href={`mailto:${supportInfo.supportEmail}`}
                className="shrink-0 rounded-xl bg-[#006B23] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#019934] transition-colors text-center"
              >
                Email {supportInfo.supportEmail}
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
