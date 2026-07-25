import { businessConfig } from "@/config/business";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-700">
            {businessConfig.name}
          </p>
          <h1 className="mb-6 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            {businessConfig.headline}
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-600">
            {businessConfig.supportingMessage}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              {businessConfig.primaryCta}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-lg border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              {businessConfig.secondaryCta}
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
