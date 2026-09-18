import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Textiles, lighting, and objects for considered interiors.",
    productCount: 9,
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen & Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tools and tableware for everyday cooking and gathering.",
    productCount: 7,
  },
  {
    id: "3",
    slug: "workspace",
    name: "Workspace",
    image: "/categories/workspace.jpg",
    description: "Lamps, notebooks, and desk tools for focused work.",
    productCount: 4,
  },
  {
    id: "4",
    slug: "organization",
    name: "Organization",
    image: "/categories/organization.jpg",
    description: "Storage that keeps rooms ordered without visual noise.",
    productCount: 3,
  },
  {
    id: "5",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Weekenders, daypacks, and bags built for moving well.",
    productCount: 3,
  },
  {
    id: "6",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Garden, field, and picnic pieces for time outside.",
    productCount: 6,
  },
  {
    id: "7",
    slug: "fitness",
    name: "Fitness",
    image: "/categories/fitness.jpg",
    description: "Straightforward training tools for daily movement.",
    productCount: 4,
  },
  {
    id: "8",
    slug: "tech",
    name: "Tech",
    image: "/categories/tech.jpg",
    description: "Audio and everyday electronics with a quiet presence.",
    productCount: 2,
  },
  {
    id: "9",
    slug: "apparel",
    name: "Apparel",
    image: "/categories/apparel.jpg",
    description: "Knits and layers for ordinary weather and workdays.",
    productCount: 3,
  },
  {
    id: "10",
    slug: "accessories",
    name: "Accessories",
    image: "/categories/accessories.jpg",
    description: "Carry goods, grooming, and small objects of use.",
    productCount: 6,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
