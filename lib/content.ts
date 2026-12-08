export const contact = {
  phone: "9573092612",
  phoneDisplay: "+91 95730 92612",
  whatsapp: "919573092612",
  hours: "10 AM – 8 PM",
  addressLines: [
    "PJR Enclave Road, Deepthisri Nagar",
    "Chanda Nagar, Hyderabad",
    "Telangana 500050",
  ],
  mapQuery: "PJR Enclave Road, Deepthisri Nagar, Chanda Nagar, Hyderabad 500050",
};

export type Ritual = {
  name: string;
  note: string;
  price30: number;
  price60: number;
  tag: string;
  image: ImageKey;
};

export const rituals: Ritual[] = [
  { name: "Dry Massage", tag: "No oil", note: "Pressure-point work through linen. No oil, all release.", price30: 1200, price60: 1500, image: "ritualDry" },
  { name: "Cream Massage", tag: "Nourishing", note: "Slow, nourishing strokes with a rich body cream.", price30: 1200, price60: 1500, image: "ritualCream" },
  { name: "Oil Massage", tag: "Classic", note: "Classic long strokes with warm botanical oil.", price30: 1500, price60: 2000, image: "ritualOil" },
  { name: "Hot Oil Massage", tag: "Warming", note: "Heated oil poured and worked deep into tired muscle.", price30: 1700, price60: 2200, image: "ritualHotOil" },
  { name: "Deep Tissue Massage", tag: "Deep relief", note: "Firm, focused work for knots and long desk days.", price30: 2000, price60: 2500, image: "ritualDeep" },
  { name: "Aroma Massage", tag: "Aromatherapy", note: "Essential-oil blends chosen for your mood that day.", price30: 2000, price60: 2700, image: "ritualAroma" },
  { name: "Signature Four-Hands", tag: "Signature", note: "Two therapists, one rhythm. Our most indulgent massage.", price30: 2500, price60: 3000, image: "ritualFourHands" },
];

export const addOns = ["Foot Massage", "Head Massage", "Back & Shoulder Massage"];

// Image slots. Drop a file in /public/images and set `src` to "/images/<file>".
export const images = {
  hero:            { src: "/images/hero-therapist.webp" as string | null, alt: "A smiling Nysa therapist welcoming you into a candlelit treatment room" },
  philosophy:      { src: "/images/philosophy.webp" as string | null, alt: "A Nysa therapist pouring warm oil from a brass jug into her palm" },
  ritualDry:       { src: "/images/ritual-dry.webp" as string | null, alt: "Dry massage" },
  ritualCream:     { src: "/images/ritual-cream.webp" as string | null, alt: "Cream massage" },
  ritualOil:       { src: "/images/ritual-oil.webp" as string | null, alt: "Oil massage" },
  ritualHotOil:    { src: "/images/ritual-hotoil.webp" as string | null, alt: "Hot oil massage" },
  ritualDeep:      { src: "/images/ritual-deep.webp" as string | null, alt: "Deep tissue massage" },
  ritualAroma:     { src: "/images/ritual-aroma.webp" as string | null, alt: "Aroma massage" },
  ritualFourHands: { src: "/images/ritual-fourhands.webp" as string | null, alt: "Four-hands signature massage" },
  spaceReception:  { src: "/images/reception.webp" as string | null, alt: "Reception with the Buddha mural" },
  spaceLounge:     { src: "/images/lounge.webp" as string | null, alt: "Lounge with the Nysa wall mural" },
  spaceCorridor:   { src: "/images/corridor.webp" as string | null, alt: "Corridor of private treatment rooms" },
  spaceRoom:       { src: "/images/treatment-room.webp" as string | null, alt: "Private treatment room" },
  spaceDetail:     { src: "/images/details.webp" as string | null, alt: "Hot stones, towels and a candle" },
  offer:           { src: "/images/offer.webp" as string | null, alt: "Rolled towels, orchids and massage oil" },
} satisfies Record<string, { src: string | null; alt: string }>;

export type ImageKey = keyof typeof images;
