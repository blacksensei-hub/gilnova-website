/* Gilnova Properties: site settings and listings.
   To add a real listing, copy one object below and change its values.
   Photos: "id" is an Unsplash photo id for the samples. For real photos,
   use "src" instead, for example { src: "assets/img/listings/gl-111-1.jpg", alt: "..." }.
   When real listings replace these samples, set sampleMode to false. */

window.GILNOVA = {
  sampleMode: true,

  business: {
    name: "Gilnova Properties",
    whatsapp: "233503877111",          // the number WhatsApp messages go to, country code first
    phones: [
      { label: "050 387 7111", tel: "+233503877111" }
    ],
    email: "gilnovaproperties@gmail.com",
    location: "Ghana"
  },

  listings: [
    {
      ref: "GL-101", purpose: "sale", type: "house", featured: true, listed: "2026-12-12",
      title: "Four-bedroom house with pool",
      area: "East Legon Hills", city: "Accra",
      price: 5400000, period: null, advanceMonths: null,
      beds: 4, baths: 5, size: 420, plot: "70 × 100 ft", parking: 3,
      furnishing: "Unfurnished", status: "Ready to move in",
      features: ["Swimming pool", "Boys' quarters", "Borehole", "Prepaid meter", "Backup generator", "24-hour security", "Fitted kitchen", "Air conditioning"],
      description: "A two-storey family home on a quiet gated street. The living and dining rooms open onto the pool terrace, the kitchen is fitted, and all four bedrooms are en-suite, with a guest toilet downstairs. There's a self-contained boys' quarters, a borehole with a poly tank, and space for three cars.",
      photos: [
        { id: "photo-1706808849780-7a04fbac83ef", alt: "Two-storey modern house with a pool and lounge chairs at dusk" },
        { id: "photo-1758565811176-ccd94357a844", alt: "Living room with tall windows looking out over greenery" },
        { id: "photo-1786053538161-501fbdd89629", alt: "Kitchen island with bar stools, opening onto a patio" },
        { id: "photo-1757524808357-01d16abdb1b1", alt: "Bedroom with a large bed and a textured feature wall" },
        { id: "photo-1781344334947-60c704bafd51", alt: "Bathroom with double sinks and a freestanding tub" }
      ]
    },
    {
      ref: "GL-102", purpose: "rent", type: "apartment", featured: true, listed: "2026-12-14",
      title: "Three-bedroom apartment with rooftop pool",
      area: "Airport Residential", city: "Accra",
      price: 38000, period: "month", advanceMonths: 12,
      beds: 3, baths: 3, size: 165, plot: null, parking: 2,
      furnishing: "Fully furnished", status: "Available now",
      features: ["Rooftop pool", "Gym", "Lift", "24-hour security", "Backup generator", "Fitted kitchen", "Air conditioning", "Balcony"],
      description: "A bright corner apartment on the fifth floor of a newer block. All three bedrooms have their own bathrooms, the living room opens onto a long balcony, and the kitchen comes fully equipped. Residents share a rooftop pool and a gym, with a lift, a standby generator and security at the gate day and night.",
      photos: [
        { id: "photo-1757924330358-a48d65664dac", alt: "Rooftop pool with a lounge chair at sunset" },
        { id: "photo-1665249934445-1de680641f50", alt: "Living room with a large window, sofa and armchair" },
        { id: "photo-1617228069096-4638a7ffc906", alt: "Kitchen with an island and a window onto trees" },
        { id: "photo-1633505650701-6104c4fc72c2", alt: "Calm bedroom with a large bed and side tables" },
        { id: "photo-1771681278369-e2a5480b8c29", alt: "Bathroom with marble finishes and a plant" }
      ]
    },
    {
      ref: "GL-103", purpose: "rent", type: "apartment", featured: true, listed: "2026-12-09",
      title: "Two-bedroom apartment with balcony",
      area: "Cantonments", city: "Accra",
      price: 22000, period: "month", advanceMonths: 12,
      beds: 2, baths: 2, size: 110, plot: null, parking: 1,
      furnishing: "Semi-furnished", status: "Available from January",
      features: ["Balcony", "Lift", "Backup generator", "24-hour security", "Air conditioning", "Prepaid meter"],
      description: "A quiet two-bedroom on a leafy street, with a balcony that catches the evening breeze. The open living and dining room is semi-furnished, the main bedroom is en-suite, and the second bathroom serves the guest room. Power backup and security are included in the service charge.",
      photos: [
        { id: "photo-1774685110793-e427dfa87467", alt: "Balcony with two chairs looking over trees at dusk" },
        { id: "photo-1773578978637-c9771e7a9913", alt: "Open living and dining area with large windows" },
        { id: "photo-1702014862053-946a122b920d", alt: "Compact kitchen with a small dining table" },
        { id: "photo-1560185893-a55cbc8c57e8", alt: "Bedroom with dark grey walls and a large bed" },
        { id: "photo-1763485956310-55f3c0e822d5", alt: "Bathroom with stone tiles and a wooden vanity" }
      ]
    },
    {
      ref: "GL-104", purpose: "sale", type: "house", featured: true, listed: "2026-12-05",
      title: "Five-bedroom house with boys' quarters",
      area: "Trasacco Valley", city: "Accra",
      price: 13500000, period: null, advanceMonths: null,
      beds: 5, baths: 6, size: 650, plot: "100 × 100 ft", parking: 4,
      furnishing: "Unfurnished", status: "Ready to move in",
      features: ["Gated estate", "Boys' quarters", "Borehole", "Backup generator", "Fitted kitchen", "Walk-in closets", "24-hour security", "Garden"],
      description: "A large family house inside a gated estate, set back from the road behind a planted garden. Five en-suite bedrooms, two living rooms, a marble kitchen with a separate pantry, and walk-in closets in the main suite. A two-room boys' quarters, a borehole and a standby generator come with it.",
      photos: [
        { id: "photo-1745761320791-5ae142edee8c", alt: "White modern house among palm trees" },
        { id: "photo-1758448511322-8bfc73daf606", alt: "Living room with a sectional sofa and a large window" },
        { id: "photo-1785535573585-8f962fa3cda5", alt: "Kitchen with a marble island and bar stools" },
        { id: "photo-1766733041960-0de62f403e7b", alt: "Bedroom with an arched headboard and soft lighting" },
        { id: "photo-1733426107854-ee00a25d72a7", alt: "Bathroom with a tub beside a large window" }
      ]
    },
    {
      ref: "GL-105", purpose: "sale", type: "townhouse", featured: true, listed: "2026-11-28",
      title: "Three-bedroom townhouse",
      area: "Spintex", city: "Accra",
      price: 2650000, period: null, advanceMonths: null,
      beds: 3, baths: 4, size: 230, plot: null, parking: 2,
      furnishing: "Unfurnished", status: "Ready to move in",
      features: ["Gated community", "Prepaid meter", "Borehole", "Fitted kitchen", "Balcony", "24-hour security"],
      description: "A newly finished three-storey townhouse in a small gated community off the Spintex Road. Living, dining and kitchen on the ground floor, two bedrooms on the first, and the main suite with its own balcony on the top floor. Two parking spaces in front.",
      photos: [
        { id: "photo-1787704113747-c1a65d1a6a62", alt: "Three-storey modern townhouse with wood panelling and parked cars" },
        { id: "photo-1554995207-c18c203602cb", alt: "Bright living room with a ceiling fan and green walls" },
        { id: "photo-1588854337221-4cf9fa96059c", alt: "White fitted kitchen with a long counter" },
        { id: "photo-1765862835193-3c37388a409e", alt: "Bedroom with a large bed and modern furniture" },
        { id: "photo-1763485956292-7b9bed7b3c10", alt: "Bathroom with a wood vanity and stone tiles" }
      ]
    },
    {
      ref: "GL-106", purpose: "rent", type: "house", featured: true, listed: "2026-12-01",
      title: "Four-bedroom house in a gated estate",
      area: "Adjiringanor", city: "Accra",
      price: 26000, period: "month", advanceMonths: 6,
      beds: 4, baths: 4, size: 300, plot: null, parking: 3,
      furnishing: "Unfurnished", status: "Available now",
      features: ["Gated estate", "Boys' quarters", "Borehole", "Prepaid meter", "Garden", "24-hour security"],
      description: "A detached family house behind its own wall and gate, inside a quiet estate. Four bedrooms, three of them en-suite, a large living room that opens to the garden, and a separate boys' quarters. The landlord asks for six months' advance.",
      photos: [
        { id: "photo-1779813377622-df4c5a982230", alt: "House behind a white wall and wooden gate, with palm trees" },
        { id: "photo-1583847268964-b28dc8f51f92", alt: "Living room with a large window, a grey sofa and plants" },
        { id: "photo-1588854337236-6889d631faa8", alt: "Kitchen with grey cabinets and marble counters" },
        { id: "photo-1615529162924-f8605388461d", alt: "Bedroom with a wooden bed and white linen" },
        { id: "photo-1763485956235-0f9a1217f58c", alt: "Bathroom with a wood vanity and marble counter" }
      ]
    },
    {
      ref: "GL-107", purpose: "rent", type: "office", featured: false, listed: "2026-11-20",
      title: "Office floor near the airport",
      area: "Airport City", city: "Accra",
      price: 75000, period: "month", advanceMonths: 12,
      beds: null, baths: 2, size: 380, plot: null, parking: 8,
      furnishing: "Partly fitted", status: "Available now",
      features: ["Lift", "Backup generator", "Fibre internet", "24-hour security", "Reception", "Dedicated parking"],
      description: "A full open-plan office floor in a serviced building, a few minutes from Kotoka International Airport. Glass-walled meeting rooms are already in place, with two washrooms, a shared reception downstairs, fibre in the building and eight parking spaces.",
      photos: [
        { id: "photo-1765371514743-45bd8e6c0a28", alt: "Office with glass walls, wooden floors and plants" },
        { id: "photo-1497366754035-f200968a6e72", alt: "Corridor between glass-walled meeting rooms" },
        { id: "photo-1758448500688-3ababa93fd67", alt: "Building lobby with a marble reception desk" }
      ]
    },
    {
      ref: "GL-108", purpose: "sale", type: "land", featured: false, listed: "2026-11-15",
      title: "Plot of land with site plan",
      area: "Prampram", city: "Greater Accra",
      price: 220000, period: null, advanceMonths: null,
      beds: null, baths: null, size: null, plot: "70 × 100 ft", parking: null,
      furnishing: null, status: "Ready to build",
      features: ["Site plan", "Indenture", "Road access", "Dry, level ground"],
      description: "A level, dry plot a short drive from the main road, in an area where new homes are going up. It comes with a site plan and an indenture. Ask us for copies, and have your lawyer run a Lands Commission search before any deposit.",
      photos: [
        { id: "photo-1586803555480-d98e84e39cf2", alt: "Open green plot under a cloudy sky, with buildings in the distance" },
        { id: "photo-1745757392529-c04da3b8a116", alt: "Open land under a bright blue sky" }
      ]
    },
    {
      ref: "GL-109", purpose: "rent", type: "apartment", featured: false, listed: "2026-12-11",
      title: "Furnished studio apartment",
      area: "Osu", city: "Accra",
      price: 9500, period: "month", advanceMonths: 6,
      beds: 0, baths: 1, size: 45, plot: null, parking: 1,
      furnishing: "Fully furnished", status: "Available now",
      features: ["Fully furnished", "Air conditioning", "Backup generator", "24-hour security", "Wi-Fi ready"],
      description: "A sunny furnished studio, close to Oxford Street, with a work desk by the window, a compact kitchen and a walk-in shower. Good for one person or a couple. Six months' advance.",
      photos: [
        { id: "photo-1613575831056-0acd5da8f085", alt: "Sunlit studio with a desk, sofa and large window" },
        { id: "photo-1502672260266-1c1ef2d93688", alt: "Small lounge with a grey loveseat and wooden table" }
      ]
    },
    {
      ref: "GL-110", purpose: "sale", type: "house", featured: false, listed: "2026-11-30",
      title: "Three-bedroom bungalow",
      area: "Ashaley Botwe", city: "Accra",
      price: 1750000, period: null, advanceMonths: null,
      beds: 3, baths: 3, size: 180, plot: "70 × 100 ft", parking: 2,
      furnishing: "Unfurnished", status: "Ready to move in",
      features: ["Walled and gated", "Borehole", "Prepaid meter", "Fitted kitchen", "Garden"],
      description: "A single-storey home on a full plot, walled and gated, with a garden around three sides. Three bedrooms, two of them en-suite, an open living and dining room, and a fitted kitchen. A borehole and a prepaid meter are already in.",
      photos: [
        { id: "photo-1693837851506-93d3d01d4f44", alt: "Single-storey house with palm trees and a flowering front garden" },
        { id: "photo-1628592102751-ba83b0314276", alt: "Living room with a television wall and an armchair" },
        { id: "photo-1556912167-f556f1f39fdf", alt: "Kitchen with four brown bar stools at the counter" },
        { id: "photo-1595526051245-4506e0005bd0", alt: "Bedroom with white bed linen" }
      ]
    }
  ]
};
