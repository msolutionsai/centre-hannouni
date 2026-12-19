"use client";

import { clinic, nav } from "@/lib/content";
import Image from "next/image";
import { MapsPin, WazeMark } from "@/components/ui/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-[var(--color-ink)] text-[var(--color-ivory)] pt-16 md:pt-24 pb-10">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-y-8 gap-x-0 md:gap-8 lg:gap-12 border-b border-white/10 pb-16">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="https://pub-d3c23de249e5498eab4f6104d29b82ab.r2.dev/Centre%20Hannouni/LOGO%20PRINCIPAL%20HANNOUNI%20PNG.png"
                alt=""
                aria-hidden
                width={144}
                height={144}
                quality={82}
                className="h-12 w-12 object-contain shrink-0 invert"
              />
              <div>
                <div className="font-display text-[20px]">
                  Centre <span className="italic text-[var(--color-cognac-soft)]">Hannouni</span>
                </div>
                <div className="text-[10.5px] uppercase tracking-[0.28em] text-[var(--color-ivory)]/60">
                  Chirurgie esthétique & maxillo-faciale
                </div>
              </div>
            </div>
            <p className="mt-8 max-w-[44ch] text-[14.5px] leading-[1.75] text-[var(--color-ivory)]/70 font-display italic">
              « La chirurgie esthétique, un art scientifique. »
            </p>
          </div>

          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow !text-[var(--color-cognac-soft)] mb-5">Navigation</div>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-[14px] text-[var(--color-ivory)]/85 hover:text-[var(--color-cognac-soft)] transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/chirurgie-esthetique-marrakech"
                  className="text-[14px] text-[var(--color-ivory)]/85 hover:text-[var(--color-cognac-soft)] transition-colors"
                >
                  Chirurgie esthétique à Marrakech
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-4">
            <div className="eyebrow !text-[var(--color-cognac-soft)] mb-5">Le centre</div>
            <address className="not-italic text-[14px] leading-[1.75] text-[var(--color-ivory)]/85">
              {clinic.address.line1}
              <br />
              {clinic.address.line2}
              <br />
              {clinic.address.city}, {clinic.address.country}
            </address>
            <div className="mt-6 flex flex-col gap-1.5 text-[14px] text-[var(--color-ivory)]/85">
              <a href={`tel:${clinic.phoneE164}`} className="link-lux w-fit">
                {clinic.phoneDisplay}
              </a>
              <a href={`mailto:${clinic.email}`} className="link-lux w-fit">
                {clinic.email}
              </a>
              <div className="mt-3 flex flex-wrap gap-2.5 max-w-[340px]">
                {[
                  {
                    nom: "Google Maps",
                    href: `https://www.google.com/maps/search/?api=1&query=${clinic.mapsQuery}`,
                    icone: <MapsPin size={21} />,
                  },
                  {
                    nom: "Waze",
                    href: `https://waze.com/ul?ll=${clinic.coords.lat},${clinic.coords.lng}&navigate=yes`,
                    icone: <WazeMark size={21} />,
                  },
                ].map((itineraire) => (
                  <a
                    key={itineraire.nom}
                    href={itineraire.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 basis-[140px] items-center gap-2.5 border border-[var(--color-ivory)]/15 px-3.5 py-2.5 transition-colors hover:border-[var(--color-cognac-soft)]/55 hover:bg-[var(--color-ivory)]/[0.04]"
                  >
                    {itineraire.icone}
                    <span className="flex flex-col gap-0.5 leading-none">
                      <span className="text-[13px] text-[var(--color-ivory)]/90">
                        {itineraire.nom}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/45">
                        Itinéraire
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-6 text-[11px] uppercase tracking-[0.2em] text-[var(--color-ivory)]/55">
          <span>© {year} Centre du Docteur Hannouni · Marrakech · Tous droits réservés</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/mentions-legales"
              className="hover:text-[var(--color-cognac-soft)] transition-colors"
            >
              Mentions légales
            </a>
            <a
              href="/politique-de-confidentialite"
              className="hover:text-[var(--color-cognac-soft)] transition-colors"
            >
              Politique de confidentialité
            </a>
            <span>Réalisation soignée</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
