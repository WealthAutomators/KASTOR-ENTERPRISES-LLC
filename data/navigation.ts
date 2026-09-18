import { NavLink } from "@/types";
import { categories } from "./categories";

export const navigationLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  {
    label: "Home",
    href: "/categories/home",
    children: [
      { label: "Home", href: "/categories/home" },
      { label: "Kitchen & Dining", href: "/categories/kitchen-dining" },
      { label: "Organization", href: "/categories/organization" },
    ],
  },
  { label: "Workspace", href: "/categories/workspace" },
  { label: "Outdoor", href: "/categories/outdoor" },
  { label: "Travel", href: "/categories/travel" },
  { label: "Utility", href: "/categories/organization" },
  { label: "Tech", href: "/categories/tech" },
  {
    label: "Accessories",
    href: "/categories/accessories",
    children: [
      { label: "Accessories", href: "/categories/accessories" },
      { label: "Apparel", href: "/categories/apparel" },
      { label: "Fitness", href: "/categories/fitness" },
    ],
  },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "On Sale", href: "/shop?sale=true" },
  ],
  categories: categories.map((c) => ({
    label: c.name,
    href: `/categories/${c.slug}`,
  })),
  customerCare: [
    { label: "Track Order", href: "/track-order" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "FAQs", href: "/faq" },
  ],
  about: [
    { label: "About KASTOR", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
