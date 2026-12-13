/**
 * Guest house content. Photos are the owner's (Dec 2026 shoot).
 * Two room types (owner, Dec 2026): Deluxe Double for 2 and Family Room for 3–4. Rates are still to be confirmed.
 */

export type GalleryCategory = "Rooms" | "Bathrooms" | "Spaces" | "Dining";

export type Photo = { src: string; alt: string; category: GalleryCategory; tall?: boolean };

const img = (name: string) => `/images/guest-house/${name}.webp`;
const diningImg = (name: string) => `/images/dining/${name}.webp`;

export const hours = {
  checkIn: "12:00 pm", // TODO: confirm
  checkOut: "11:00 am", // TODO: confirm
};

export const hero = {
  image: img("room-art-suite"),
  imageAlt: "A Floresta guest room with a king bed, framed art and a sofa under soft cove lighting",
  tag: "Family Room",
  title: "Room for 3–4 guests",
  chipLabel: "Check-in",
  chipValue: hours.checkIn,
};

export type Room = {
  id: string;
  name: string;
  badge?: string;
  tone?: "accent" | "honey";
  summary: string;
  features: string[];
  sleeps: string;
  /** Most guests the room takes; the booking form's guest list stops here. */
  maxGuests: number;
  images: { src: string; alt: string }[];
  /** null = "Ask for today's rate" */
  priceFrom: number | null;
};

export const rooms: Room[] = [
  {
    id: "deluxe-double",
    name: "Deluxe Double",
    badge: "For two",
    tone: "honey",
    summary: "Bright, compact double rooms with a queen bed, work desk and a private bathroom. Ideal for short city stays.",
    features: ["Air-conditioned", "Smart TV", "Attached bath with hot water", "Wardrobe and desk"],
    sleeps: "2 guests",
    maxGuests: 2,
    images: [
      { src: img("room-sunlit-double"), alt: "Deluxe double room with a yellow-and-white bed runner and blue curtains" },
      { src: img("room-green-double"), alt: "Deluxe double room with green walls, AC and wardrobe" },
      { src: img("room-lime-double"), alt: "Double bed with yellow cushions and a carved wooden wardrobe" },
    ],
    priceFrom: null,
  },
  {
    id: "family-room",
    name: "Family Room",
    badge: "For 3–4",
    tone: "accent",
    summary: "Our larger rooms, with a big bed, a sofa and space to unpack, for families or friends travelling together.",
    features: ["Large double bed", "Sofa and extra seating", "Smart TV", "Air-conditioned", "Attached bath"],
    sleeps: "3–4 guests",
    maxGuests: 4,
    images: [
      { src: img("room-art-suite"), alt: "Large room with a geometric feature wall, framed portraits and a sofa" },
      { src: img("room-lavender-suite"), alt: "Large room with a sofa, TV unit and a tree mural" },
      { src: img("room-teal-double"), alt: "Room with a teal feature wall, double bed and sofa" },
    ],
    priceFrom: null,
  },
];

export const highlights = [
  {
    chip: "Every room",
    title: "Air-conditioned rooms",
    text: "Quiet, clean rooms that stay cool through a Kolkata summer.",
    points: ["Split AC in every room", "Fresh linen and towels", "Smart TV and Wi-Fi", "Housekeeping every day"], // TODO: confirm Wi-Fi
  },
  {
    chip: "Private",
    title: "Attached bathrooms",
    text: "Your own tiled bathroom, never shared with other guests.",
    points: ["Geyser for hot water", "Shower and wash basin", "Toiletries on request", "Cleaned before every stay"], // TODO: confirm toiletries
  },
  {
    chip: "Front desk",
    title: "Staffed reception",
    text: "Our front desk team checks you in and helps with anything you need.",
    points: ["Help in Bangla, Hindi or English", "CCTV-monitored corridors", "Help with cabs and directions", "Simple ID check at check-in"],
  },
  {
    chip: "Same building",
    title: "Floresta restaurant",
    text: "Our restaurant is on the 1st floor of the same building.",
    points: ["Breakfast before you head out", "Dinner without going out", "Birthdays and celebrations", "Takeaway and room orders"], // TODO: confirm room orders
  },
] as const;

export const gallery: Photo[] = [
  { src: img("room-art-suite"), alt: "Art suite with geometric feature wall", category: "Rooms" },
  { src: img("room-butterfly-wall"), alt: "Suite with butterfly mural and framed art", category: "Rooms" },
  { src: img("room-teal-double"), alt: "Double room with a teal feature wall", category: "Rooms" },
  { src: img("room-amber-double"), alt: "Room with an orange feature wall and purple bedspread", category: "Rooms" },
  { src: img("room-classic-double"), alt: "Double room with desk and framed art", category: "Rooms" },
  { src: img("room-orange-double"), alt: "Double room with magenta cove light", category: "Rooms" },
  { src: img("room-teak-double"), alt: "Room seen past a carved teak wardrobe", category: "Rooms" },
  { src: img("room-yellow-double"), alt: "Bright room with a lime wall", category: "Rooms" },
  { src: img("room-blossom-double"), alt: "Double room with floral bedspread", category: "Rooms" },
  { src: img("room-cosy-double"), alt: "Cosy double room with attached bathroom", category: "Rooms" },
  { src: img("room-seating"), alt: "Seating corner with TV and carved wardrobe", category: "Rooms" },
  { src: img("bath-marble"), alt: "Bathroom with marble-look tiles and shower", category: "Bathrooms" },
  { src: img("bath-grey-tile"), alt: "Bathroom with grey brick tiles, geyser and basin", category: "Bathrooms" },
  { src: img("bath-stone-tile"), alt: "Bathroom with stone-look tiles and geyser", category: "Bathrooms" },
  { src: img("bath-wood-floor"), alt: "Bathroom with wood-look floor and vanity basin", category: "Bathrooms", tall: true },
  { src: img("reception"), alt: "Reception with aquarium and front desk", category: "Spaces" },
  { src: img("front-desk"), alt: "Front desk with CCTV monitors", category: "Spaces" },
  { src: img("corridor"), alt: "Corridor with pink stripe wall art", category: "Spaces" },
  { src: img("corridor-arch"), alt: "Corridor entrance with patterned curtain", category: "Spaces" },
  { src: img("stairs"), alt: "Staircase between floors", category: "Spaces", tall: true },
  { src: img("forest-shrine"), alt: "Stone sculpture among leaves inside Floresta", category: "Spaces", tall: true },
  { src: diningImg("dining-canopy"), alt: "Floresta restaurant under a canopy of leaves and lanterns", category: "Dining" },
  { src: diningImg("dining-lanterns"), alt: "Restaurant tables under hanging lanterns", category: "Dining" },
  { src: diningImg("dining-table"), alt: "Laid table under woven lamp shades", category: "Dining" },
  { src: diningImg("bamboo-room"), alt: "Bamboo-walled private dining room", category: "Dining" },
];

export const galleryCategories: GalleryCategory[] = ["Rooms", "Bathrooms", "Spaces", "Dining"];

/**
 * FAQ (GuestHousePage, before Location & contact) and the FAQPage structured data in app/page.tsx.
 * Plain-text answers so the same copy feeds both. Only facts the site already states; TODOs need the owner.
 */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "I'm from Bangladesh and have come to Kolkata for medical treatment. Can I stay here?",
    a: "Yes, you're very welcome. We host guests from Bangladesh, including patients and the family members travelling with them. Please carry your passport and a valid Indian visa for every guest; we register foreign guests at check-in as Indian law requires. Our front desk speaks Bangla, so just WhatsApp us your dates and we'll help you plan your stay.",
  },
  {
    // TODO: confirm with the owner whether long stays get a special rate.
    q: "Can I stay for a few weeks while treatment continues?",
    a: "Yes. Longer stays are welcome. Send us your dates on WhatsApp and we'll tell you which rooms are free and share the rate for your stay.",
  },
  {
    q: "What documents do I need at check-in?",
    a: "Every adult guest needs a valid government photo ID. Indian guests can bring an Aadhaar card, passport, voter ID or driving licence. Guests from other countries, including Bangladesh, need a passport and a valid Indian visa.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: `Check-in is from ${hours.checkIn} and check-out is by ${hours.checkOut}. If you arrive early or leave late, message us and we'll do our best to help.`,
  },
  {
    q: "How many guests can stay in one room?",
    a: "Our Deluxe Double rooms are for 2 guests. Our Family Rooms take 3 to 4 guests, which suits families or a patient travelling with relatives.",
  },
  {
    q: "Is food available?",
    a: "Yes. Floresta restaurant is on the 1st floor of the same building, so breakfast and dinner are just downstairs.",
  },
  {
    q: "How do I book a room?",
    a: "Tap Book a room on this page, message us on WhatsApp or call the front desk. We speak Bangla, Hindi and English.",
  },
];
