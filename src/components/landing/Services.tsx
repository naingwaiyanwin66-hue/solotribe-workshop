import { Briefcase, Laptop, Wrench } from "lucide-react";
import { businessConfig } from "@/config/business";

const serviceIcons = [Briefcase, Laptop, Wrench];

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {businessConfig.services.heading}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {businessConfig.services.items.map((service, index) => {
            const Icon = serviceIcons[index] ?? Briefcase;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-blue-100 bg-blue-50/40 p-6"
              >
                <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
