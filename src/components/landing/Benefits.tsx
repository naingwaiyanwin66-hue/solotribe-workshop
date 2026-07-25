import { CheckCircle2 } from "lucide-react";
import { businessConfig } from "@/config/business";

export function Benefits() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {businessConfig.benefits.heading}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {businessConfig.benefits.items.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex rounded-full bg-blue-100 p-3 text-blue-700">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-slate-900">
                {benefit.title}
              </h3>
              <p className="leading-relaxed text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
