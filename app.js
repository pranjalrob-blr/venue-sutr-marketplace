/* ==========================================================================
   VENUE SUTR - CORE JS ENGINE
   Powered by SutrVerse
   ========================================================================== */

/// 1. Data Structure for spaces of "The Grape Garden" (populated from venue_context.md and file paths)
let spacesData = [
  {
    id: "diamond-lawn",
    name: "Diamond Lawn",
    type: "Large Multi-Purpose Outdoor Lawn",
    capacity: "800 - 1500 guests",
    allowedCommunities: "South Indian, Marwari, North Indian",
    allowedEvents: "Weddings, Sangeet, Receptions, Large Functions",
    physicsNotes: "For summer months, sun protection (canopies/tents) is highly recommended. For winters, open-air setups work beautifully.",
    walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-mansion-and-gardens-41619-large.mp4",
    decorOptions: [
      { label: "Bare Lawn", tag: "Bare Space", src: "Input/Diamond Lawn/PXL_20260308_090114026.jpg", caption: "Standard empty lawn view before setup." },
      { label: "Marwari Wedding", tag: "Marwari Wedding", src: "Output/Diamond Lawn/gg_diamond_1_marwari_wedding.png", caption: "Decorated with luxury mandap & floral setup." },
      { label: "North Sangeet", tag: "North Indian Sangeet", src: "Output/Diamond Lawn/gg_diamond_1_north_sangeet.png", caption: "Vibrant lighting & premium stage backdrop." },
      { label: "South Lavish Day", tag: "South Indian Lavish Day", src: "Output/Diamond Lawn/gg_diamond_1_south_lavish_day.png", caption: "Traditional day setup with heavy fresh flowers." },
      { label: "Trad Muhurtham", tag: "South Indian Muhurtham", src: "Output/Diamond Lawn/gg_diamond_1_south_trad_muhurtham.png", caption: "Auspicious gold-and-red mandap layout." }
    ]
  },
  {
    id: "covered-banquet",
    name: "Covered Banquet & Dining Hall",
    type: "Covered Multi-Purpose Hall",
    capacity: "300 - 800 guests",
    allowedCommunities: "South Indian, Marwari, North Indian",
    allowedEvents: "Muhurtham, Muhurtham Lunches, Receptions, Dining, Engagements",
    physicsNotes: "Enclosed air-cooled spacing with polished flooring. Outstanding acoustic control for music and speeches.",
    walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-dining-tables-in-a-large-empty-hall-41620-large.mp4",
    decorOptions: [
      { label: "Bare Hall", tag: "Bare Space", src: "Input/Covered Banquet & Dining Hall/PXL_20260308_085829852.jpg", caption: "Clear dining space awaiting table/buffet layout." },
      { label: "Marwari Reception", tag: "Marwari Reception", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_marwari_reception.png", caption: "Elegant sit-down banquet tables with warm uplighting." },
      { label: "North Buffet", tag: "North Indian Buffet", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_north_buffet.png", caption: "Modern food court & premium counters setup." },
      { label: "Lavish Muhurtham", tag: "South Indian Muhurtham", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_south_lavish_muhurtham.png", caption: "Indoor stage decorated with traditional floral wall backdrop." },
      { label: "Yele Oota Layout", tag: "Traditional Feast", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_yele_oota.png", caption: "Organized rows for traditional leaf meals serving." }
    ]
  },
  {
    id: "ritual-space",
    name: "Ritual Space",
    type: "Small lawn with Mandir",
    capacity: "100 - 300 guests",
    allowedCommunities: "South Indian, Marwari, North Indian",
    allowedEvents: "Muhurtham, Wedding Ceremony, Haldi, Mehendi",
    physicsNotes: "Intelligently scale mandap vs basic decor based on spatial layout. Nestled next to the main temple complex.",
    walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-wedding-altar-with-bouquets-under-the-trees-41589-large.mp4",
    decorOptions: [
      { label: "Bare Space", tag: "Bare Space", src: "Input/Ritual Space/PXL_20260308_085907838.MP.jpg", caption: "Intimate temple garden backdrop." },
      { label: "Marwari Mehendi", tag: "Marwari Mehendi", src: "Output/Ritual Space/gg_ritual_1_marwari_mehendi.png", caption: "Colorful umbrellas & low-seating diwan decor." },
      { label: "North Wedding", tag: "North Indian Wedding", src: "Output/Ritual Space/gg_ritual_1_north_wedding.png", caption: "Cozy canopy and modern mandap design." },
      { label: "South Haldi", tag: "South Indian Haldi", src: "Output/Ritual Space/gg_ritual_1_south_haldi.png", caption: "Yellow theme drapes and flower pot setup." },
      { label: "Trad Muhurtham", tag: "South Indian Muhurtham", src: "Output/Ritual Space/gg_ritual_1_south_muhurtham.png", caption: "Holy fire homam altar with traditional banana leaf details." }
    ]
  },
  {
    id: "accommodation",
    name: "Accommodation (Suites)",
    type: "Luxury Rooms & Suites",
    capacity: "20 Deluxe Rooms Available",
    allowedCommunities: "All Communities",
    allowedEvents: "Basic Decor, Bridal Preparation, Stay",
    physicsNotes: "Air-conditioned rooms with luxury en-suite bathrooms. Includes a dedicated studio makeup room.",
    walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-sunlight-on-a-luxurious-hotel-bedroom-44399-large.mp4",
    decorOptions: [
      { label: "Bare Room", tag: "Bare Space", src: "Input/Accommodation/PXL_20260308_085959241.jpg", caption: "Spacious master bedroom view." },
      { label: "Sangeet Prep Suite", tag: "Sangeet Prep Suite", src: "Output/Accommodation/gg_accommodation_1_sangeet_prep.png", caption: "Styled vanity prep room with bright lights." },
      { label: "Traditional Welcome", tag: "Traditional Welcome", src: "Output/Accommodation/gg_accommodation_1_traditional_welcome.png", caption: "Room threshold decorated with mango leaves and marigold garlands." }
    ]
  }
];

// 2. Comprehensive Gallery Items Array (bare vs decorated event categories)
const galleryItems = [
  // Bare/Raw Venue
  { filter: "bare", src: "Input/Diamond Lawn/PXL_20260308_090114026.jpg", caption: "Diamond Lawn - Raw Bare Yard View" },
  { filter: "bare", src: "Input/Diamond Lawn/PXL_20260308_090116389.jpg", caption: "Diamond Lawn - North Corner Lawn View" },
  { filter: "bare", src: "Input/Diamond Lawn/PXL_20260308_090130577.jpg", caption: "Diamond Lawn - Open Entrance Vista" },
  { filter: "bare", src: "Input/Covered Banquet & Dining Hall/PXL_20260308_085829852.jpg", caption: "Covered Banquet - Inside Column View" },
  { filter: "bare", src: "Input/Covered Banquet & Dining Hall/PXL_20260308_085846194.jpg", caption: "Covered Banquet - Spacious Hall Backstage" },
  { filter: "bare", src: "Input/Ritual Space/PXL_20260308_085907838.MP.jpg", caption: "Ritual Space - Temple Tree Lawn" },
  { filter: "bare", src: "Input/Ritual Space/PXL_20260308_090018934.jpg", caption: "Ritual Space - Sacred Mandir Platform" },
  { filter: "bare", src: "Input/Accommodation/PXL_20260308_085959241.jpg", caption: "Accommodation Room - Master Bed View" },
  { filter: "bare", src: "Input/Accommodation/PXL_20260308_090322055.jpg", caption: "Accommodation Room - Side Bed Suite" },
  { filter: "bare", src: "Input/Accommodation/PXL_20260308_090334622.jpg", caption: "Accommodation Room - Dressing Suite View" },

  // Weddings
  { filter: "wedding", src: "Output/Diamond Lawn/gg_diamond_1_marwari_wedding.png", caption: "Marwari Mandap Setup on Diamond Lawn" },
  { filter: "wedding", src: "Output/Diamond Lawn/gg_diamond_2_christian_wedding.png", caption: "Contemporary Christian Altar on Lawn" },
  { filter: "wedding", src: "Output/Diamond Lawn/gg_diamond_3_marwari_wedding_1773713988319.png", caption: "Royal Grand Marwari Wedding Theme" },
  { filter: "wedding", src: "Output/Ritual Space/gg_ritual_1_north_wedding.png", caption: "North Indian Wedding Altar in Mandir Garden" },
  { filter: "wedding", src: "Output/Ritual Space/gg_ritual_2_north_wedding_1773713456616.png", caption: "Intimate Canopy Wedding Setup" },

  // Sangeet & Party
  { filter: "sangeet", src: "Output/Diamond Lawn/gg_diamond_1_north_sangeet.png", caption: "Vibrant Stage Lighting for North Sangeet" },
  { filter: "sangeet", src: "Output/Diamond Lawn/gg_diamond_3_north_sangeet_1773713962191.png", caption: "Grand Stage trussing for Sangeet Night" },
  { filter: "sangeet", src: "Output/Accommodation/gg_accommodation_1_sangeet_prep.png", caption: "Vanity Makeup Room Decorated for Sangeet Prep" },

  // Receptions & Dining
  { filter: "reception", src: "Output/Diamond Lawn/gg_diamond_2_south_contemporary.png", caption: "Contemporary Reception Layout on Lawn" },
  { filter: "reception", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_marwari_reception.png", caption: "Luxury Banquet Feasts Layout" },
  { filter: "reception", src: "Output/Covered Banquet & Dining Hall/gg_banquet_2_marwari_reception_1773713267685.png", caption: "Royal Sit-Down Buffet Setup" },
  { filter: "reception", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_yele_oota.png", caption: "Yele Oota Traditional Serving Layout" },
  { filter: "reception", src: "Output/Covered Banquet & Dining Hall/gg_banquet_2_yele_oota_1773713180170.png", caption: "Organized Rows for Leaf Dining" },

  // Haldi & Mehendi
  { filter: "haldi", src: "Output/Diamond Lawn/gg_diamond_2_south_haldi.png", caption: "Yellow-themed Haldi Decor on Lawn" },
  { filter: "haldi", src: "Output/Ritual Space/gg_ritual_1_south_haldi.png", caption: "Traditional South Haldi Stage Altar" },
  { filter: "haldi", src: "Output/Ritual Space/gg_ritual_2_south_haldi_1773713379848.png", caption: "Cozy Mandap decorated for Haldi Ceremony" },
  { filter: "haldi", src: "Output/Ritual Space/gg_ritual_1_marwari_mehendi.png", caption: "Vibrant Low-Seating Diwan for Mehendi Day" },
  { filter: "haldi", src: "Output/Ritual Space/gg_ritual_2_marwari_mehendi_1773713407069.png", caption: "Colorful Umbrellas Decor for Outdoor Mehendi" },

  // Muhurthams
  { filter: "muhurtham", src: "Output/Diamond Lawn/gg_diamond_1_south_trad_muhurtham.png", caption: "Grand South Muhurtham Mandap layout" },
  { filter: "muhurtham", src: "Output/Diamond Lawn/gg_diamond_3_south_trad_summer_1773714019093.png", caption: "Traditional Mandap with Sun Canopies for Summer" },
  { filter: "muhurtham", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_south_lavish_muhurtham.png", caption: "Lavish Indoor stage decorated with traditional floral wall" },
  { filter: "muhurtham", src: "Output/Covered Banquet & Dining Hall/gg_banquet_2_south_muhurtham_1773713240709.png", caption: "Indoor Muhurtham Stage layout" },
  { filter: "muhurtham", src: "Output/Ritual Space/gg_ritual_1_south_muhurtham.png", caption: "Intimate Muhurtham Altar in Ritual Garden" },
  { filter: "muhurtham", src: "Output/Ritual Space/gg_ritual_2_south_muhurtham_1773713432039.png", caption: "Auspicious morning Muhurtham setup" },

  // Welcome & Stay
  { filter: "welcome", src: "Output/Accommodation/gg_accommodation_1_traditional_welcome.png", caption: "Room Threshold with marigold and mango leaves draping" },
  { filter: "welcome", src: "Output/Accommodation/gg_accommodation_2_traditional_welcome_1773713845803.png", caption: "Auspicious welcome setup for bridal room" },
  { filter: "welcome", src: "Output/Accommodation/gg_accommodation_3_traditional_welcome_1773715089579.png", caption: "Garland doorway threshold welcome" },
  { filter: "welcome", src: "Output/Accommodation/gg_accommodation_4_traditional_welcome_1773715135502.png", caption: "Luxury stay suite traditional entrance decor" },
  { filter: "welcome", src: "Output/Accommodation/gg_accommodation_2_bridal_prep_1773713868155.png", caption: "Luxury Dressing & makeup room prep layout" },
  { filter: "welcome", src: "Output/Accommodation/gg_accommodation_3_bridal_prep_1773715111639.png", caption: "Bridal Prep Vanity Table setup" },

  // Videos & Reels
  { filter: "videos", type: "video", src: "https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-mansion-and-gardens-41619-large.mp4", caption: "Venue Drone Walkthrough", thumb: "https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { filter: "videos", type: "video", src: "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-holding-hands-and-walking-in-a-garden-41584-large.mp4", caption: "Event Story / Bride & Groom Reel", thumb: "https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { filter: "videos", type: "video", src: "https://assets.mixkit.co/videos/preview/mixkit-dining-tables-in-a-large-empty-hall-41620-large.mp4", caption: "Banquet Hall Walkthrough", thumb: "https://images.pexels.com/photos/260686/pexels-photo-260686.jpeg?auto=compress&cs=tinysrgb&w=600" }
];

// 2.5 Packages Detailed Data
let packagesData = {
  "pkg-12h": {
    name: "12-Hour Auspicious Block",
    price: "₹1.2L",
    basePrice: 120000,
    duration: "12 Hours",
    description: "Perfect for intimate morning Muhurthams, traditional thread ceremonies, and short-duration family events.",
    variants: [
      { label: "Morning Auspicious Slot (6:00 AM - 6:00 PM)", priceAdj: 0 },
      { label: "Evening Celebration Slot (6:00 PM - 6:00 AM)", priceAdj: 10000 }
    ],
    spacesList: [
      { id: "ritual-space", name: "Ritual Space", deduction: 20000 },
      { id: "covered-banquet", name: "Covered Banquet & Hall", deduction: 40000 },
      { id: "accommodation", name: "2 Stay Suites (Rooms)", deduction: 15000 }
    ],
    inclusions: [
      "Access to Ritual Space and Banquet Dining Hall.",
      "2 Deluxe Rooms for bride/groom preparations.",
      "Basic cleaning and sanitization post-event.",
      "Electricity backup up to 30KV.",
      "Valet parking staff coordination."
    ],
    exclusions: [
      "External catering vendor fees.",
      "Flower and stage decoration materials.",
      "Concert sound systems & microphones.",
      "Municipal sound licensing permits."
    ]
  },
  "pkg-24h": {
    name: "24-Hour Full-Day Block",
    price: "₹2.2L",
    basePrice: 220000,
    duration: "24 Hours",
    description: "Ideal for standard full-day weddings, grand sangeet nights, or receptions spanning from morning to night.",
    variants: [
      { label: "Standard Full Day (9:00 AM - 9:00 AM)", priceAdj: 0 },
      { label: "Extended Night Slot (12:00 PM - 12:00 PM)", priceAdj: 20000 }
    ],
    spacesList: [
      { id: "diamond-lawn", name: "Diamond Lawn", deduction: 60000 },
      { id: "covered-banquet", name: "Covered Banquet & Hall", deduction: 40000 },
      { id: "accommodation", name: "5 Stay Suites (Rooms)", deduction: 30000 }
    ],
    inclusions: [
      "Access to Diamond Lawn and Banquet Dining Hall.",
      "5 Deluxe Rooms for family stay.",
      "Power backup up to 60KV.",
      "Valet staff coordination & 2 security guards.",
      "Basic staging frame & setup crew."
    ],
    exclusions: [
      "Catering food and beverages.",
      "Personalized flower decoration setups.",
      "Photography and cinematography services."
    ]
  },
  "pkg-36h": {
    name: "36-Hour Wedding & Sangeet Block",
    price: "₹3.2L",
    basePrice: 320000,
    duration: "36 Hours",
    description: "Designed for couples hosting a grand evening Sangeet followed by a traditional morning Muhurtham and lunch feast.",
    variants: [
      { label: "Sangeet Evening + Wedding Day", priceAdj: 0 },
      { label: "Wedding Day + Reception Next Day", priceAdj: 15000 }
    ],
    spacesList: [
      { id: "diamond-lawn", name: "Diamond Lawn", deduction: 60000 },
      { id: "covered-banquet", name: "Covered Banquet & Hall", deduction: 40000 },
      { id: "ritual-space", name: "Ritual Space", deduction: 20000 },
      { id: "accommodation", name: "10 Stay Suites (Rooms)", deduction: 45000 }
    ],
    inclusions: [
      "Full venue access (Lawn, Banquet Hall, Ritual Space).",
      "10 Deluxe Stay Rooms for guests.",
      "Multi-space cleanup crew.",
      "Power backup up to 80KV.",
      "4 Security guards.",
      "Makeup vanity room setup access."
    ],
    exclusions: [
      "Catering raw materials & chefs cost.",
      "Custom floral styling and stage structures.",
      "External event manager fees."
    ]
  },
  "pkg-48h": {
    name: "48-Hour Grand Weekend Block",
    price: "₹4.2L",
    basePrice: 420000,
    duration: "48 Hours",
    description: "The ultimate luxury package covering welcome feasts, mehendi, sangeet, traditional wedding, and farewell reception.",
    variants: [
      { label: "Standard Weekend Buyout (Sat-Sun)", priceAdj: 0 },
      { label: "Holiday Extended Buyout (Fri-Sun)", priceAdj: 30000 }
    ],
    spacesList: [
      { id: "diamond-lawn", name: "Diamond Lawn", deduction: 60000 },
      { id: "covered-banquet", name: "Covered Banquet & Hall", deduction: 40000 },
      { id: "ritual-space", name: "Ritual Space", deduction: 20000 },
      { id: "accommodation", name: "All 20 Stay Suites (Rooms)", deduction: 80000 }
    ],
    inclusions: [
      "Exclusively private full property rental (48 hours).",
      "All 20 Deluxe Stay Rooms.",
      "Dedicated onsite property supervisor.",
      "Full valet parking staff.",
      "Power backup up to 100KV.",
      "6 Security guards.",
      "Complementary bride & groom suite styling."
    ],
    exclusions: [
      "Custom menu planning cost.",
      "Floral decorations and structural sets.",
      "Alcohol license processing permit fees."
    ]
  }
};

// 3. Global State Variables
let activeSpaceIndex = 0;
let selectedDateStr = "";
let lightboxImagesList = [];
let lightboxActiveIndex = 0;
let currentPkgId = "";
let customizedTotalPrice = 0;
let customizedPackageSummary = {};

// 4. Simulated Logger helper
function logEvent(message, type = "system") {
  const stream = document.getElementById("logStream");
  if (!stream) return;
  const time = new Date().toLocaleTimeString();
  const entry = document.createElement("div");
  entry.className = `log-entry ${type}`;
  entry.innerHTML = `[${time}] ${message}`;
  stream.appendChild(entry);
  stream.scrollTop = stream.scrollHeight;
}

// 5. Multi-Venue Marketplace Dataset
const venuesDataset = [
  {
    id: "grape-garden",
    name: "The Grape Garden",
    type: "Premium Heritage Lawns & Banquet",
    rating: "4.9",
    reviews: "142",
    location: "Off Sarjapur Road, BLR",
    capacity: "100 - 1500 guests",
    minCapacity: 100,
    maxCapacity: 1500,
    thumbnail: "Output/Diamond Lawn/gg_diamond_1_south_lavish_day.png",
    price: "₹1.2L - ₹4.2L",
    tags: ["social", "corporate", "weekend", "popular"],
    mapX: 180,
    mapY: 80,
    allowedEvents: "Weddings, Sangeet, Receptions, Galas, Retreats",
    description: "Nestled on a sprawling suburban vineyard, The Grape Garden balances rustic stone aesthetics with grand luxury. Featuring majestic ancient pillars, elegant water basins, and rolling green yards, it sets a magnificent stage for unforgettable weddings, sangeets, and ceremonies.",
    badges: ["🍷 Vineyard Backdrop", "🍲 Catering Allowed", "🚗 200+ Car Valet", "💒 20 Guest Rooms"]
  },
  {
    id: "samavana",
    name: "Samavana Forest",
    type: "Mystic Forest Clearing & Lawn",
    rating: "4.8",
    reviews: "98",
    location: "Kanakapura Road, BLR",
    capacity: "200 - 2000 guests",
    minCapacity: 200,
    maxCapacity: 2000,
    thumbnail: "https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=600",
    price: "₹2.0L - ₹6.5L",
    tags: ["social", "corporate", "weekend", "new"],
    mapX: 80,
    mapY: 130,
    allowedEvents: "Weddings, Receptions, Concerts, Team Building",
    description: "Samavana is a serene forest-themed venue nestled under tall mahogany trees. Ideal for huge gatherings and outdoor music nights, combining a raw jungle ambiance with luxury glamping accommodations.",
    badges: ["🌲 Mahogany Canopy", "🏕️ Luxury Glamping", "🔥 Large Bonfire Pit", "🎸 Stage Acoustic Setup"]
  },
  {
    id: "amore-collective",
    name: "Amore Collective",
    type: "Boutique Poolside Luxury Villa",
    rating: "4.7",
    reviews: "76",
    location: "Yelahanka, BLR",
    capacity: "50 - 400 guests",
    minCapacity: 50,
    maxCapacity: 400,
    thumbnail: "https://images.pexels.com/photos/221506/pexels-photo-221506.jpeg?auto=compress&cs=tinysrgb&w=600",
    price: "₹1.5L - ₹3.5L",
    tags: ["social", "weekend", "popular"],
    mapX: 220,
    mapY: 30,
    allowedEvents: "Poolside Cocktail, Mehendi, Corporate Lunches",
    description: "A boutique luxury villa offering a gorgeous swimming pool deck and curated modern architecture. The ultimate place for high-end cocktail parties, bride-to-be gatherings, and private DJ nights.",
    badges: ["🏊 Poolside Deck", "🍹 Cocktail Bar Layout", "🛏️ 5 Luxury Suites", "🎧 JBL Sound rig"]
  },
  {
    id: "stone-palace",
    name: "The Stone Palace",
    type: "Royal Heritage Castle & Lawn",
    rating: "4.9",
    reviews: "114",
    location: "Devanahalli, BLR",
    capacity: "500 - 3000 guests",
    minCapacity: 500,
    maxCapacity: 3000,
    thumbnail: "https://images.pexels.com/photos/256150/pexels-photo-256150.jpeg?auto=compress&cs=tinysrgb&w=600",
    price: "₹3.5L - ₹10.0L",
    tags: ["social", "corporate", "popular"],
    mapX: 250,
    mapY: 10,
    allowedEvents: "Grand Weddings, Receptions, Gala Award Ceremonies",
    description: "A breathtaking fort-style castle built with dressed block stones. Host majestic royal weddings and huge corporate annual conferences with high security and custom lighting schemes.",
    badges: ["🏰 Castle Frontage", "🛡️ High-End Security", "🚗 500+ Valet Parking", "🍖 Live Royal Kitchens"]
  },
  {
    id: "emerald-meadows",
    name: "Emerald Meadows",
    type: "Lush Golf Estate & Banquet",
    rating: "4.6",
    reviews: "64",
    location: "Whitefield, BLR",
    capacity: "100 - 1000 guests",
    minCapacity: 100,
    maxCapacity: 1000,
    thumbnail: "https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=600",
    price: "₹1.8L - ₹5.0L",
    tags: ["corporate", "social", "weekend"],
    mapX: 320,
    mapY: 90,
    allowedEvents: "Conferences, Seminars, Golf retreats, Social Feasts",
    description: "Emerald Meadows offers wide panoramic golf field views. Features an indoor air-controlled glass dining hall alongside rolling greens, perfect for corporate team building and open lunches.",
    badges: ["🏌️ Golf Views", "🏛️ Glass Dining Hall", "🔌 Smart Screen Setup", "🍲 Multi-Cuisine Catering"]
  },
  {
    id: "glass-house",
    name: "The Glass House",
    type: "Modern Conservatory & Indoor Hall",
    rating: "4.5",
    reviews: "42",
    location: "Electronic City, BLR",
    capacity: "50 - 300 guests",
    minCapacity: 50,
    maxCapacity: 300,
    thumbnail: "https://images.pexels.com/photos/5638812/pexels-photo-5638812.jpeg?auto=compress&cs=tinysrgb&w=600",
    price: "₹1.0L - ₹3.0L",
    tags: ["corporate", "weekend", "new"],
    mapX: 190,
    mapY: 140,
    allowedEvents: "Product Launches, Press Meets, Corporate Dinners",
    description: "An architectural marvel completely built from glass panes and iron beams. Perfect for premium product launches, tech team dinners, and press conferences under the starry night sky.",
    badges: ["🔮 360 Glass Dome", "💡 Neon Lighting Setup", "🎙️ High-End AV System", "📶 High-Speed WiFi Grid"]
  }
];

let activeVenueId = "grape-garden";

// Helper generator functions for dynamic venues mapping
function getVenueSpaces(venueId) {
  if (venueId === "grape-garden") {
    return [
      {
        id: "diamond-lawn",
        name: "Diamond Lawn",
        type: "Large Multi-Purpose Outdoor Lawn",
        capacity: "800 - 1500 guests",
        allowedCommunities: "South Indian, Marwari, North Indian",
        allowedEvents: "Weddings, Sangeet, Receptions, Large Functions",
        physicsNotes: "For summer months, sun protection (canopies/tents) is highly recommended. For winters, open-air setups work beautifully.",
        walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-mansion-and-gardens-41619-large.mp4",
        decorOptions: [
          { label: "Bare Lawn", tag: "Bare Space", src: "Input/Diamond Lawn/PXL_20260308_090114026.jpg", caption: "Standard empty lawn view before setup." },
          { label: "Marwari Wedding", tag: "Marwari Wedding", src: "Output/Diamond Lawn/gg_diamond_1_marwari_wedding.png", caption: "Decorated with luxury mandap & floral setup." },
          { label: "North Sangeet", tag: "North Indian Sangeet", src: "Output/Diamond Lawn/gg_diamond_1_north_sangeet.png", caption: "Vibrant lighting & premium stage backdrop." },
          { label: "South Lavish Day", tag: "South Indian Lavish Day", src: "Output/Diamond Lawn/gg_diamond_1_south_lavish_day.png", caption: "Traditional day setup with heavy fresh flowers." }
        ]
      },
      {
        id: "covered-banquet",
        name: "Covered Banquet & Dining Hall",
        type: "Covered Multi-Purpose Hall",
        capacity: "300 - 800 guests",
        allowedCommunities: "South Indian, Marwari, North Indian",
        allowedEvents: "Muhurtham, Muhurtham Lunches, Receptions, Dining, Engagements",
        physicsNotes: "Enclosed air-cooled spacing with polished flooring. Outstanding acoustic control for music and speeches.",
        walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-dining-tables-in-a-large-empty-hall-41620-large.mp4",
        decorOptions: [
          { label: "Bare Hall", tag: "Bare Space", src: "Input/Covered Banquet & Dining Hall/PXL_20260308_085829852.jpg", caption: "Clear dining space awaiting table/buffet layout." },
          { label: "Marwari Reception", tag: "Marwari Reception", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_marwari_reception.png", caption: "Elegant sit-down banquet tables with warm uplighting." },
          { label: "North Buffet", tag: "North Indian Buffet", src: "Output/Covered Banquet & Dining Hall/gg_banquet_1_north_buffet.png", caption: "Modern food court & premium counters setup." }
        ]
      },
      {
        id: "ritual-space",
        name: "Ritual Space",
        type: "Small lawn with Mandir",
        capacity: "100 - 300 guests",
        allowedCommunities: "South Indian, Marwari, North Indian",
        allowedEvents: "Muhurtham, Wedding Ceremony, Haldi, Mehendi",
        physicsNotes: "Intelligently scale mandap vs basic decor based on spatial layout. Nestled next to the main temple complex.",
        walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-wedding-altar-with-bouquets-under-the-trees-41589-large.mp4",
        decorOptions: [
          { label: "Bare Space", tag: "Bare Space", src: "Input/Ritual Space/PXL_20260308_085907838.MP.jpg", caption: "Intimate temple garden backdrop." },
          { label: "South Haldi", tag: "South Indian Haldi", src: "Output/Ritual Space/gg_ritual_1_south_haldi.png", caption: "Yellow theme drapes and flower pot setup." },
          { label: "Trad Muhurtham", tag: "South Indian Muhurtham", src: "Output/Ritual Space/gg_ritual_1_south_muhurtham.png", caption: "Holy fire homam altar with traditional banana leaf details." }
        ]
      },
      {
        id: "accommodation",
        name: "Accommodation (Suites)",
        type: "Luxury Rooms & Suites",
        capacity: "20 Deluxe Rooms Available",
        allowedCommunities: "All Communities",
        allowedEvents: "Basic Decor, Bridal Preparation, Stay",
        physicsNotes: "Air-conditioned rooms with luxury en-suite bathrooms. Includes a dedicated studio makeup room.",
        walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-sunlight-on-a-luxurious-hotel-bedroom-44399-large.mp4",
        decorOptions: [
          { label: "Bare Room", tag: "Bare Space", src: "Input/Accommodation/PXL_20260308_085959241.jpg", caption: "Spacious master bedroom view." },
          { label: "Traditional Welcome", tag: "Traditional Welcome", src: "Output/Accommodation/gg_accommodation_1_traditional_welcome.png", caption: "Room threshold decorated with mango leaves and marigold garlands." }
        ]
      }
    ];
  } else {
    const venue = venuesDataset.find(v => v.id === venueId) || venuesDataset[0];
    return [
      {
        id: "main-lawn",
        name: `${venue.name} Lawn`,
        type: "Grand Outdoor Lawn",
        capacity: venue.capacity,
        allowedCommunities: "All Communities",
        allowedEvents: "Weddings, Receptions, Parties, Corporate Events",
        physicsNotes: "Open layout suitable for premium decorations and grand buffet setups.",
        walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-mansion-and-gardens-41619-large.mp4",
        decorOptions: [
          { label: "Standard Setup", tag: "Lawn Space", src: venue.thumbnail, caption: "Default premium layout style." }
        ]
      },
      {
        id: "banquet-hall",
        name: `${venue.name} Banquet Hall`,
        type: "Enclosed Air-Conditioned Hall",
        capacity: "100 - 500 guests",
        allowedCommunities: "All Communities",
        allowedEvents: "Conferences, Seminars, Gala Dinners",
        physicsNotes: "Equipped with state-of-the-art acoustic panels and projection grids.",
        walkthroughVideo: "https://assets.mixkit.co/videos/preview/mixkit-dining-tables-in-a-large-empty-hall-41620-large.mp4",
        decorOptions: [
          { label: "Empty Hall", tag: "Bare Banquet", src: "Input/Covered Banquet & Dining Hall/PXL_20260308_085829852.jpg", caption: "Spacious banquet ready for table layouts." }
        ]
      }
    ];
  }
}

function getVenuePackages(venueId) {
  if (venueId === "grape-garden") {
    return {
      "pkg-12h": {
        name: "12-Hour Auspicious Block",
        price: "₹1.2L",
        basePrice: 120000,
        duration: "12 Hours",
        description: "Perfect for intimate morning Muhurthams, traditional thread ceremonies, and short-duration family events.",
        variants: [
          { label: "Morning Auspicious Slot (6:00 AM - 6:00 PM)", priceAdj: 0 },
          { label: "Evening Celebration Slot (6:00 PM - 6:00 AM)", priceAdj: 10000 }
        ],
        spacesList: [
          { id: "ritual-space", name: "Ritual Space", deduction: 20000 },
          { id: "covered-banquet", name: "Covered Banquet & Hall", deduction: 40000 }
        ],
        inclusions: ["Access to Ritual Space and Banquet Dining Hall.", "2 Deluxe Rooms for preparations.", "Basic cleaning services."],
        exclusions: ["External catering vendor fees.", "Stage decoration materials."]
      },
      "pkg-24h": {
        name: "24-Hour Full-Day Block",
        price: "₹2.2L",
        basePrice: 220000,
        duration: "24 Hours",
        description: "Ideal for standard full-day weddings, grand sangeet nights, or receptions.",
        variants: [
          { label: "Standard Full Day (9:00 AM - 9:00 AM)", priceAdj: 0 },
          { label: "Extended Night Slot (12:00 PM - 12:00 PM)", priceAdj: 20000 }
        ],
        spacesList: [
          { id: "diamond-lawn", name: "Diamond Lawn", deduction: 60000 },
          { id: "covered-banquet", name: "Covered Banquet & Hall", deduction: 40000 }
        ],
        inclusions: ["Full 24-hour estate buyout.", "Cleanups and safety team.", "Valet coordination."],
        exclusions: ["Catering costs.", "Municipal sound license permit."]
      }
    };
  } else {
    const venue = venuesDataset.find(v => v.id === venueId) || venuesDataset[0];
    return {
      "pkg-12h": {
        name: "12-Hour Block",
        price: "₹1.5L",
        basePrice: 150000,
        duration: "12 Hours",
        description: "Short duration block suitable for corporate meetings or intimate gatherings.",
        variants: [
          { label: "Daytime Slot (9:00 AM - 9:00 PM)", priceAdj: 0 }
        ],
        spacesList: [
          { id: "main-lawn", name: `${venue.name} Lawn`, deduction: 30000 }
        ],
        inclusions: ["Venue spaces access.", "Air conditioning.", "Basic support team."],
        exclusions: ["Catering.", "Decorations."]
      },
      "pkg-24h": {
        name: "24-Hour Buyout",
        price: "₹2.8L",
        basePrice: 280000,
        duration: "24 Hours",
        description: "Full day access to all event lawn areas and stay suites.",
        variants: [
          { label: "Full Day (12:00 PM - 12:00 PM)", priceAdj: 0 }
        ],
        spacesList: [
          { id: "main-lawn", name: `${venue.name} Lawn`, deduction: 50000 },
          { id: "banquet-hall", name: "Banquet Hall", deduction: 40000 }
        ],
        inclusions: ["Full day estate access.", "Power backup.", "Cleaning support."],
        exclusions: ["Special sound systems.", "Event licenses."]
      }
    };
  }
}

// Generate a horizontal listing card
function createVenueCard(venue) {
  const card = document.createElement("div");
  card.className = "venue-card-mini";
  card.innerHTML = `
    <div class="venue-card-thumb" style="background-image: url('${venue.thumbnail}')">
      <div class="venue-card-badge">${venue.type.split(" ")[0]}</div>
    </div>
    <div class="venue-card-body">
      <div class="venue-card-title">${venue.name}</div>
      <div class="venue-card-meta">
        <span class="venue-card-rating">★ ${venue.rating}</span>
        <span>${venue.location.split(",")[0]}</span>
      </div>
      <div class="venue-card-meta" style="margin-bottom: 0;">
        <span style="font-size: 0.62rem;">Cap: ${venue.capacity.replace(" guests", "")}</span>
        <span class="venue-card-price">${venue.price}</span>
      </div>
    </div>
  `;
  card.addEventListener("click", () => {
    loadVenueDetails(venue.id);
  });
  return card;
}

// Render marketplace scroll sections
function renderMarketplace() {
  const categories = ["weekend", "corporate", "social", "popular", "new"];
  categories.forEach(cat => {
    const container = document.getElementById(`sec-${cat}`);
    if (!container) return;
    container.innerHTML = "";
    
    const filtered = venuesDataset.filter(v => v.tags.includes(cat));
    filtered.forEach(venue => {
      container.appendChild(createVenueCard(venue));
    });
  });
}

// Navigation flow: Homepage to Details
function loadVenueDetails(venueId) {
  const venue = venuesDataset.find(v => v.id === venueId);
  if (!venue) return;
  activeVenueId = venueId;

  // Swap global data variables
  spacesData = getVenueSpaces(venueId);
  packagesData = getVenuePackages(venueId);

  // Toggle visible container
  document.getElementById("homepageScreen").style.display = "none";
  document.getElementById("venueDetailScreen").style.display = "block";
  
  // Update header buttons
  document.getElementById("backToHomeBtn").style.display = "block";
  document.getElementById("headerTrust").style.display = "none";

  // Re-enable detail sticky footer
  const stickyFooter = document.querySelector(".sticky-cta-footer");
  if (stickyFooter) stickyFooter.style.display = "flex";

  // Dynamically update venue detail elements:
  const titleEl = document.querySelector(".hero-venue-title");
  if (titleEl) titleEl.innerText = venue.name;
  
  const ratingEl = document.querySelector(".rating-badge span");
  if (ratingEl) ratingEl.innerText = `★ ${venue.rating} (${venue.reviews} Reviews)`;
  
  const capVal = document.querySelector(".metadata-item:nth-child(2) .value");
  if (capVal) capVal.innerText = venue.capacity;

  const locVal = document.querySelector(".metadata-item:nth-child(1) .value a");
  if (locVal) locVal.innerText = venue.location;
  
  const descEl = document.querySelector(".persuasive-description");
  if (descEl) descEl.innerText = venue.description;
  
  const badgeRow = document.querySelector(".highlight-badges-row");
  if (badgeRow && venue.badges) {
    badgeRow.innerHTML = venue.badges.map(b => `<span class="highlight-badge">${b}</span>`).join("");
  }

  // Update Hero Slides
  const slides = document.querySelectorAll(".hero-slide");
  if (slides.length >= 3) {
    slides[0].style.backgroundImage = `url('${venue.thumbnail}')`;
    slides[1].style.backgroundImage = `url('https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=600')`;
    slides[2].style.backgroundImage = `url('https://images.pexels.com/photos/221506/pexels-photo-221506.jpeg?auto=compress&cs=tinysrgb&w=600')`;
  }

  // Hide or display extra space cards based on active spaces length
  const spaceCards = document.querySelectorAll(".space-card-stacked");
  spaceCards.forEach((card, idx) => {
    if (idx < spacesData.length) {
      const spaceObj = spacesData[idx];
      card.style.display = "flex";
      
      const thumb = card.querySelector(".space-card-thumb");
      if (thumb && spaceObj.decorOptions && spaceObj.decorOptions[0]) {
        thumb.style.backgroundImage = `url('${spaceObj.decorOptions[0].src}')`;
      }
      
      const typeEl = card.querySelector(".space-card-type");
      if (typeEl) typeEl.innerText = spaceObj.type;
      
      const nameEl = card.querySelector(".space-card-name");
      if (nameEl) nameEl.innerText = spaceObj.name;
      
      const capEl = card.querySelector(".space-card-footer span");
      if (capEl) capEl.innerText = `Capacity: ${spaceObj.capacity.replace(" guests", "")}`;
    } else {
      card.style.display = "none";
    }
  });

  // Display packages based on active packages list
  const pkgCards = document.querySelectorAll(".packages-grid .package-card");
  pkgCards.forEach(card => {
    const pkgId = card.id;
    if (packagesData[pkgId]) {
      card.style.display = "flex";
      const priceText = card.querySelector(".discounted-rate");
      if (priceText) priceText.innerText = packagesData[pkgId].price;
      const descText = card.querySelector(".package-desc");
      if (descText) descText.innerText = packagesData[pkgId].description;
    } else {
      card.style.display = "none";
    }
  });

  // Update Fold 5 location address
  const addressEl = document.querySelector(".map-address");
  if (addressEl) addressEl.innerText = venue.location;

  // Scroll details back to top
  const viewport = document.getElementById("appViewport");
  if (viewport) viewport.scrollTop = 0;

  logEvent(`User loaded details view for: ${venue.name}`, "user");
}

function goBackToHomepage() {
  document.getElementById("homepageScreen").style.display = "block";
  document.getElementById("venueDetailScreen").style.display = "none";
  
  document.getElementById("backToHomeBtn").style.display = "none";
  document.getElementById("headerTrust").style.display = "block";

  // Hide sticky CTA
  const stickyFooter = document.querySelector(".sticky-cta-footer");
  if (stickyFooter) stickyFooter.style.display = "none";

  logEvent("User returned to marketplace homepage.", "user");
}

// Search dynamic filters
function searchMarketplace(event) {
  if (event) event.preventDefault();
  
  const searchDateVal = document.getElementById("searchDate").value;
  const guestsCount = parseInt(document.getElementById("searchGuests").value) || 0;
  const areaVal = document.getElementById("searchArea").value;
  const selectEl = document.getElementById("searchEventType");
  const selectedOption = selectEl.options[selectEl.selectedIndex];
  const category = selectedOption ? (selectedOption.getAttribute("data-category") || "social") : "social";
  const eventVal = selectEl.value;
  
  logEvent(`User search queries: Date: ${searchDateVal}, Guests: ${guestsCount}, Area: ${areaVal}, Event: ${eventVal} (${category})`, "user");
  
  // Filter venues dataset based on category, capacity bounds, and area region
  const results = venuesDataset.filter(venue => {
    const categoryMatch = venue.tags.includes(category);
    const capacityMatch = (guestsCount >= venue.minCapacity && guestsCount <= venue.maxCapacity);
    const areaMatch = (areaVal === "all" || venue.location.includes(areaVal));
    return categoryMatch && capacityMatch && areaMatch;
  });
  
  // Populate results grid
  const resultsSection = document.getElementById("searchResultsSection");
  const resultsGrid = document.getElementById("searchResultsGrid");
  const mapContainer = document.getElementById("searchMapContainer");
  
  if (resultsSection && resultsGrid) {
    resultsGrid.innerHTML = "";
    if (results.length === 0) {
      resultsGrid.innerHTML = `<div style="grid-column: span 2; text-align: center; font-size: 0.75rem; color: var(--text-muted); padding: 20px 0;">No matching venues found for these limits. Try adjusting capacity!</div>`;
    } else {
      results.forEach(venue => {
        resultsGrid.appendChild(createVenueCard(venue));
      });
    }
    resultsSection.style.display = "block";
  }
  
  // Trigger map plotting
  if (mapContainer) {
    mapContainer.style.display = "block";
    plotMapMarkers(results);
  }
  
  // Scroll to results section
  resultsSection.scrollIntoView({ behavior: "smooth" });
}

function clearSearchFilter() {
  document.getElementById("marketplaceSearchForm").reset();
  document.getElementById("searchDate").valueAsDate = new Date();
  
  const resultsSection = document.getElementById("searchResultsSection");
  const mapContainer = document.getElementById("searchMapContainer");
  
  if (resultsSection) resultsSection.style.display = "none";
  if (mapContainer) mapContainer.style.display = "none";
  
  logEvent("User cleared search filters.", "user");
}

function plotMapMarkers(filteredVenues) {
  const group = document.getElementById("mapMarkersGroup");
  if (!group) return;
  group.innerHTML = "";
  
  filteredVenues.forEach(venue => {
    const pin = document.createElementNS("http://www.w3.org/2000/svg", "g");
    pin.setAttribute("class", "map-pin");
    pin.setAttribute("transform", `translate(${venue.mapX}, ${venue.mapY})`);
    
    // Ambient pulse ring
    const pulse = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    pulse.setAttribute("cx", "0");
    pulse.setAttribute("cy", "0");
    pulse.setAttribute("r", "10");
    pulse.setAttribute("fill", "var(--gold)");
    pulse.setAttribute("opacity", "0.4");
    pulse.setAttribute("class", "ping-circle");
    pin.appendChild(pulse);
    
    // Core marker point
    const center = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    center.setAttribute("cx", "0");
    center.setAttribute("cy", "0");
    center.setAttribute("r", "5");
    center.setAttribute("fill", "var(--gold)");
    pin.appendChild(center);
    
    // Venue name label tooltip
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", "8");
    label.setAttribute("y", "3");
    label.setAttribute("fill", "#fff");
    label.style.fontSize = "7px";
    label.style.fontWeight = "700";
    label.style.fontFamily = "var(--font-display)";
    label.style.textShadow = "0 1px 4px #000";
    label.textContent = venue.name.split(" ")[0];
    pin.appendChild(label);
    
    pin.addEventListener("click", () => {
      loadVenueDetails(venue.id);
    });
    
    group.appendChild(pin);
  });
}

// 5. Initializer Function
window.addEventListener("DOMContentLoaded", () => {
  logEvent("Venue Sutr client-side application loaded.", "system");
  logEvent("Initializing 'SutrVerse' marketplace repositories.", "system");

  // Populate hero sliders
  initHeroSlider();

  // Populate horizontal sections on homepage
  renderMarketplace();

  // Set default search date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const searchDateInput = document.getElementById("searchDate");
  if (searchDateInput) searchDateInput.valueAsDate = tomorrow;

  // Attach event listeners
  setupEventListeners();

  logEvent("Venue Sutr engine fully operational. Explore the marketplace home!", "system");
});

// 6. Immersive Hero Slider (Fold 1)
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  let currentSlide = 0;

  // Rotation interval
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
    
    // Update dots
    const dots = document.querySelectorAll(".indicator-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  }, 4000);
}

// 7. Space Bottom Sheet controller (Fold 2 triggers)
function openSpaceSheet(index) {
  activeSpaceIndex = index;
  const space = spacesData[activeSpaceIndex];
  
  const overlay = document.getElementById("sheetOverlay");
  const sheet = document.getElementById("sheet");
  if (!overlay || !sheet) return;

  logEvent(`Opening details for space: ${space.name}`, "action");

  // Populate basic text details
  document.getElementById("sheetSpaceTitle").innerText = space.name;
  document.getElementById("sheetSpaceType").innerText = space.type;
  document.getElementById("sheetSpecCapacity").innerText = space.capacity;
  document.getElementById("sheetSpecType").innerText = space.type;
  document.getElementById("sheetSpecCommunities").innerText = space.allowedCommunities;
  document.getElementById("sheetSpecEvents").innerText = space.allowedEvents;
  document.getElementById("sheetPhysicsNotes").innerHTML = `<strong>Spatial Note:</strong> ${space.physicsNotes}`;

  // Populate bullet points
  const bulletList = document.getElementById("sheetBulletList");
  bulletList.innerHTML = "";
  if (space.id === "diamond-lawn") {
    bulletList.innerHTML = `
      <li>Ideal for premium grand traditional weddings with mandap installations.</li>
      <li>Vast open air backdrop, perfect for drone shoots and twilight events.</li>
      <li>Highly compatible with heavy luxury trussing and modern concert sound grids.</li>
    `;
  } else if (space.id === "covered-banquet") {
    bulletList.innerHTML = `
      <li>Air-cooled design suited for hot Bangalore summer day functions.</li>
      <li>Flexible dining layouts featuring a dedicated wash zone block.</li>
      <li>Seamless integration with multi-tier stage lighting backdrops.</li>
    `;
  } else if (space.id === "ritual-space") {
    bulletList.innerHTML = `
      <li>Authentic, spiritual setup situated right by the local temple tree.</li>
      <li>Ideal for Haldi, Mehendi, or auspicious morning Muhurthams.</li>
      <li>Cozy environment supporting custom marigold and floral drapes.</li>
    `;
  } else {
    bulletList.innerHTML = `
      <li>Fully furnished luxury rooms for premium bridal staying.</li>
      <li>Frictionless key card access with heavy security checks.</li>
      <li>Fitted with dynamic studio lighting and styling mirror frames.</li>
    `;
  }

  // Populate Decor Selection Tabs
  const tabRow = document.getElementById("decorTabs");
  tabRow.innerHTML = "";

  const carousel = document.getElementById("sheetCarousel");
  carousel.innerHTML = "";

  const videoPlayer = document.getElementById("sheetWalkthroughVideo");
  if (videoPlayer) {
    videoPlayer.style.display = "none";
    videoPlayer.pause();
    videoPlayer.src = "";
  }

  space.decorOptions.forEach((option, idx) => {
    // Create tab button
    const btn = document.createElement("button");
    btn.className = `decor-tab ${idx === 0 ? 'active' : ''}`;
    btn.innerText = option.label;
    btn.addEventListener("click", () => {
      // Toggle tabs
      tabRow.querySelectorAll(".decor-tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");

      // Hide and pause video
      if (videoPlayer) {
        videoPlayer.style.display = "none";
        videoPlayer.pause();
      }

      // Swap carousel view
      carousel.querySelectorAll(".sheet-carousel-img").forEach((img) => img.classList.remove("active"));
      const targetImg = carousel.querySelector(`#img-opt-${idx}`);
      if (targetImg) targetImg.classList.add("active");

      // Update caption & badges
      document.getElementById("sheetCarouselCaption").innerText = option.caption;
      document.getElementById("sheetImageBadge").innerText = option.tag;

      logEvent(`User toggled decor visualization to: ${option.label}`, "user");
    });
    tabRow.appendChild(btn);

    // Create Carousel Image
    const img = document.createElement("div");
    img.id = `img-opt-${idx}`;
    img.className = `sheet-carousel-img ${idx === 0 ? 'active' : ''}`;
    img.style.backgroundImage = `url('${option.src}')`;
    carousel.appendChild(img);
  });

  // Render video walkthrough tab if configured
  if (space.walkthroughVideo) {
    const videoBtn = document.createElement("button");
    videoBtn.className = "decor-tab";
    videoBtn.innerText = "🎥 Video Walkthrough";
    videoBtn.addEventListener("click", () => {
      tabRow.querySelectorAll(".decor-tab").forEach((t) => t.classList.remove("active"));
      videoBtn.classList.add("active");

      // Hide all images in carousel
      carousel.querySelectorAll(".sheet-carousel-img").forEach((img) => img.classList.remove("active"));

      // Play video
      if (videoPlayer) {
        videoPlayer.src = space.walkthroughVideo;
        videoPlayer.style.display = "block";
        videoPlayer.play().catch(err => console.log("Video autoplay blocked: ", err));
      }

      document.getElementById("sheetCarouselCaption").innerText = `Walkthrough tour of ${space.name}.`;
      document.getElementById("sheetImageBadge").innerText = "Walkthrough Tour";

      logEvent(`User opened video walkthrough for: ${space.name}`, "user");
    });
    tabRow.appendChild(videoBtn);
  }

  // Set default caption & badge
  document.getElementById("sheetCarouselCaption").innerText = space.decorOptions[0].caption;
  document.getElementById("sheetImageBadge").innerText = space.decorOptions[0].tag;

  // Set next space text
  const nextIdx = (activeSpaceIndex + 1) % spacesData.length;
  document.getElementById("nextSpaceBtnText").innerText = `View Next Space: ${spacesData[nextIdx].name} ➔`;

  // Activate CSS classes to slide up bottom sheet
  overlay.classList.add("active");
  sheet.classList.add("active");
}

function closeSpaceSheet() {
  const overlay = document.getElementById("sheetOverlay");
  const sheet = document.getElementById("sheet");
  if (!overlay || !sheet) return;

  overlay.classList.remove("active");
  sheet.classList.remove("active");

  const videoPlayer = document.getElementById("sheetWalkthroughVideo");
  if (videoPlayer) {
    videoPlayer.pause();
    videoPlayer.src = "";
  }
}

function viewNextSpace() {
  const sheet = document.getElementById("sheet");
  if (!sheet) return;

  // Slide down transition
  sheet.classList.remove("active");

  setTimeout(() => {
    const nextIdx = (activeSpaceIndex + 1) % spacesData.length;
    openSpaceSheet(nextIdx);
  }, 450); // Match CSS transition duration
}

// 8. Interactive Modals Engine (Quote Form & Date Checkout)
function openModal(modalId) {
  // Close space details if open
  closeSpaceSheet();

  const overlay = document.getElementById("modalOverlay");
  const modal = document.getElementById(modalId);
  if (!overlay || !modal) return;

  // Hide all sheets inside the modal first
  document.querySelectorAll(".modal-sheet").forEach((s) => s.style.display = "none");
  
  // Show target modal sheet
  if (modalId === "packageDetailsModal" || modalId === "hostChatModal") {
    modal.style.display = "flex";
  } else {
    modal.style.display = "block";
  }
  
  // Reset fields to success display if they exist
  const formContent = modal.querySelector(".modal-form-content");
  if (formContent) formContent.style.display = "block";
  
  const successCard = modal.querySelector(".success-screen");
  if (successCard) successCard.style.display = "none";

  // Pre-fill date if selected
  if (selectedDateStr) {
    const checkDateVal = document.getElementById("checkDateVal");
    const blockDateInput = document.getElementById("blockDate");
    if (checkDateVal) checkDateVal.value = selectedDateStr;
    if (blockDateInput) blockDateInput.value = selectedDateStr;
  }

  // If opening gallery, initialize it to Bare Venue
  if (modalId === "galleryModal") {
    // Reset active filters
    document.querySelectorAll("#galleryFilters .gallery-filter-tab").forEach(tab => {
      tab.classList.toggle("active", tab.getAttribute("data-filter") === "bare");
    });
    renderGallery("bare");
  }

  // If opening host chat, reset input field & button states
  if (modalId === "hostChatModal") {
    const sendBtn = document.getElementById("sendHostMsgBtn");
    sendBtn.style.display = "block";
    sendBtn.disabled = false;
    sendBtn.innerText = "✉ Send Message";
    document.getElementById("hostChatMessage").value = "";
  }

  // Reset payment checkout fields
  if (modalId === "blockModal") {
    const cardNum = document.getElementById("cardNumber");
    const cardExp = document.getElementById("cardExpiry");
    const cardCvv = document.getElementById("cardCvv");
    if (cardNum) cardNum.value = "";
    if (cardExp) cardExp.value = "";
    if (cardCvv) cardCvv.value = "";
  }

  overlay.classList.add("active");
  logEvent(`Opening modal interface: ${modalId}`, "action");
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) overlay.classList.remove("active");
}

// Check Availability & Date Flow
function submitCheckAvailability(event) {
  event.preventDefault();
  
  const dateVal = document.getElementById("checkDateVal").value;
  const guestsVal = document.getElementById("checkGuests").value;
  const commVal = document.getElementById("checkCommunity").value;

  if (!dateVal) {
    alert("Please select an event date.");
    return;
  }

  selectedDateStr = dateVal;
  logEvent(`Customer checking availability: ${dateVal} for ${guestsVal} guests (${commVal})`, "user");
  logEvent("Computing package availability index against Grape Garden booking ledger...", "system");

  setTimeout(() => {
    // Format readable date
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const readable = new Date(dateVal).toLocaleDateString('en-IN', options);

    // Show availability badge on packages fold
    const badge = document.getElementById("availabilityStatusBadge");
    const badgeText = document.getElementById("availabilityStatusText");
    if (badge && badgeText) {
      badgeText.innerText = `Packages Available for ${readable} (${guestsVal} Guests)`;
      badge.style.display = "flex";
    }

    // Highlight package cards
    document.querySelectorAll(".package-card").forEach((card) => {
      card.classList.add("highlighted");
    });

    // Close modal
    closeModal();

    // Scroll to fold 4 (Packages)
    const container = document.getElementById("appViewport");
    const fold4 = document.getElementById("fold4");
    if (container && fold4) {
      container.scrollTo({ top: fold4.offsetTop - container.offsetTop, behavior: 'smooth' });
    }

    // Update bottom sticky button text
    document.getElementById("stickyCheckBtn").innerText = `⚡ Select Package for ${readable}`;
    logEvent(`Availability Confirmed: Showing matching packages for ${readable}.`, "system");
  }, 600);
}

// Submit Quote Request
function submitQuoteRequest(event) {
  event.preventDefault();

  const name = document.getElementById("quoteName").value || "Anonymous Guest";
  const dateVal = document.getElementById("quoteDate").value;
  const count = document.getElementById("quoteGuests").value;
  const comm = document.getElementById("quoteCommunity").value;
  const type = document.getElementById("quoteEvent").value;

  if (!dateVal) {
    alert("Please select a date first.");
    return;
  }

  logEvent(`Submitting Quote Request: ${name} on ${dateVal} for ${type} (${count} guests)`, "user");

  // Show loading indicator in console
  logEvent("Validating spacing schedules against 'The Grape Garden' policies...", "system");

  setTimeout(() => {
    // Populate success details
    document.getElementById("successQDate").innerText = dateVal;
    document.getElementById("successQGuests").innerText = `${count} Guests`;
    document.getElementById("successQEvent").innerText = `${comm} - ${type}`;

    // Toggle forms view
    const modal = document.getElementById("quoteModal");
    modal.querySelector(".modal-form-content").style.display = "none";
    modal.querySelector(".success-screen").style.display = "block";

    logEvent(`Lead generated! Quote estimation computed: ₹2,100 per plate standard rack rate.`, "system");
    logEvent(`State Saved: Site visit request logged on platform ledger.`, "system");
  }, 1000);
}

// Submit Blocking Deposit (Checkout)
function submitBlockingDeposit(event) {
  event.preventDefault();

  const name = document.getElementById("blockName").value || "Anonymous Block";
  const phone = document.getElementById("blockPhone").value;
  const dateVal = document.getElementById("blockDate").value;
  const cardNum = document.getElementById("cardNumber").value || "";
  const lastFour = cardNum.replace(/\s/g, '').slice(-4) || "4444";

  if (!dateVal) {
    alert("Please select a date first.");
    return;
  }

  logEvent(`Initiating Digital Blocking Lock. Form submitted by ${name} for date ${dateVal}.`, "user");
  if (customizedPackageSummary && customizedPackageSummary.packageName) {
    logEvent(`Booking summary: ${customizedPackageSummary.packageName} (${customizedPackageSummary.variantLabel}) — Estimated Total: ${customizedPackageSummary.totalFormatted}`, "system");
  }
  logEvent(`Contacting card network... Authorizing charge of ₹25,000 on card ending in *${lastFour}`, "system");
  logEvent("Validating deposit authorization with SutrVerse Trust Gateway...", "system");

  setTimeout(() => {
    // Populate success details
    document.getElementById("successBName").innerText = name;
    document.getElementById("successBDate").innerText = dateVal;
    document.getElementById("successBRef").innerText = `SV-BLOCK-${Math.floor(100000 + Math.random() * 900000)}`;

    // Toggle forms view
    const modal = document.getElementById("blockModal");
    modal.querySelector(".modal-form-content").style.display = "none";
    modal.querySelector(".success-screen").style.display = "block";

    logEvent(`SUCCESS: Deposit of ₹25,000 paid. Transaction ID: TXN-${Math.floor(10000000 + Math.random() * 90000000)}`, "system");
    logEvent(`SUCCESS: Date ${dateVal} is now HARD BLOCKED on 'The Grape Garden' calendar ledger.`, "system");
    logEvent(`SutrVerse Trust Guarantee registered. Deposit securement ledger entry created.`, "system");
    
    // Update sticky text
    document.getElementById("stickyCheckBtn").innerText = `Date Blocked: ${dateVal}`;
  }, 1500);
}

// 3.5 Meal Slots Mappings per Package Duration
const packageMealsMapping = {
  "pkg-12h": [
    { id: "lunch", label: "Welcome Lunch Feast" },
    { id: "hightea", label: "Evening High-Tea & Snacks" }
  ],
  "pkg-24h": [
    { id: "lunch", label: "Day 1: Welcome Lunch" },
    { id: "dinner", label: "Day 1: Wedding Dinner Feast" },
    { id: "breakfast", label: "Day 2: Morning Breakfast" }
  ],
  "pkg-36h": [
    { id: "dinner1", label: "Day 1: Sangeet Dinner" },
    { id: "breakfast2", label: "Day 2: Morning Breakfast" },
    { id: "lunch2", label: "Day 2: Traditional Muhurtham Lunch" },
    { id: "hightea2", label: "Day 2: Evening High-Tea" }
  ],
  "pkg-48h": [
    { id: "lunch1", label: "Day 1: Welcome Lunch" },
    { id: "dinner1", label: "Day 1: Sangeet Dinner" },
    { id: "breakfast2", label: "Day 2: Morning Breakfast" },
    { id: "lunch2", label: "Day 2: Traditional Wedding Feast" },
    { id: "dinner2", label: "Day 2: Grand Reception Banquet" },
    { id: "breakfast3", label: "Day 3: Farewell Breakfast" }
  ]
};

let wizardStepIndex = 1;

// 8.5 Package Details Modal Viewer
function openPackageDetails(pkgId) {
  const data = packagesData[pkgId];
  if (!data) return;

  currentPkgId = pkgId;
  wizardStepIndex = 1;

  document.getElementById("pDetailTitle").innerText = data.name;
  document.getElementById("pDetailPrice").innerText = data.price;
  document.getElementById("pDetailDuration").innerText = data.duration;
  document.getElementById("pDetailDesc").innerText = data.description;

  const inclusionsList = document.getElementById("pDetailInclusions");
  inclusionsList.innerHTML = "";
  data.inclusions.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    inclusionsList.appendChild(li);
  });

  const exclusionsList = document.getElementById("pDetailExclusions");
  exclusionsList.innerHTML = "";
  data.exclusions.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    exclusionsList.appendChild(li);
  });

  // Render Slots/Variants dynamically
  const variantContainer = document.getElementById("pDetailVariantContainer");
  variantContainer.innerHTML = "";
  data.variants.forEach((v, idx) => {
    const card = document.createElement("div");
    card.className = "variant-option-card" + (idx === 0 ? " selected" : "");
    card.innerHTML = `
      <input type="radio" name="pkgVariant" id="variant-${idx}" value="${idx}" ${idx === 0 ? "checked" : ""}>
      <label for="variant-${idx}" style="cursor:pointer; display:flex; justify-content:space-between; width:100%; align-items:center;">
        <span>${v.label}</span>
        <span style="color:var(--gold); font-weight:600;">${v.priceAdj > 0 ? "+₹" + (v.priceAdj/100000).toFixed(2) + "L" : "Included"}</span>
      </label>
    `;
    // Attach selection listener
    card.addEventListener("click", (e) => {
      if (e.target.tagName !== "INPUT") {
        card.querySelector("input").checked = true;
      }
      variantContainer.querySelectorAll(".variant-option-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      logEvent(`User selected package variant: ${v.label}`, "user");
      updateCustomizedPrice();
    });
    variantContainer.appendChild(card);
  });

  // Render Spaces dynamically
  const spacesContainer = document.getElementById("pDetailSpacesContainer");
  spacesContainer.innerHTML = "";
  data.spacesList.forEach((space, idx) => {
    const card = document.createElement("div");
    card.className = "space-toggle-card";
    card.innerHTML = `
      <label>
        <input type="checkbox" class="space-checkbox" data-space-id="${space.id}" data-deduction="${space.deduction}" checked>
        <span>${space.name}</span>
      </label>
      <span class="space-deduction">-₹${(space.deduction/100000).toFixed(2)}L</span>
    `;
    
    const checkbox = card.querySelector("input");
    checkbox.addEventListener("change", () => {
      const checkedBoxes = spacesContainer.querySelectorAll("input.space-checkbox:checked");
      if (checkedBoxes.length === 0) {
        alert("You must include at least one space in your package.");
        checkbox.checked = true;
        return;
      }
      logEvent(`User toggled space inclusion for: ${space.name} (${checkbox.checked ? "Included" : "Removed"})`, "user");
      updateCustomizedPrice();
    });
    spacesContainer.appendChild(card);
  });

  // Render Meal Slots dynamically based on mapping
  const mealsContainer = document.getElementById("pDetailMealsContainer");
  mealsContainer.innerHTML = "";
  const mealsList = packageMealsMapping[pkgId] || [];
  mealsList.forEach((meal, idx) => {
    const mealCard = document.createElement("div");
    mealCard.className = "meal-slot-card";
    mealCard.innerHTML = `
      <div class="meal-slot-header">
        <span class="meal-slot-index">Meal Slot #${idx + 1}</span>
        <span style="color: var(--text-primary); font-weight:600;">${meal.label}</span>
      </div>
      <select class="form-select meal-catering-select" data-meal-id="${meal.id}" data-meal-label="${meal.label}" style="width: 100%; height: 36px; font-size: 0.78rem;" onchange="updateCustomizedPrice()">
        <option value="none" data-cost="0">No Catering (Self-Arrangement)</option>
        <option value="veg" data-cost="1200">Standard Veg Buffet — ₹1,200/plate</option>
        <option value="premium" data-cost="2000">Premium Multi-Cuisine — ₹2,000/plate</option>
        <option value="royal" data-cost="2800">Royal SutrVerse Grand Banquet — ₹2,800/plate</option>
      </select>
    `;
    mealsContainer.appendChild(mealCard);
  });

  // Load Guests count from initial Date Checker form if set
  const checkGuests = document.getElementById("checkGuests").value;
  const pGuestsInput = document.getElementById("pDetailGuestsInput");
  if (checkGuests && parseInt(checkGuests) > 0) {
    pGuestsInput.value = checkGuests;
  } else {
    pGuestsInput.value = "300"; // default fallback
  }

  // Calculate prices and initialize stepper display
  updateCustomizedPrice();
  updateWizardVisuals();

  // Handle availability check display inside modal
  const inlineDateSec = document.getElementById("pDetailDateSection");
  if (selectedDateStr) {
    inlineDateSec.style.display = "none";
  } else {
    inlineDateSec.style.display = "block";
    document.getElementById("pDetailDateVal").value = "";
    document.getElementById("pDetailAvailabilityBadge").style.display = "none";
  }

  // Configure final Action Button behavior (only works in step 3 review page)
  const actionBtn = document.getElementById("pDetailSelectBtn");
  actionBtn.onclick = () => {
    if (!selectedDateStr) {
      logEvent("Tapped check availability. Focusing input field.", "action");
      document.getElementById("pDetailDateVal").focus();
    } else {
      closeModal();
      
      // Pre-fill block check modal
      document.getElementById("checkoutPkgName").innerText = data.name;
      document.getElementById("checkoutPkgVariant").innerText = customizedPackageSummary.variantLabel;
      document.getElementById("checkoutPkgTotal").innerText = customizedPackageSummary.totalFormatted;

      const blockDateInput = document.getElementById("blockDate");
      if (blockDateInput) blockDateInput.value = selectedDateStr;

      openModal("blockModal");
    }
  };

  openModal("packageDetailsModal");
}

function nextWizardStep() {
  if (wizardStepIndex < 3) {
    wizardStepIndex++;
    updateWizardVisuals();
    logEvent(`User advanced package wizard to Step ${wizardStepIndex}`, "action");
  }
}

function prevWizardStep() {
  if (wizardStepIndex > 1) {
    wizardStepIndex--;
    updateWizardVisuals();
    logEvent(`User returned package wizard to Step ${wizardStepIndex}`, "action");
  }
}

function updateWizardVisuals() {
  // Toggle Page Visibility
  document.querySelectorAll(".wizard-page").forEach((page, idx) => {
    page.classList.toggle("active", (idx + 1) === wizardStepIndex);
  });

  // Update Progress nodes active states
  document.querySelectorAll(".stepper-step").forEach((node, idx) => {
    const stepNum = idx + 1;
    node.classList.remove("active", "completed");
    if (stepNum === wizardStepIndex) {
      node.classList.add("active");
    } else if (stepNum < wizardStepIndex) {
      node.classList.add("completed");
    }
  });

  // Adjust connector stepper line width
  const progressPct = ((wizardStepIndex - 1) / 2) * 100;
  document.getElementById("pDetailStepperLine").style.width = progressPct + "%";

  // Toggle footer navigations
  const backBtn = document.getElementById("pDetailBackBtn");
  const nextBtn = document.getElementById("pDetailNextBtn");
  const selectBtn = document.getElementById("pDetailSelectBtn");

  if (wizardStepIndex === 1) {
    backBtn.style.display = "none";
    nextBtn.style.display = "block";
    selectBtn.style.display = "none";
    nextBtn.innerText = "Configure Meals ➔";
  } else if (wizardStepIndex === 2) {
    backBtn.style.display = "block";
    nextBtn.style.display = "block";
    selectBtn.style.display = "none";
    nextBtn.innerText = "Review Quote ➔";
  } else if (wizardStepIndex === 3) {
    backBtn.style.display = "block";
    nextBtn.style.display = "none";
    selectBtn.style.display = "block";
    
    // Change select button label to lock date
    if (selectedDateStr) {
      const options = { month: 'short', day: 'numeric', year: 'numeric' };
      const readable = new Date(selectedDateStr).toLocaleDateString('en-IN', options);
      selectBtn.innerText = `⚡ Block Package for ${readable}`;
      selectBtn.disabled = false;
    } else {
      selectBtn.innerText = `🔍 Check Availability for My Date`;
      selectBtn.disabled = true;
    }
  }
}

function updateCustomizedPrice() {
  if (!currentPkgId) return;
  const data = packagesData[currentPkgId];

  // 1. Base price
  const basePrice = data.basePrice;

  // 2. Selected Variant
  const checkedRadio = document.querySelector('input[name="pkgVariant"]:checked');
  const variantIndex = checkedRadio ? parseInt(checkedRadio.value) : 0;
  const variant = data.variants[variantIndex];
  const variantAdj = variant.priceAdj;

  // 3. Spaces deductions
  let spacesDeductionTotal = 0;
  const checkboxes = document.querySelectorAll("#pDetailSpacesContainer input.space-checkbox");
  checkboxes.forEach(cb => {
    if (!cb.checked) {
      spacesDeductionTotal += parseInt(cb.getAttribute("data-deduction"));
    }
  });

  // 4. Catering & Meals cumulative calculation
  const guestsInput = document.getElementById("pDetailGuestsInput");
  let guests = parseInt(guestsInput.value);
  if (isNaN(guests) || guests < 20) {
    guests = 20;
  } else if (guests > 2000) {
    guests = 2000;
  }

  let totalMealsPerPlateCost = 0;
  const mealSelects = document.querySelectorAll("#pDetailMealsContainer select.meal-catering-select");
  const breakdownMealsContainer = document.getElementById("breakdownMealsContainer");
  breakdownMealsContainer.innerHTML = "";
  
  let mealsCount = 0;
  mealSelects.forEach((select) => {
    const selectedOpt = select.options[select.selectedIndex];
    const cost = parseInt(selectedOpt.getAttribute("data-cost")) || 0;
    if (cost > 0) {
      totalMealsPerPlateCost += cost;
      mealsCount++;
      
      // Add row to breakdown summary
      const label = select.getAttribute("data-meal-label");
      const optionName = selectedOpt.text.split(" — ")[0];
      const mealRow = document.createElement("div");
      mealRow.style.display = "flex";
      mealRow.style.justifyContent = "space-between";
      mealRow.style.fontSize = "0.72rem";
      mealRow.style.color = "var(--text-muted)";
      mealRow.innerHTML = `
        <span>• ${label.split(" (")[0]} (${optionName}):</span>
        <span>+₹${((cost * guests)/100000).toFixed(2)}L</span>
      `;
      breakdownMealsContainer.appendChild(mealRow);
    }
  });

  const cateringTotal = totalMealsPerPlateCost * guests;

  // Toggle dynamic meals list container visibility
  if (mealsCount > 0) {
    breakdownMealsContainer.style.display = "flex";
  } else {
    breakdownMealsContainer.style.display = "none";
  }

  // Calculate final customized total price
  const totalPrice = basePrice + variantAdj - spacesDeductionTotal + cateringTotal;
  customizedTotalPrice = totalPrice;

  // Save customized package summary details for Checkout
  customizedPackageSummary = {
    packageName: data.name,
    variantLabel: variant.label.split(" (")[0],
    totalFormatted: "₹" + (totalPrice/100000).toFixed(2) + "L",
    guestsCount: guests
  };

  // Populate dynamic breakdown values
  document.getElementById("breakdownBasePrice").innerText = "₹" + (basePrice/100000).toFixed(2) + "L";

  const vRow = document.getElementById("breakdownVariantRow");
  if (variantAdj > 0) {
    document.getElementById("breakdownVariantName").innerText = "Slot Variant Adj:";
    document.getElementById("breakdownVariantPrice").innerText = "+₹" + (variantAdj/100000).toFixed(2) + "L";
    vRow.style.display = "flex";
  } else {
    vRow.style.display = "none";
  }

  const sRow = document.getElementById("breakdownSpacesRow");
  if (spacesDeductionTotal > 0) {
    document.getElementById("breakdownSpacesPrice").innerText = "-₹" + (spacesDeductionTotal/100000).toFixed(2) + "L";
    sRow.style.display = "flex";
  } else {
    sRow.style.display = "none";
  }

  // Display totals
  const totalFormatted = "₹" + (totalPrice/100000).toFixed(2) + "L";
  document.getElementById("breakdownTotalPrice").innerText = totalFormatted;
  document.getElementById("pDetailPrice").innerText = totalFormatted;
}

function checkAvailabilityInline() {
  const dateVal = document.getElementById("pDetailDateVal").value;
  if (!dateVal) {
    alert("Please select a date first.");
    return;
  }

  selectedDateStr = dateVal;
  logEvent(`Customer checked availability inline: ${dateVal}`, "user");
  logEvent("Computing package availability index against Grape Garden booking ledger...", "system");

  setTimeout(() => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const readable = new Date(dateVal).toLocaleDateString('en-IN', options);

    // Show inline availability success badge
    const inlineBadge = document.getElementById("pDetailAvailabilityBadge");
    if (inlineBadge) {
      inlineBadge.querySelector("span").innerText = `🟢 Available for ${readable}`;
      inlineBadge.style.display = "flex";
    }

    // Enable and update the bottom sticky footer button text
    const actionBtn = document.getElementById("pDetailSelectBtn");
    actionBtn.innerText = `⚡ Block Package for ${readable}`;
    actionBtn.disabled = false;

    // Propagate date checking state back to main app:
    // 1. Show availability status badge in fold 4
    const badge = document.getElementById("availabilityStatusBadge");
    const badgeText = document.getElementById("availabilityStatusText");
    if (badge && badgeText) {
      badgeText.innerText = `Packages Available for ${readable} (Standard Event)`;
      badge.style.display = "flex";
    }

    // 2. Glow matching package cards
    document.querySelectorAll(".package-card").forEach((card) => {
      card.classList.add("highlighted");
    });

    // 3. Update main app sticky button text
    document.getElementById("stickyCheckBtn").innerText = `⚡ Select Package for ${readable}`;

    // 4. Update other date inputs
    const checkDateVal = document.getElementById("checkDateVal");
    if (checkDateVal) checkDateVal.value = dateVal;

    logEvent(`Availability Confirmed: Package unlocked for ${readable}.`, "system");
  }, 500);
}

// 8.8 Submit Host Direct Message
function submitHostMessage() {
  const text = document.getElementById("hostChatMessage").value;
  if (!text) {
    alert("Please enter a message.");
    return;
  }

  logEvent(`Sending message to hosts: "${text}"`, "user");
  logEvent("Syncing chat packet with SutrVerse Host Notification gateway...", "system");

  const modal = document.getElementById("hostChatModal");
  const sendBtn = document.getElementById("sendHostMsgBtn");
  sendBtn.disabled = true;
  sendBtn.innerText = "Sending...";

  setTimeout(() => {
    // Toggle views inside modal
    modal.querySelector(".modal-form-content").style.display = "none";
    modal.querySelector("#chatSuccessScreen").style.display = "block";
    
    // Hide send button from sticky footer (since sent successfully)
    sendBtn.style.display = "none";

    logEvent("Message delivered successfully to Karan & Nandini's owner panel.", "system");
  }, 1000);
}

// 9. Interactive Gallery Rendering
function renderGallery(filterKey) {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.innerHTML = "";

  lightboxImagesList = galleryItems.filter(item => item.filter === filterKey);
  
  lightboxImagesList.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "gallery-img-card";
    
    if (item.type === "video") {
      card.innerHTML = `
        <div class="gallery-img-thumb" style="background-image: url('${item.thumb}')">
          <div class="video-play-overlay">▶</div>
        </div>
        <div class="gallery-img-caption">${item.caption}</div>
      `;
    } else {
      card.innerHTML = `
        <div class="gallery-img-thumb" style="background-image: url('${item.src}')"></div>
        <div class="gallery-img-caption">${item.caption}</div>
      `;
    }
    
    card.addEventListener("click", () => {
      openLightbox(item.src, item.caption);
    });

    grid.appendChild(card);
  });
}

// 10. Lightbox Overlay Controller
function openLightbox(src, caption) {
  const overlay = document.getElementById("lightboxOverlay");
  const img = document.getElementById("lightboxImg");
  const vid = document.getElementById("lightboxVideo");
  const cap = document.getElementById("lightboxCaption");
  
  if (!overlay || !img || !cap || !vid) return;
  
  lightboxActiveIndex = lightboxImagesList.findIndex(item => item.src === src);
  if (lightboxActiveIndex === -1) {
    lightboxActiveIndex = 0;
  }

  const activeItem = lightboxImagesList[lightboxActiveIndex];
  if (activeItem && activeItem.type === "video") {
    img.style.display = "none";
    vid.src = src;
    vid.style.display = "block";
    vid.play().catch(err => console.log("Autoplay blocked: ", err));
  } else {
    vid.style.display = "none";
    vid.pause();
    vid.src = "";
    img.src = src;
    img.style.display = "block";
  }

  cap.innerText = caption;
  overlay.classList.add("active");
  
  logEvent(`User viewing ${activeItem && activeItem.type === 'video' ? 'video' : 'photo'} in fullscreen: ${caption}`, "action");
}

function updateLightboxImage() {
  const img = document.getElementById("lightboxImg");
  const vid = document.getElementById("lightboxVideo");
  const cap = document.getElementById("lightboxCaption");
  if (!img || !cap || !vid || lightboxImagesList.length === 0) return;

  const item = lightboxImagesList[lightboxActiveIndex];
  
  if (item.type === "video") {
    img.style.display = "none";
    vid.src = item.src;
    vid.style.display = "block";
    vid.play().catch(err => console.log("Autoplay blocked: ", err));
  } else {
    vid.style.display = "none";
    vid.pause();
    vid.src = "";
    img.src = item.src;
    img.style.display = "block";
  }

  cap.innerText = item.caption;
  logEvent(`Navigated lightbox to: ${item.caption}`, "action");
}

function closeLightbox() {
  const overlay = document.getElementById("lightboxOverlay");
  if (overlay) overlay.classList.remove("active");

  const vid = document.getElementById("lightboxVideo");
  if (vid) {
    vid.pause();
    vid.src = "";
  }
}

// 11. Explore Spaces Expand Pager
function toggleAllSpaces() {
  const container = document.getElementById("moreSpacesContainer");
  const btn = document.getElementById("showAllSpacesBtn");
  if (!container || !btn) return;
  
  if (container.style.display === "none") {
    container.style.display = "block";
    btn.innerHTML = "▲ Hide Extra Spaces";
    logEvent("User expanded spaces list to show all areas.", "user");
  } else {
    container.style.display = "none";
    btn.innerHTML = "▼ Show All Spaces";
    logEvent("User collapsed spaces list.", "user");
  }
}

// 12. Policies Expand Pager
function toggleAllPolicies() {
  const container = document.getElementById("morePoliciesContainer");
  const btn = document.getElementById("showAllPoliciesBtn");
  if (!container || !btn) return;
  
  if (container.style.display === "none") {
    container.style.display = "block";
    btn.innerHTML = "▲ Hide Extra Policies";
    logEvent("User expanded venue policies list.", "user");
  } else {
    container.style.display = "none";
    btn.innerHTML = "▼ Show All Policies";
    logEvent("User collapsed venue policies list.", "user");
  }
}

// 11.5 Interactive Event Type Selectors (Social/Corporate)
function switchEventCategory(category) {
  const socialGrid = document.getElementById("social-events-grid");
  const corporateGrid = document.getElementById("corporate-events-grid");
  const socialBtn = document.getElementById("category-social-btn");
  const corporateBtn = document.getElementById("category-corporate-btn");
  const hiddenInput = document.getElementById("checkCommunity");
  
  if (!socialGrid || !corporateGrid || !socialBtn || !corporateBtn || !hiddenInput) return;
  
  if (category === 'social') {
    socialGrid.style.display = "grid";
    corporateGrid.style.display = "none";
    socialBtn.classList.add("active");
    corporateBtn.classList.remove("active");
    
    // Auto-select first active social card
    const activeCard = socialGrid.querySelector(".event-type-card.active");
    if (!activeCard) {
      const first = socialGrid.querySelector(".event-type-card");
      if (first) selectEventType(first);
    } else {
      hiddenInput.value = activeCard.getAttribute("data-value");
    }
  } else {
    socialGrid.style.display = "none";
    corporateGrid.style.display = "grid";
    socialBtn.classList.remove("active");
    corporateBtn.classList.add("active");
    
    // Auto-select first corporate card
    const activeCard = corporateGrid.querySelector(".event-type-card.active");
    if (!activeCard) {
      const first = corporateGrid.querySelector(".event-type-card");
      if (first) selectEventType(first);
    } else {
      hiddenInput.value = activeCard.getAttribute("data-value");
    }
  }
}

function selectEventType(card) {
  if (!card) return;
  
  // Remove active state from all event cards
  document.querySelectorAll(".event-type-card").forEach(c => c.classList.remove("active"));
  
  // Add active state to clicked card
  card.classList.add("active");
  
  // Update hidden form input value
  const val = card.getAttribute("data-value");
  const hiddenInput = document.getElementById("checkCommunity");
  if (hiddenInput) {
    hiddenInput.value = val;
  }
  
  logEvent(`User selected event type: ${val}`, "user");
}

// 12. Event Listeners Binding
function setupEventListeners() {
  // Bind space cards to bottom sheet triggers
  const cards = document.querySelectorAll(".space-card-stacked");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const spaceIdx = parseInt(card.getAttribute("data-space-index"));
      openSpaceSheet(spaceIdx);
    });
  });

  // Bind close buttons
  document.getElementById("sheetCloseBtn").addEventListener("click", closeSpaceSheet);
  document.getElementById("sheetOverlay").addEventListener("click", closeSpaceSheet);
  
  document.getElementById("modalCloseBtnQ").addEventListener("click", closeModal);
  document.getElementById("modalCloseBtnB").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") {
      closeModal();
    }
  });

  // Next Space button in bottom sheet
  document.getElementById("nextSpaceBtn").addEventListener("click", viewNextSpace);

  // Bind forms submit
  document.getElementById("checkForm").addEventListener("submit", submitCheckAvailability);
  document.getElementById("quoteForm").addEventListener("submit", submitQuoteRequest);
  document.getElementById("blockForm").addEventListener("submit", submitBlockingDeposit);

  // Click handler on package cards to trigger details drawer
  document.querySelectorAll(".package-card").forEach((pkg) => {
    pkg.addEventListener("click", () => {
      const pkgId = pkg.id; // e.g. "pkg-12h"
      openPackageDetails(pkgId);
    });
  });

  // Gallery Filters Bind
  document.querySelectorAll("#galleryFilters .gallery-filter-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      // Toggle active filter classes
      document.querySelectorAll("#galleryFilters .gallery-filter-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.getAttribute("data-filter");
      renderGallery(filter);

      logEvent(`User filtered photo gallery by: ${tab.innerText}`, "user");
    });
  });

  // Lightbox Close binds
  document.getElementById("lightboxOverlay").addEventListener("click", (e) => {
    // Only close if clicked backdrop or close button, not the image itself
    if (e.target.id === "lightboxOverlay" || e.target.className === "lightbox-close") {
      closeLightbox();
    }
  });

  // Lightbox Navigation binds
  document.getElementById("lightboxPrevBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    if (lightboxImagesList.length === 0) return;
    lightboxActiveIndex = (lightboxActiveIndex - 1 + lightboxImagesList.length) % lightboxImagesList.length;
    updateLightboxImage();
  });

  document.getElementById("lightboxNextBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    if (lightboxImagesList.length === 0) return;
    lightboxActiveIndex = (lightboxActiveIndex + 1) % lightboxImagesList.length;
    updateLightboxImage();
  });

  // Bind host chat submit button
  document.getElementById("sendHostMsgBtn").addEventListener("click", submitHostMessage);

  // Programmatic trigger for native datepicker calendar dialogs on text field taps
  ["pDetailDateVal", "checkDateVal", "quoteDate"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", function() {
        if (typeof this.showPicker === 'function') {
          try {
            this.showPicker();
          } catch(err) {
            console.warn("showPicker not supported or restricted: ", err);
          }
        }
      });
    }
  });
}

// 13. Explicitly export all triggers to the Global Window scope for inline HTML handlers
window.openModal = openModal;
window.closeModal = closeModal;
window.openSpaceSheet = openSpaceSheet;
window.closeSpaceSheet = closeSpaceSheet;
window.viewNextSpace = viewNextSpace;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.toggleAllSpaces = toggleAllSpaces;
window.toggleAllPolicies = toggleAllPolicies;
window.openPackageDetails = openPackageDetails;
window.updateCustomizedPrice = updateCustomizedPrice;
window.nextWizardStep = nextWizardStep;
window.prevWizardStep = prevWizardStep;
window.switchEventCategory = switchEventCategory;
window.selectEventType = selectEventType;
window.goBackToHomepage = goBackToHomepage;
window.searchMarketplace = searchMarketplace;
window.clearSearchFilter = clearSearchFilter;
window.checkAvailabilityInline = checkAvailabilityInline;
window.submitHostMessage = submitHostMessage;
window.submitCheckAvailability = submitCheckAvailability;
window.submitQuoteRequest = submitQuoteRequest;
window.submitBlockingDeposit = submitBlockingDeposit;
