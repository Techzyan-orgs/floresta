/**
 * Guest house content. Photos are the owner's (Dec 2026 shoot).
 * Room names, sizes and rates are PLACEHOLDERS grouped from the photos: confirm with the owner.
 */

export type GalleryCategory = "Rooms" | "Bathrooms" | "Spaces" | "Dining";

export type Photo = { src: string; alt: string; category: GalleryCategory; tall?: boolean };

const img = (name: string) => `/images/guest-house/${name}.webp`;
const diningImg = (name: string) => `/images/dining/${name}.webp`;

export const hours = {
  frontDesk: "Front desk open", // TODO: confirm 24×7
  frontDeskMeta: "24 hours",
  checkIn: "12:00 pm", // TODO: confirm
  checkOut: "11:00 am", // TODO: confirm
};

export const hero = {
  image: img("room-art-suite"),
  imageAlt: "A Floresta guest room with a king bed, framed art and a sofa under soft cove lighting",
  tag: "Guest favourite",
  title: "Art Suite",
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
  images: { src: string; alt: string }[];
  /** null = "Ask for today's rate" */
  priceFrom: number | null;
};

export const rooms: Room[] = [
  {
    id: "deluxe-double",
    name: "Deluxe Double",
    badge: "Most booked",
    tone: "honey",
    summary: "Bright, compact double rooms with a queen bed, work desk and a private bathroom. Ideal for short city stays.",
    features: ["Air-conditioned", "Smart TV", "Attached bath with hot water", "Wardrobe and desk"],
    sleeps: "2 guests",
    images: [
      { src: img("room-sunlit-double"), alt: "Deluxe double room with a yellow-and-white bed runner and blue curtains" },
      { src: img("room-green-double"), alt: "Deluxe double room with green walls, AC and wardrobe" },
      { src: img("room-lime-double"), alt: "Double bed with yellow cushions and a carved wooden wardrobe" },
    ],
    priceFrom: null,
  },
  {
    id: "art-suite",
    name: "Art Suite",
    badge: "Most spacious",
    tone: "accent",
    summary: "Our largest rooms: feature walls, framed art, a lounge sofa and mood lighting for longer, slower stays.",
    features: ["King bed", "Lounge seating", "Cove mood lighting", "Air-conditioned", "Attached bath"],
    sleeps: "2–3 guests",
    images: [
      { src: img("room-art-suite"), alt: "Art suite with geometric feature wall, framed portraits and a sofa" },
      { src: img("room-butterfly-wall"), alt: "Long suite with a butterfly mural and gallery wall" },
      { src: img("room-art-suite-lounge"), alt: "Suite lounge corner with sofa, table and wardrobe" },
    ],
    priceFrom: null,
  },
  {
    id: "family-room",
    name: "Family Room",
    summary: "Spacious rooms with a big bed, extra seating and room to unpack for families or friends travelling together.",
    features: ["Large double bed", "Extra seating", "Smart TV", "Air-conditioned", "Attached bath"],
    sleeps: "3–4 guests",
    images: [
      { src: img("room-lavender-suite"), alt: "Large room with a sofa, TV unit and a tree mural" },
      { src: img("room-teal-double"), alt: "Room with a teal feature wall, double bed and sofa" },
      { src: img("room-family-double"), alt: "Double room with lime wall and patterned curtains" },
    ],
    priceFrom: null,
  },
];

export const highlights = [
  {
    icon: "BedDouble",
    chip: "Every room",
    title: "Air-conditioned rooms",
    text: "Quiet, clean rooms that stay cool through a Kolkata summer.",
    points: ["Split AC in every room", "Fresh linen and towels", "Smart TV and Wi-Fi", "Housekeeping every day"], // TODO: confirm Wi-Fi
  },
  {
    icon: "ShowerHead",
    chip: "Private",
    title: "Attached bathrooms",
    text: "Your own tiled bathroom, never shared with other guests.",
    points: ["Geyser for hot water", "Shower and wash basin", "Toiletries on request", "Cleaned before every stay"], // TODO: confirm toiletries
  },
  {
    icon: "ShieldCheck",
    chip: "Front desk",
    title: "Staffed reception",
    text: "Someone is always downstairs to help, day or night.",
    points: ["Front desk open 24 hours", "CCTV-monitored corridors", "Help with cabs and directions", "Simple ID check at check-in"],
  },
  {
    icon: "UtensilsCrossed",
    chip: "Same building",
    title: "Floresta restaurant",
    text: "Our restaurant is just downstairs, no travel needed.",
    points: ["Breakfast before you head out", "Dinner downstairs", "Birthdays and celebrations", "Takeaway and room orders"], // TODO: confirm room orders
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
