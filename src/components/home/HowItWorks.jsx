import { HOW_IT_WORKS_STEPS } from '../../data/platformFeatures';

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-700">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            From pickup pin to safe arrival in three deliberate steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-3xl bg-[#FBF9F8] p-8 border border-slate-200/80"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#006B23] text-lg font-extrabold text-white shadow-sm mb-6">
                {item.step}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
