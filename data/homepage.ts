import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Made for how the day actually goes.",
    description:
      "Useful objects for home, work, and travel — selected for material, proportion, and daily performance.",
    ctaText: "Shop the collection",
    ctaLink: "/shop",
    secondaryCtaText: "The KASTOR Edit",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Complimentary shipping",
    description: "Free standard shipping on orders over $75.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure checkout",
    description: "Encrypted demo checkout with familiar payment methods.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "30-day returns",
    description: "Unused items can be returned within 30 days of delivery.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Direct support",
    description: "Email us and we typically respond within one business day.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "copper-stovetop-kettle",
  "compact-field-speaker",
  "studio-yoga-mat",
  "hotel-cotton-towels",
  "compact-flashlight",
  "brass-buckle-belt",
] as const;

export const homepageBestsellerSlugs = [
  "field-linen-bedding",
  "hotel-cotton-towels",
  "canvas-weekender",
  "everyday-ceramic-mug-set",
  "leather-bifold-wallet",
  "compact-field-speaker",
  "studio-yoga-mat",
  "merino-knit-throw",
] as const;

export const homepageFeaturedSlugs = [
  "field-linen-bedding",
  "tripod-floor-lamp",
  "canvas-weekender",
  "articulating-desk-lamp",
  "copper-stovetop-kettle",
  "belt-drive-turntable",
  "ceramic-studio-planter",
  "leather-bifold-wallet",
] as const;

export const homepageNewArrivalSlugs = [
  "glass-bud-vase-set",
  "studio-colored-pencils",
  "insulated-field-flask",
  "wicker-picnic-basket",
  "speed-jump-rope",
  "cable-knit-scarf",
  "minimal-field-watch",
  "wooden-chess-set",
] as const;

export const kastorEditSlugs = [
  "field-linen-bedding",
  "articulating-desk-lamp",
  "pour-over-coffee-set",
  "canvas-weekender",
] as const;

export const everydayUtilitySlugs = [
  "compact-flashlight",
  "seagrass-laundry-hamper",
  "digital-kitchen-scale",
  "garden-hand-tool-set",
] as const;

export const curatedCollectionSlugs = [
  "lined-desk-journal",
  "lidded-woven-basket",
  "enamel-watering-can",
  "studio-stoneware-mug",
  "wool-watch-cap",
  "botanical-soap-set",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Packed for the next stretch of road.",
  description:
    "Weekenders, daypacks, and carry goods cut for real travel — not display luggage.",
  buttonText: "Shop travel",
  buttonLink: "/categories/travel",
  image: "/banners/lifestyle.jpg",
};

export const aboutSection = {
  title: "Utility, considered.",
  description:
    "KASTOR ENTERPRISES LLC is built around a simple merchandising idea: sell objects that earn their place. We look for honest materials, clear function, and a visual quiet that still feels contemporary.",
  checklist: [
    "Products selected for daily use, not novelty",
    "A cohesive assortment across home, work, and travel",
    "Clear specifications and straightforward pricing",
    "Support by email, without invented storefronts",
  ],
  buttonText: "Read the brand story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured collection",
  description: "Pieces that set the tone for the rest of the store.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const kastorEdit = {
  title: "The KASTOR Edit",
  description: "A short list of objects we would put in a room first.",
  image: "/banners/featured.jpg",
};

export const everydayUtility = {
  title: "Everyday utility",
  description:
    "The tools that keep a household running — lighting, storage, measurement, and outdoor work — without visual noise.",
  image: "/banners/utility.jpg",
  ctaText: "Shop organization",
  ctaLink: "/categories/organization",
};

export const promoStrip = {
  label: "Complimentary standard shipping on orders over $75",
  cta: "Shop now",
  href: "/shop",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Travel", slug: "travel" },
  { label: "Fitness", slug: "fitness" },
];

export const newsletter = {
  title: "Notes from the edit",
  description: "New arrivals, considered restocks, and a short seasonal list. No noise.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
