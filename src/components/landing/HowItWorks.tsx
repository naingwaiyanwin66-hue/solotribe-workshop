import { businessConfig } from "@/config/business";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {businessConfig.howItWorks.heading}
        </h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {businessConfig.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mb-3 text-xl font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="leading-relaxed text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
