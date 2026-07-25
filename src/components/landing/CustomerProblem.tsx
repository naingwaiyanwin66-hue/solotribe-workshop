import { businessConfig } from "@/config/business";

export function CustomerProblem() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="mb-6 text-3xl font-bold text-slate-900 sm:text-4xl">
          {businessConfig.customerProblemSection.heading}
        </h2>
        <div className="space-y-4 text-lg leading-relaxed text-slate-600">
          {businessConfig.customerProblemSection.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
