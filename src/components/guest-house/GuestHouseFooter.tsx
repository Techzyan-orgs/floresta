import { Container, WhatsAppIcon } from "@/ui";
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { StarField } from "@/components/ornaments/Ornaments";
import { ShootingStars } from "@/components/ornaments/ShootingStars";
import { hours } from "@/config/guest-house";
import { contact, frontDeskLines } from "@/config/site";
import { LogoLockup } from "./BrandMark";
import { RestaurantLink } from "./RestaurantLink";
import { ScrollTopLink } from "./ScrollTopLink";

const heading = "font-display text-xs uppercase tracking-[0.2em] text-on-deep-accent";
const link = "text-on-deep/85 underline-offset-4 transition hover:text-on-deep hover:underline";

/**
 * Guest house footer. Centred logo and line, then four even columns
 * (front desk, find us, timings, explore), then a slim legal row.
 */
export function GuestHouseFooter({ whatsappHref }: { whatsappHref: string }) {
  return (
    <footer className="relative overflow-hidden bg-deep pt-6 text-on-deep sm:pt-16 md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <StarField count={50} seed={11} aspect={3} />
        <ShootingStars />
      </div>

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <ScrollTopLink aria-label="Floresta Restaurant & Guest House, back to top" className="hidden rounded-md sm:block">
            <LogoLockup className="w-36 sm:w-60" />
          </ScrollTopLink>
          {/* Phones: the navbar already shows the logo, so the footer opens with the line alone to fit on one screen. */}
          <p className="max-w-md font-accent text-base italic text-on-deep/80 sm:mt-6 sm:font-sans sm:text-sm sm:not-italic sm:text-on-deep/75">
            Calm AC rooms in Baguiati, Kolkata, near Dum Dum Airport, in the same building as Floresta restaurant.
          </p>
        </div>

        <div className="mt-12 hidden items-center gap-4 sm:flex" aria-hidden="true">
          <span className="h-px flex-1 bg-on-deep-accent/30" />
          <span className="size-1.5 rotate-45 bg-on-deep-accent/70" />
          <span className="h-px flex-1 bg-on-deep-accent/30" />
        </div>

        {/* Phone: a compact footer that fits on one screen (the action bar already offers Call and WhatsApp). */}
        <div className="mt-5 space-y-4 pb-4 text-sm sm:hidden">
          <div className="grid grid-cols-2 gap-3">
            {frontDeskLines.map((line) => (
              <a
                key={line.phoneHref}
                href={line.phoneHref}
                aria-label={`Call the front desk in ${line.language}, ${line.phoneDisplay}`}
                className="flex items-center gap-2.5 rounded-md border border-on-deep/15 px-3 py-2.5 active:border-on-deep-accent"
              >
                <Phone className="size-4 shrink-0 text-on-deep-accent" strokeWidth={1.75} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-on-deep-accent">{line.language}</span>
                  <span className="block text-[0.8125rem] tabular-nums text-on-deep">{line.phoneDisplay}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 border-y border-on-deep/10 py-4">
            <div>
              <p className={heading}>Find us</p>
              <address className="mt-2 text-xs not-italic leading-5 text-on-deep/80">
                {contact.addressLines.slice(0, 2).map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <a href={contact.mapLink} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-9 items-center gap-1.5 text-xs text-on-deep-accent">
                <MapPin className="size-3.5" strokeWidth={1.75} aria-hidden="true" /> Get directions
              </a>
            </div>
            <div>
              <p className={heading}>Stay timings</p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                <dt className="text-on-deep/65">Check-in</dt>
                <dd className="tabular-nums text-on-deep">{hours.checkIn}</dd>
                <dt className="text-on-deep/65">Check-out</dt>
                <dd className="tabular-nums text-on-deep">{hours.checkOut}</dd>
              </dl>
              <p className="mt-2 text-[0.6875rem] leading-4 text-on-deep/55">Photo ID for every adult guest.</p>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {[
              ["Rooms", "#rooms"],
              ["Amenities", "#amenities"],
              ["Gallery", "#gallery"],
              ["FAQ", "#faq"],
              ["Contact", "#location"],
            ].map(([label, href]) => (
              <a key={href} href={href} className={`inline-flex min-h-9 items-center ${link}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex justify-center">
            <RestaurantLink />
          </div>
        </div>

        <div className="hidden gap-10 py-12 sm:grid sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <section aria-labelledby="ft-desk">
            <h2 id="ft-desk" className={heading}>Call the front desk</h2>
            <ul className="mt-5 space-y-4">
              {frontDeskLines.map((line) => (
                <li key={line.phoneHref}>
                  <a href={line.phoneHref} className="group flex items-start gap-3" aria-label={`Call the front desk in ${line.language}, ${line.phoneDisplay}`}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-md border border-on-deep/20 text-on-deep-accent transition group-hover:border-on-deep-accent">
                      <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-on-deep-accent">{line.language}</span>
                      <span className="mt-0.5 text-base tabular-nums text-on-deep group-hover:underline group-hover:underline-offset-4">
                        {line.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener" className="group flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md border border-on-deep/20 text-whatsapp-mark transition group-hover:border-whatsapp-mark">
                    <WhatsAppIcon className="size-4" />
                  </span>
                  <span className="text-base text-on-deep group-hover:underline group-hover:underline-offset-4">Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="ft-find">
            <h2 id="ft-find" className={heading}>Find us</h2>
            <address className="mt-5 text-sm not-italic leading-6 text-on-deep/85">
              {contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a href={contact.mapLink} target="_blank" rel="noopener" className={`mt-4 inline-flex min-h-11 items-center gap-2 text-sm ${link}`}>
              <MapPin className="size-4 text-on-deep-accent" strokeWidth={1.75} aria-hidden="true" /> Get directions
            </a>
          </section>

          <section aria-labelledby="ft-times">
            <h2 id="ft-times" className={heading}>Stay timings</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-on-deep/10 pb-3">
                <dt className="text-on-deep/70">Check-in</dt>
                <dd className="tabular-nums text-on-deep">from {hours.checkIn}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-on-deep/10 pb-3">
                <dt className="text-on-deep/70">Check-out</dt>
                <dd className="tabular-nums text-on-deep">by {hours.checkOut}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-on-deep/60">Valid photo ID needed for every adult guest.</p>
          </section>

          <section aria-labelledby="ft-explore">
            <h2 id="ft-explore" className={heading}>Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <li><a href="#rooms" className={link}>Rooms</a></li>
              <li><a href="#amenities" className={link}>Amenities</a></li>
              <li><a href="#gallery" className={link}>Gallery</a></li>
              <li><a href="#location" className={link}>Contact</a></li>
              <li><a href={contact.instagram} target="_blank" rel="noopener" className={link}>Instagram</a></li>
              <li><a href={contact.facebook} target="_blank" rel="noopener" className={link}>Facebook</a></li>
            </ul>
            <RestaurantLink className="mt-6" />
          </section>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-on-deep/15 pt-1 text-xs text-on-deep/65 sm:pt-6">
          <p>
            © {new Date().getFullYear()} Floresta<span className="hidden sm:inline"> Restaurant &amp; Guest House</span>, Kolkata.
          </p>
          <a href="#top" className="-mr-2 inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 hover:text-on-deep">
            Back to top <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </Container>

      {/* Studio credit: a thin strip at the very bottom. Extra bottom padding on phones clears the fixed action bar. */}
      <div className="relative mt-2 border-t border-on-deep/10 bg-[#080c14] pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:mt-8 sm:pb-0">
        <Container className="flex h-10 items-center justify-center">
          <a
            href="https://techzyan.org"
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-on-deep/55 transition hover:text-on-deep"
          >
            <span aria-hidden="true" className="size-1 rounded-full bg-on-deep-accent" />
            Designed &amp; built by
            <span className="font-semibold normal-case tracking-normal text-[0.8125rem] text-on-deep/90 group-hover:text-on-deep-accent">techzyan</span>
            <ArrowUpRight className="size-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
          </a>
        </Container>
      </div>
    </footer>
  );
}
