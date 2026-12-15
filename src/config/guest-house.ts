/**
 * Guest house content. Photos are the owner's (Dec 2026 shoot).
 * Two room types (owner, Dec 2026): Deluxe Double for 2 and Family Room for up to 3 (same
 * features; the Family Room only adds a bigger bed and a bigger room). Rates (owner, Dec 2026): ₹1,500 and ₹1,800 a night.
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
  title: "Room for up to 3 guests",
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
  /** What this room adds over the others, shown as a highlighted checklist. */
  extras?: string[];
  /** Rate per night in ₹; null = "Ask for today's rate" */
  priceFrom: number | null;
};

/** Every room has these (owner, Dec 2026). The rooms differ only in `extras`. */
const roomFeatures = ["Air-conditioned", "Smart TV", "Free Wi-Fi", "Attached bath with geyser", "Wardrobe and desk", "Daily housekeeping"];

export const rooms: Room[] = [
  {
    id: "deluxe-double",
    name: "Deluxe Double",
    badge: "For two",
    tone: "honey",
    summary: "Bright, air-conditioned double rooms with a comfortable double bed and a private bathroom. Ideal for couples, business trips and short city stays.",
    features: roomFeatures,
    sleeps: "2 guests",
    maxGuests: 2,
    images: [
      { src: img("room-sunlit-double"), alt: "Deluxe double room with a yellow-and-white bed runner and blue curtains" },
      { src: img("room-green-double"), alt: "Deluxe double room with green walls, AC and wardrobe" },
      { src: img("room-lime-double"), alt: "Double bed with yellow cushions and a carved wooden wardrobe" },
    ],
    priceFrom: 1500,
  },
  {
    id: "family-room",
    name: "Family Room",
    badge: "Up to 3",
    tone: "accent",
    summary: "Everything in the Deluxe Double, with a bigger bed and more space. Made for families or three friends travelling together.",
    features: roomFeatures,
    extras: ["Bigger bed", "Bigger room"],
    sleeps: "Up to 3 guests",
    maxGuests: 3,
    images: [
      { src: img("room-art-suite"), alt: "Large room with a geometric feature wall, framed portraits and a sofa" },
      { src: img("room-lavender-suite"), alt: "Large room with a sofa, TV unit and a tree mural" },
      { src: img("room-teal-double"), alt: "Room with a teal feature wall, double bed and sofa" },
    ],
    priceFrom: 1800,
  },
];

/**
 * Amenities (GuestHousePage "Why stay with us"): one tile each, plus laundry in its own highlighted card.
 * `icon` names a lucide icon mapped in the page. Also feeds amenityFeature in the structured data.
 */
export const amenities = [
  { icon: "ac", title: "Air-conditioning", points: ["Split AC in every room", "Cool all summer long"] },
  { icon: "bath", title: "Attached bathrooms", points: ["Your own, never shared", "Toiletries provided", "Shower and wash basin"] },
  { icon: "geyser", title: "Geyser hot water", points: ["In every bathroom", "Hot water all year"] },
  { icon: "tv", title: "Smart TV", points: ["In every room", "Your shows after a long day"] },
  { icon: "wifi", title: "Free Wi-Fi", points: ["Fast, in every room", "Work, video calls, streaming"] },
  { icon: "housekeeping", title: "Daily housekeeping", points: ["Fresh towels", "Fresh linen", "Room tidied every day"] },
  { icon: "cctv", title: "CCTV security", points: ["Entrance and corridors", "Watched from the front desk"] },
  { icon: "desk", title: "Front desk", points: ["Simple ID check-in", "Bangla, Hindi or English", "Help with cabs"] },
  { icon: "restaurant", title: "Restaurant downstairs", points: ["1st floor, same building", "Breakfast and dinner"] },
] as const;

export type AmenityIcon = (typeof amenities)[number]["icon"];

// TODO: confirm turnaround and charges with the owner.
export const laundry = {
  title: "Laundry service",
  text: "Hand your clothes in at the front desk and we'll arrange the wash for you, so you can travel light, even on a long stay.",
  points: ["Ask at the front desk", "Handy for longer stays", "No hunting for a laundromat"],
};

/** Getting here: shown in the hero and the FAQ, and used in the page description. */
export const nearby = {
  airport: "Dum Dum Airport",
  airportFull: "Netaji Subhas Chandra Bose International Airport (Dum Dum Airport)",
  station: "Bidhannagar Railway Station",
};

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
    q: "What are the check-in and check-out times?",
    a: `Check-in is from ${hours.checkIn} and check-out is by ${hours.checkOut}. If you arrive early or leave late, message us and we'll do our best to help.`,
  },
  {
    q: "Where is Floresta Guest House, and is it near the airport?",
    a: `We're at EB-6, Deshbandhu Nagar, Baguiati, Kolkata 700059, close to ${nearby.airportFull} and ${nearby.station}. That makes us an easy base for early flights, late arrivals and train journeys.`,
  },
  {
    q: "What kind of rooms do you have, and how many guests can stay?",
    a: "We have two room types with the same facilities: air-conditioning, a smart TV, Wi-Fi and an attached bathroom with a geyser. The Deluxe Double is for 2 guests at ₹1,500 a night. The Family Room has a bigger bed and more space, takes up to 3 guests, and is ₹1,800 a night.",
  },
  {
    q: "Is there free Wi-Fi, housekeeping and laundry?",
    a: "Yes. Every room has free, fast Wi-Fi and a smart TV, bathrooms come with toiletries, rooms are cleaned daily, and our front desk can arrange laundry for you.",
  },
  {
    q: "Is food available?",
    a: "Yes. Floresta restaurant is on the 1st floor of the same building, so breakfast and dinner are just downstairs.",
  },
  {
    q: "How do I book a room?",
    a: "Tap Book a room on this page, message us on WhatsApp or call the front desk. We speak Bangla, Hindi and English.",
  },
  {
    q: "What documents do I need at check-in?",
    a: "Every adult guest needs a valid government photo ID. Indian guests can bring an Aadhaar card, passport, voter ID or driving licence. Guests from other countries, including Bangladesh, need a passport and a valid Indian visa.",
  },
  {
    q: "I'm from Bangladesh and have come to Kolkata for medical treatment. Can I stay here?",
    a: "Yes, you're very welcome. Please carry your passport and a valid Indian visa for every guest; we register foreign guests at check-in as Indian law requires. Our front desk speaks Bangla, so just message us your dates and we'll help you plan your stay.",
  },
  {
    // TODO: confirm with the owner whether long stays get a special rate.
    q: "Can I stay for a few weeks?",
    a: "Yes. Longer stays are welcome, whether for work, family visits or treatment in the city. Send us your dates and we'll tell you which rooms are free and share the rate for your stay.",
  },
];
