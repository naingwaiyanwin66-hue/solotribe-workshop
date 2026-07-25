import { Mail, MapPin, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-12 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-lg font-semibold text-white">
              {businessConfig.name}
            </h2>
            <p className="max-w-md leading-relaxed">
              {businessConfig.footer.tagline}
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <a
                href={`mailto:${businessConfig.contact.email}`}
                className="hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {businessConfig.contact.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>{businessConfig.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>{businessConfig.contact.address}</span>
            </p>
          </div>
        </div>
        <p className="mt-8 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © {year} {businessConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
