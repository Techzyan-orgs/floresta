import {
  ButtonLink,
  Card,
  MobileAction,
  MobileActionBar,
  Navbar,
  Section,
  SectionHeader,
  WhatsAppIcon,
} from "@/ui";
import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Clock,
  Images,
  LogIn,
  LogOut,
  MapPin,
  Phone,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import type { ComponentProps } from "react";
import { Hero } from "@/components/Hero";
import { MapCard } from "@/components/MapCard";
import { WhatsAppCard } from "@/components/WhatsAppCard";
import { Star4, StarField } from "@/components/ornaments/Ornaments";
import { hero, highlights, hours, rooms } from "@/config/guest-house";
import { contact, frontDeskLines, whatsappLink } from "@/config/site";
import { BookButton, BookingProvider } from "./Booking";
import { Faq } from "./Faq";
import { Gallery } from "./Gallery";
import { BrandMark } from "./BrandMark";
import { GuestHouseFooter } from "./GuestHouseFooter";
import { ScrollTopLink } from "./ScrollTopLink";
import { RestaurantLink, navActionClass } from "./RestaurantLink";
import { RoomCard } from "./RoomCard";

/** Solid brass "Book a room" in the navbar, matched to the outlined restaurant link. */
const navBook = `${navActionClass} shadow-none`;
const waHello = whatsappLink("Hi Floresta Guest House! I'd like to know about room availability.");

/** Shared Section without the restaurant's leafy edge; a hairline separates sections instead. */
function GhSection(props: ComponentProps<typeof Section>) {
  return <Section edge={false} {...props} className={`border-t border-line ${props.className ?? ""}`} />;
}
/** Shared SectionHeader with a small star in place of the forest sprig. */
function GhHeader(props: ComponentProps<typeof SectionHeader>) {
  return <SectionHeader mark={<Star4 className="size-2.5 text-accent-text" />} {...props} />;
}

export function GuestHousePage() {
  return (
    <BookingProvider>
      <Navbar
        brand={
          <ScrollTopLink aria-label="Floresta Guest House, back to top">
            <BrandMark />
          </ScrollTopLink>
        }
        links={[
          { href: "#rooms", label: "Rooms" },
          { href: "#amenities", label: "Amenities" },
          { href: "#gallery", label: "Gallery" },
          { href: "#location", label: "Contact" },
        ]}
        actions={<RestaurantLink shortOnLaptop className="hidden md:inline-flex" />}
        cta={<BookButton variant="accent" className={navBook} />}
        mobileCta={
          <div className="flex flex-col gap-2">
            <RestaurantLink className="w-full md:hidden" />
            <BookButton variant="accent" className={`${navBook} w-full`} />
          </div>
        }
      />

      <main id="main" className="overflow-x-clip">
        <Hero
          badges={
            <>
              <p className="flex items-center gap-3 text-overline text-brand-text">
                <span aria-hidden="true" className="h-px w-8 bg-current" />
                Guest house · Baguiati, Kolkata
              </p>
            </>
          }
          headline="Sleep well,"
          highlight="right here in Kolkata."
          lead={
            <>
              <strong className="font-semibold text-ink">Rest easy upstairs.</strong> Calm, air-conditioned rooms with private
              bathrooms, a friendly front desk, and Floresta restaurant on the 1st floor for breakfast and dinner.
            </>
          }
          ctas={
            <>
              <ButtonLink href="#rooms" size="lg">
                Explore rooms <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <BookButton variant="secondary" size="lg" />
              <ButtonLink href={waHello} variant="whatsapp" size="lg" target="_blank" rel="noopener">
                <WhatsAppIcon /> WhatsApp us
              </ButtonLink>
            </>
          }
          proof={
            <>
              <span className="inline-flex items-center gap-2">
                <LogIn aria-hidden="true" /> Check-in {hours.checkIn}
              </span>
              <span className="inline-flex items-center gap-2">
                <LogOut aria-hidden="true" /> Check-out {hours.checkOut}
              </span>
              <span className="inline-flex items-center gap-2">
                <UtensilsCrossed aria-hidden="true" /> Restaurant on the 1st floor
              </span>
            </>
          }
          image={{ src: hero.image, alt: hero.imageAlt, tag: hero.tag, title: hero.title, chipLabel: hero.chipLabel, chipValue: hero.chipValue }}
        />

        {/* QuickHighlights parity: numbered columns split by hairlines instead of four identical cards */}
        <GhSection id="amenities" tone="surface-2">
          <GhHeader
            overline="Why stay with us"
            title="The small things, taken care of"
            lead="No resort extras. Just a cool room, your own bathroom, a front desk that speaks your language and dinner in the same building."
          />
          <ol className="grid border-t border-line-strong/50 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <li
                key={h.title}
                className="border-b border-line py-8 sm:px-6 sm:odd:pl-0 sm:even:pr-0 lg:border-b-0 lg:border-l lg:px-6 lg:py-10 lg:odd:pl-6 lg:even:pr-6 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-accent text-5xl font-normal italic leading-none text-accent-text tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-overline text-ink-subtle">{h.chip}</span>
                </div>
                <h3 className="mt-6 text-h4 text-ink">{h.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{h.text}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink-muted">
                  {h.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </GhSection>

        {/* Specialties parity → rooms */}
        <GhSection id="rooms" tone="canvas">
          <GhHeader
            overline="Rooms"
            title="Pick your room"
            lead="Every room is air-conditioned, with its own bathroom, fresh linen and a TV. Send us your dates and we'll confirm the rate."
            action={
              <ButtonLink href="#gallery" variant="ghost">
                <Images aria-hidden="true" /> See all photos
              </ButtonLink>
            }
          />
          <div className="grid gap-4 lg:gap-6">
            {rooms.map((r) => (
              <RoomCard key={r.id} room={r} />
            ))}
          </div>
        </GhSection>

        {/* OccasionsSection parity → the restaurant on the 1st floor */}
        <GhSection id="dining" tone="surface">
          <div className="relative overflow-hidden rounded-lg bg-deep text-on-deep shadow-raised">
            <StarField className="lg:left-[45%]" count={22} seed={21} aspect={1.4} />
            <div className="relative z-10 grid items-center gap-8 p-3 sm:p-4 lg:grid-cols-12 lg:gap-12">
              <figure className="relative lg:col-span-5">
                <div className="relative aspect-4/3 overflow-hidden rounded-md rounded-t-[7rem] lg:aspect-4/5 lg:rounded-t-[10rem]">
                  <Image
                    src="/images/dining/dining-canopy.webp"
                    alt="Floresta restaurant tables under a canopy of leaves and lanterns"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 text-xs text-on-deep/70">
                  <span>The dining room, 1st floor</span>
                  <span className="tabular-nums">Floresta · Kolkata</span>
                </figcaption>
              </figure>

              <div className="px-3 pb-8 sm:px-6 lg:col-span-7 lg:px-0 lg:py-10 lg:pr-12">
                <p className="flex items-center gap-3 text-overline text-on-deep-accent">
                  <span aria-hidden="true" className="h-px w-8 bg-current" />
                  Stay and dine
                </p>
                <h2 className="mt-4 text-h1">
                  Dinner on the 1st floor, <em className="font-normal italic text-on-deep-accent">bed a few stairs away.</em>
                </h2>
                <p className="mt-5 max-w-xl text-lead text-on-deep/80">
                  Floresta, our restaurant, is on the 1st floor of the same building. Drop in for breakfast before you head
                  out, book a table for a birthday, or have a quiet dinner and be back in your room in a minute.
                </p>
                <dl className="mt-8 grid max-w-xl grid-cols-3 border-y border-on-deep/15 text-sm">
                  {[
                    ["Where", "1st floor"],
                    ["From your room", "Same building"],
                    ["Drop in for", "Breakfast & dinner"],
                  ].map(([k, v], i) => (
                    <div key={k} className={i ? "border-l border-on-deep/15 py-4 pl-4" : "py-4 pr-4"}>
                      <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-on-deep/60">{k}</dt>
                      <dd className="mt-1 font-display text-lg text-on-deep">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <RestaurantLink size="lg" label="Visit Floresta Restaurant" />
                  <a
                    href="#gallery"
                    className="inline-flex min-h-11 items-center text-sm font-medium text-on-deep/80 underline decoration-on-deep/30 underline-offset-4 hover:text-on-deep hover:decoration-on-deep"
                  >
                    See photos of the dining room
                  </a>
                </div>
              </div>
            </div>
          </div>
        </GhSection>

        {/* AmbianceGallery parity */}
        <GhSection id="gallery" tone="surface-2">
          <GhHeader overline="Gallery" title="Take a look around" lead="Real photos of our rooms, bathrooms and shared spaces." />
          <Gallery />
        </GhSection>

        {/* ReviewsSection parity: invitation until real reviews exist */}
        <GhSection id="reviews" tone="canvas">
          <GhHeader overline="Reviews" title="What our guests say" />
          <Card className="mx-auto max-w-2xl p-6 text-center sm:p-10">
            <p aria-hidden="true" className="font-display text-7xl leading-none text-accent-text">&ldquo;</p>
            <h3 className="mt-2 text-h3">Stayed with us? We&apos;d love to hear from you.</h3>
            <p className="mt-3 text-ink-muted">Your review helps other travellers find a calm place to stay in Kolkata.</p>
            <div className="mt-6 flex justify-center">
              <ButtonLink href={contact.mapLink} target="_blank" rel="noopener" variant="secondary">
                <Star aria-hidden="true" /> Review us on Google
              </ButtonLink>
            </div>
          </Card>
        </GhSection>

        {/* FAQ: answers for first-time and overseas guests, then a nudge to ask on WhatsApp */}
        <GhSection id="faq" tone="surface-2">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <GhHeader
                overline="FAQ"
                title="Questions before you come"
                lead="For first visits, family trips and guests coming to Kolkata for treatment."
                className="mb-6 md:mb-6"
              />
              <WhatsAppCard
                href={whatsappLink("Hi Floresta Guest House! I have a question about staying with you.")}
                text="Didn't find your answer? Ask us on WhatsApp in Bangla, Hindi or English."
                className="hidden lg:block"
              />
            </div>
            <div className="lg:col-span-8">
              <Faq />
              <WhatsAppCard
                href={whatsappLink("Hi Floresta Guest House! I have a question about staying with you.")}
                text="Didn't find your answer? Ask us on WhatsApp in Bangla, Hindi or English."
                className="mt-8 lg:hidden"
              />
            </div>
          </div>
        </GhSection>

        {/* LocationContact parity */}
        <GhSection id="location" tone="surface">
          <GhHeader overline="Location & contact" title="Plan your arrival" />
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              <Card className="p-5 sm:col-span-2">
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-soft-ink">
                    <MapPin className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-h4">Address</h3>
                    <address className="mt-1 text-sm not-italic text-ink-muted">
                      {contact.addressLines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                    <a href={contact.mapLink} target="_blank" rel="noopener" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-text hover:underline">
                      Get directions <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Card>
              <WhatsAppCard
                href={waHello}
                text="The quickest way to ask about rooms, rates or your booking. Our front desk replies on WhatsApp."
                className="sm:col-span-2"
              />
              {frontDeskLines.map((line) => (
                <a key={line.phoneHref} href={line.phoneHref} className="block" aria-label={`Call the front desk in ${line.language}, ${line.phoneDisplay}`}>
                  <Card interactive className="flex h-full flex-col gap-4 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-soft-ink">
                        <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="rounded-md border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-soft-ink">
                        {line.language}
                      </span>
                    </div>
                    <div>
                      <p className="text-h4">Call the front desk</p>
                      <p className="mt-0.5 text-sm tabular-nums text-ink-muted">{line.phoneDisplay}</p>
                    </div>
                  </Card>
                </a>
              ))}
              <Card className="p-5 sm:col-span-2">
                <div className="flex items-center gap-3">
                  <Clock className="size-5 text-brand-text" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="text-h4">Stay timings</h3>
                </div>
                <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                  <dt className="text-ink-subtle">Check-in</dt>
                  <dd className="font-semibold text-ink tabular-nums">from {hours.checkIn}</dd>
                  <dt className="text-ink-subtle">Check-out</dt>
                  <dd className="font-semibold text-ink tabular-nums">by {hours.checkOut}</dd>
                </dl>
                <p className="mt-4 text-xs text-ink-subtle">Please carry a valid government photo ID for every adult guest.</p>
              </Card>
            </div>
            <div className="lg:col-span-7">
              <MapCard />
            </div>
          </div>
        </GhSection>
      </main>

      <GuestHouseFooter whatsappHref={waHello} />

      <MobileActionBar>
        <MobileAction href={contact.phoneHref} icon={<Phone strokeWidth={1.75} aria-hidden="true" />} label="Call" />
        <MobileAction href={waHello} icon={<WhatsAppIcon />} label="WhatsApp" />
        <MobileAction href="#rooms" icon={<BedDouble strokeWidth={1.75} aria-hidden="true" />} label="Rooms" />
        <MobileBook />
      </MobileActionBar>
    </BookingProvider>
  );
}

function MobileBook() {
  return (
    <li>
      <BookButton variant="ghost" className="min-h-14 w-full flex-col gap-1 px-0 text-xs [&_svg]:size-5">
        <CalendarCheck strokeWidth={1.75} aria-hidden="true" />
        Book
      </BookButton>
    </li>
  );
}
