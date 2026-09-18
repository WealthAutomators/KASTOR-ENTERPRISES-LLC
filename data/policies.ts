import { company } from "./company";

export const faqItems = [
  {
    question: "What does KASTOR ENTERPRISES LLC sell?",
    answer:
      "We sell a considered assortment of useful products for contemporary everyday life — home textiles and objects, kitchen tools, workspace goods, organization, travel bags, outdoor pieces, fitness tools, quiet tech, apparel, and accessories.",
  },
  {
    question: "Do you offer free shipping?",
    answer:
      "Yes. Standard shipping is complimentary on orders over $75 within the contiguous United States. Orders under $75 have a flat rate of $9.99. Express shipping is available at checkout for $14.99.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping delivers in 3–5 business days. Express shipping delivers in 1–2 business days. You will receive a tracking number by email once an order ships.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Unused items in original packaging may be returned within 30 days of delivery. Visit the Returns page for steps, or email us with your order number.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. After an order ships you will receive a tracking email. You can also use the Track Order page with your order number and email address.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "We currently ship within the United States, including Alaska and Hawaii.",
  },
  {
    question: "How are products selected?",
    answer:
      "Each product is chosen for material, function, and how it sits with the rest of the assortment. We avoid one-off gadgets that do not belong in the catalog.",
  },
  {
    question: "How do I use a coupon code?",
    answer:
      "Enter your coupon code in the coupon field on the cart page and click Apply. Valid codes update the order total immediately. One coupon per order.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Visa, Mastercard, American Express, PayPal, and Apple Pay. Checkout on this site is a demonstration flow.",
  },
  {
    question: "How can I contact you?",
    answer: `Email ${company.email}. We typically respond within one business day.`,
  },
];

export const shippingPolicy = {
  title: "Shipping Policy",
  description: "How KASTOR ENTERPRISES LLC delivers orders.",
  sections: [
    {
      title: "Processing Time",
      content:
        "Orders are processed within 1–2 business days. Orders placed on weekends or holidays ship the next business day.",
    },
    {
      title: "Shipping Methods & Rates",
      content: "",
      list: [
        "Standard Shipping (3–5 business days): $9.99 — complimentary on orders over $75",
        "Express Shipping (1–2 business days): $14.99",
        "Alaska & Hawaii: Standard rates apply; delivery may take 5–7 business days",
      ],
    },
    {
      title: "Order Tracking",
      content:
        "Once your order ships, you will receive a confirmation email with a tracking number. You can track from that email or from the Track Order page.",
    },
    {
      title: "Shipping Restrictions",
      content:
        "We currently ship to all 50 US states. We do not ship to PO boxes for express orders. Oversized items may require additional shipping time.",
    },
    {
      title: "Lost or Damaged Packages",
      content: `If a package arrives damaged or does not arrive within 10 business days of the estimated delivery date, email ${company.email} and we will work with the carrier to resolve it.`,
    },
  ],
};

export const returnPolicy = {
  title: "Return Policy",
  description: "If a KASTOR ENTERPRISES LLC purchase is not right, we will help make it right.",
  sections: [
    {
      title: "30-Day Return Window",
      content:
        "Most unused items may be returned within 30 days of delivery for a refund or exchange. Items should be in original packaging with tags attached.",
    },
    {
      title: "How to Start a Return",
      content: "",
      list: [
        `Email ${company.email} with your order number and reason for return`,
        "We will send a prepaid return label within 1 business day",
        "Pack items securely in original packaging and attach the label",
        "Drop off at any authorized shipping location",
        "Refunds are processed within 5–7 business days of receiving the return",
      ],
    },
    {
      title: "Non-Returnable Items",
      content: "",
      list: [
        "Items marked as final sale",
        "Used or altered products",
        "Items without original packaging or tags",
        "Gift cards",
      ],
    },
    {
      title: "Exchanges",
      content:
        "Need a different size or color? Email us and we will arrange an exchange. Replacement shipping is complimentary when the original item is eligible.",
    },
  ],
};

export const refundPolicy = {
  title: "Refund Policy",
  description: "How refunds are handled for KASTOR ENTERPRISES LLC orders.",
  sections: [
    {
      title: "Refund Eligibility",
      content:
        "Refunds are available for items returned within 30 days of delivery in unused condition with original packaging and tags. Sale items are eligible unless marked as final sale.",
    },
    {
      title: "Refund Processing Time",
      content:
        "Once we receive and inspect a return, refunds are processed within 5–7 business days to the original payment method. Banks may take an additional 3–5 business days to show the credit.",
    },
    {
      title: "Partial Refunds",
      content: "",
      list: [
        "Items with obvious signs of use or wear may receive a partial refund",
        "Items returned without original packaging may incur a 15% restocking fee",
        "Shipping costs are non-refundable unless the return is due to our error",
      ],
    },
    {
      title: "Defective or Wrong Items",
      content:
        "If you receive a defective or incorrect item, contact us. We will provide a prepaid return label and issue a full refund including original shipping, or send a replacement at no charge.",
    },
    {
      title: "Contact Us",
      content: `Questions about refunds? Email ${company.email}.`,
    },
  ],
};

export const privacyPolicy = {
  title: "Privacy Policy",
  description: "Last updated: January 1, 2026. How KASTOR ENTERPRISES LLC collects, uses, and protects information.",
  sections: [
    {
      title: "Information We Collect",
      content:
        "When you visit the website, create an account, or place an order, we may collect your name, email address, shipping address, and payment information. We also collect browsing data through cookies to improve the shopping experience. This storefront uses a demonstration checkout and does not process live payments.",
    },
    {
      title: "How We Use Your Information",
      content: "",
      list: [
        "Process and fulfill orders",
        "Send order confirmations and shipping updates",
        "Respond to customer service requests",
        "Send marketing communications (with your consent)",
        "Improve the website and product assortment",
        "Prevent fraud and ensure security",
      ],
    },
    {
      title: "Information Sharing",
      content:
        "We do not sell personal information. We share data only with trusted service providers who help operate the business — such as shipping carriers and payment processors — and only as needed to provide the service.",
    },
    {
      title: "Cookies",
      content:
        "We use cookies to remember cart, wishlist, and preferences. You can disable cookies in your browser, though some features may not function properly.",
    },
    {
      title: "Your Rights",
      content: `You may request access to, correction of, or deletion of your personal data by contacting ${company.email}.`,
    },
    {
      title: "Contact",
      content: `For privacy-related inquiries, email ${company.email}.`,
    },
  ],
};

export const termsPolicy = {
  title: "Terms & Conditions",
  description: "Please read these terms before using the KASTOR ENTERPRISES LLC website.",
  sections: [
    {
      title: "Acceptance of Terms",
      content:
        "By accessing and using the KASTOR ENTERPRISES LLC website, you agree to these Terms and Conditions. If you do not agree, please do not use the website.",
    },
    {
      title: "Products & Pricing",
      content:
        "We strive to display accurate product descriptions, images, and pricing. Errors may occur. We reserve the right to correct errors and to update information without prior notice. Prices are in US dollars.",
    },
    {
      title: "Orders & Payment",
      content:
        "Placing an order constitutes an offer to purchase. We reserve the right to refuse or cancel any order. Checkout on this website is a demonstration flow and does not process live payments.",
    },
    {
      title: "Intellectual Property",
      content:
        "All content on this website — including text, images, logos, and design — is the property of KASTOR ENTERPRISES LLC and protected by copyright and trademark laws. You may not reproduce, distribute, or use this content without written permission.",
    },
    {
      title: "Limitation of Liability",
      content:
        "KASTOR ENTERPRISES LLC shall not be liable for any indirect, incidental, or consequential damages arising from use of the website or products. Total liability shall not exceed the amount paid for the product in question.",
    },
    {
      title: "Governing Law",
      content:
        "These terms are governed by the laws of the United States. Any disputes shall be resolved in courts of competent jurisdiction.",
    },
  ],
};
