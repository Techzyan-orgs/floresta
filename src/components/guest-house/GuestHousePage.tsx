import {
  ButtonLink,
  Card,
  CheckList,
  Chip,
  Footer,
  MobileAction,
  MobileActionBar,
  Navbar,
  Section,
  SectionHeader,
  StatusPill,
  WhatsAppIcon,
  Wordmark,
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
  ShieldCheck,
  ShowerHead,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import type { ComponentProps } from "react";
import { Hero } from "@/components/Hero";
import { MapCard } from "@/components/MapCard";
import { WhatsAppCard } from "@/components/WhatsAppCard";
import { Crescent, Star4, StarField } from "@/components/ornaments/Ornaments";
import { hero, highlights, hours, rooms } from "@/config/guest-house";
import { contact, restaurantHref, restaurantUrl, whatsappLink } from "@/config/site";
import { BookButton, BookingProvider } from "./Booking";
import { Gallery } from "./Gallery";
import { RoomCard } from "./RoomCard";

const icons = { BedDouble, ShowerHead, ShieldCheck, UtensilsCrossed } as const;
const waHello = whatsappLink("Hi Floresta Guest House! I'd like to know about room availability.");

/** Shared Section without the restaurant's leafy edge; a hairline separates sections instead. */
function GhSection(props: ComponentProps<typeof Section>) {
  return <Section edge={false} {...props} className={`border-t border-line ${props.className ?? ""}`} />;
}
/** Shared SectionHeader with a small star in place of the forest sprig. */
function GhHeader(props: ComponentProps<typeof SectionHeader>) {
  return <SectionHeader mark={<Star4 className="size-2.5 text-accent-text" />} {...props} />;
}
const moon = <Crescent className="size-4" />;

export function GuestHousePage() {
  return (
    <BookingProvider>
      <Navbar
        brand={
          <a href="/" aria-label="Floresta Guest House home">
            <Wordmark suffix="Guest House" icon={moon} />
          </a>
        }
        status={<StatusPill label={hours.frontDesk} meta={hours.frontDeskMeta} />}
        links={[
          { href: "#rooms", label: "Rooms" },
          { href: "#amenities", label: "Amenities" },
          { href: "#gallery", label: "Gallery" },
          { href: "#location", label: "Contact" },
        ]}
        actions={
          <ButtonLink href={restaurantHref} variant="accent" target="_blank" rel="noopener" className="hidden md:inline-flex">
            <UtensilsCrossed aria-hidden="true" /> Floresta Restaurant
          </ButtonLink>
        }
        cta={<BookButton />}
        mobileCta={
          <div className="flex flex-col gap-2">
            <ButtonLink href={restaurantHref} variant="accent" target="_blank" rel="noopener" className="w-full">
              <UtensilsCrossed aria-hidden="true" /> Floresta Restaurant
            </ButtonLink>
            <BookButton className="w-full" />
          </div>
        }
      />

      <main id="main" className="overflow-x-clip">
        <Hero
          badges={
            <>
              <Chip tone="outline">
                <Crescent /> A calm guest house in Kolkata
              </Chip>
              <span className="xl:hidden">
                <StatusPill label={hours.frontDesk} meta={hours.frontDeskMeta} />
              </span>
            </>
          }
          headline="Sleep well,"
          highlight="right here in Kolkata."
          lead={
            <>
              <strong className="font-semibold text-ink">Rest easy upstairs.</strong> Calm, air-conditioned rooms with private
              bathrooms, a friendly front desk, and the Floresta cafe just downstairs for breakfast and dinner.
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
                <UtensilsCrossed aria-hidden="true" /> Floresta cafe downstairs
              </span>
            </>
          }
          image={{ src: hero.image, alt: hero.imageAlt, tag: hero.tag, title: hero.title, chipLabel: hero.chipLabel, chipValue: hero.chipValue }}
        />

        {/* QuickHighlights parity */}
        <GhSection id="amenities" tone="surface-2">
          <GhHeader overline="Why stay with us" title="Everything you need for a restful stay" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {highlights.map((h) => {
              const Icon = icons[h.icon];
              return (
                <li key={h.title} className="group">
                  <Card className="relative flex h-full flex-col overflow-hidden p-5 transition duration-300 ease-base group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-raised">
                    {/* Accent rule that grows in on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-accent transition-transform duration-500 ease-base group-hover:scale-x-100"
                    />
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand-soft-ink transition duration-300 ease-base group-hover:bg-brand group-hover:text-on-brand">
                        <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <Chip tone="honey">{h.chip}</Chip>
                    </div>
                    <h3 className="mt-5 text-h4 text-ink transition-colors duration-300 group-hover:text-brand-text">{h.title}</h3>
                    <p className="mt-2 text-sm text-ink-muted">{h.text}</p>
                    <CheckList items={[...h.points]} className="mt-4 border-t border-line pt-4" />
                  </Card>
                </li>
              );
            })}
          </ul>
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {rooms.map((r) => (
              <RoomCard key={r.id} room={r} />
            ))}
          </div>
        </GhSection>

        {/* OccasionsSection parity → dining banner */}
        <GhSection id="dining" tone="surface">
          <div className="relative grid overflow-hidden rounded-3xl bg-deep text-on-deep shadow-raised lg:grid-cols-12">
            <StarField className="lg:right-1/2" count={25} seed={21} aspect={1.4} />
            <div className="relative z-10 p-6 sm:p-10 lg:col-span-6">
              <p className="text-overline text-on-deep/80">Stay and dine</p>
              <h2 className="mt-3 text-h2">Dinner downstairs, bed upstairs</h2>
              <p className="mt-4 text-lead text-on-deep/80">
                Guests are a few steps from Floresta, our restaurant on the ground floor. Book a table for breakfast, a birthday or a
                quiet dinner.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={restaurantHref} variant="accent" size="lg" target="_blank" rel="noopener">
                  <UtensilsCrossed aria-hidden="true" /> Visit Floresta Restaurant <ArrowRight aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-h-72 lg:col-span-6">
              <Image
                src="/images/dining/dining-canopy.webp"
                alt="Floresta restaurant tables under a canopy of leaves and lanterns"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/30 to-transparent max-lg:bg-gradient-to-t" />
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
            <div className="flex justify-center gap-1 text-star" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-6 fill-current" strokeWidth={1.75} />
              ))}
            </div>
            <h3 className="mt-4 text-h3">Stayed with us? We&apos;d love to hear from you.</h3>
            <p className="mt-3 text-ink-muted">Your review helps other travellers find a calm place to stay in Kolkata.</p>
            <div className="mt-6 flex justify-center">
              <ButtonLink href={contact.mapLink} target="_blank" rel="noopener" variant="secondary">
                <Star aria-hidden="true" /> Review us on Google
              </ButtonLink>
            </div>
          </Card>
        </GhSection>

        {/* LocationContact parity */}
        <GhSection id="location" tone="surface">
          <GhHeader overline="Location & contact" title="Plan your arrival" />
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              <Card className="p-5 sm:col-span-2">
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-soft-ink">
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
              <a href={contact.phoneHref} className="block sm:col-span-2">
                <Card interactive className="flex min-h-11 items-center gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-soft-ink">
                    <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-h4">Call the front desk</p>
                    <p className="mt-0.5 text-sm tabular-nums text-ink-muted">{contact.phoneDisplay}</p>
                  </div>
                </Card>
              </a>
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
                  <dt className="text-ink-subtle">Front desk</dt>
                  <dd className="font-semibold text-ink">{hours.frontDeskMeta}</dd>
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

      <Footer
        brand={<Wordmark suffix="Guest House" onDeep icon={moon} />}
        blurb="Calm rooms above Floresta restaurant in Kolkata. Sleep well, wake up to breakfast downstairs."
        background={
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <StarField count={60} seed={11} aspect={3} />
            <Crescent className="absolute right-6 top-8 size-12 text-on-deep-accent/70 sm:right-12" />
          </div>
        }
        columns={[
          {
            title: "Guest house",
            items: [
              { label: "Rooms", href: "#rooms" },
              { label: "Amenities", href: "#amenities" },
              { label: "Gallery", href: "#gallery" },
              { label: "Contact", href: "#location" },
            ],
          },
          {
            title: "Floresta",
            items: [
              ...(restaurantUrl ? [{ label: "Floresta Cafe", href: restaurantUrl, external: true }] : []),
              { label: "Instagram", href: contact.instagram },
              { label: "Facebook", href: contact.facebook },
            ],
          },
          {
            title: "Contact",
            items: [
              { label: contact.phoneDisplay, href: contact.phoneHref },
              { label: "WhatsApp", href: waHello },
              { label: `Check-in ${hours.checkIn}` },
              { label: `Check-out ${hours.checkOut}` },
            ],
          },
        ]}
      />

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
