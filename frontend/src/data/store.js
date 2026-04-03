export const productMetaById = {
  1: {
    audience: "men",
    navKey: "new-featured",
    image:
      "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto%2Cu_9ddf04c7-2a9a-4d76-add1-d15af8f0263d%2Cc_scale%2Cfl_relative%2Cw_1.0%2Ch_1.0%2Cfl_layer_apply/6785ad85-33be-4269-bac1-fa769af96cb4/W%2BAIR%2BZOOM%2BPEGASUS%2B41.png",
    imageAlt: "Black Nike running shoe with a white swoosh and white midsole."
  },
  2: {
    audience: "men",
    navKey: "men",
    image:
      "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/c45625a8-d550-48b7-bab4-1de1a54ecb88/W%2BNIKE%2BVOMERO%2B18.png",
    imageAlt: "Black Nike road running shoe with a white swoosh and cream midsole."
  },
  3: {
    audience: "women",
    navKey: "women",
    image:
      "https://static.nike.com/a/images/t_PDP_144_v1/f_auto%2Cq_auto%3Aeco/ade0910d-74a2-4a74-8c4f-785ec0fa129e/W%2BNIKE%2BJOURNEY%2BRUN.png",
    imageAlt: "White Nike running shoe with peach and silver accents."
  },
  4: {
    audience: "kids",
    navKey: "kids",
    image:
      "https://static.nike.com/a/images/t_default/b7a3bd94-156c-4132-bc5f-0b62d323f714/W%2BAIR%2BZOOM%2BPEGASUS%2B41.png",
    imageAlt: "White Nike running shoe on a light background."
  },
  5: {
    audience: "women",
    navKey: "new-featured",
    image:
      "https://static.nike.com/a/images/t_default/7a3d7ab7-6252-44a3-a176-db7c1eddd54f/W+NIKE+P-6000.png",
    imageAlt: "Silver and white Nike lifestyle shoe with layered retro upper."
  },
  6: {
    audience: "men",
    navKey: "jordan",
    image:
      "https://static.nike.com/a/images/t_default/35a12e63-6ecb-4621-83d6-f8b33dcb1626/JORDAN+SPIZIKE+LOW.png",
    imageAlt: "Black and red Jordan shoe on a clean product background."
  }
};

export const navItems = [
  { label: "New & Featured", href: "#featured", key: "new-featured" },
  { label: "Men", href: "#featured", key: "men" },
  { label: "Women", href: "#featured", key: "women" },
  { label: "Kids", href: "#featured", key: "kids" },
  { label: "Jordan", href: "#featured", key: "jordan" }
];

export const campaignCards = [
  {
    eyebrow: "Performance Running",
    title: "Velocity rebuilt for everyday speed",
    copy: "Engineered foam, adaptive traction, and a lighter upper tuned for daily mileage.",
    cta: "Shop runners",
    href: "#featured"
  },
  {
    eyebrow: "Street Essentials",
    title: "Minimal shape. Maximum presence.",
    copy: "Monochrome lifestyle silhouettes designed to move from commute to night run.",
    cta: "Explore lifestyle",
    href: "#stories"
  },
  {
    eyebrow: "Training Studio",
    title: "Stable enough for the floor, fast enough for the sprint",
    copy: "Built for hybrid athletes who switch between strength, mobility, and motion.",
    cta: "Train harder",
    href: "#checkout"
  }
];

export const categories = [
  { name: "Running", detail: "Responsive cushioning for daily distance" },
  { name: "Basketball", detail: "Grip, lift, and containment for game day" },
  { name: "Training", detail: "Structured support with agile underfoot feel" },
  { name: "Lifestyle", detail: "Sculpted silhouettes for everyday rotation" },
  { name: "Trail", detail: "Weather-ready builds with rugged traction" }
];

export const storyMoments = [
  {
    tag: "Members Access",
    title: "Free delivery and 30-day returns",
    copy: "Create an account and unlock drop alerts, faster checkout, and members-only price windows."
  },
  {
    tag: "Curated Fit",
    title: "Shop by movement, not only by product",
    copy: "Browse collections built around training, commute, recovery, and weekend performance."
  },
  {
    tag: "Fast Checkout",
    title: "Demo-safe orders with a live backend path",
    copy: "The storefront stays shoppable even when the API is offline, then switches back to the real order flow when your backend is available."
  }
];

export const fallbackProducts = [
  {
    id: 1,
    name: "Flux Runner Elite",
    category: "Running",
    description: "Featherweight distance shoe with sculpted heel support and rebound foam.",
    price: 5890,
    badge: "New",
    accent: "linear-gradient(135deg, #ff6b2c 0%, #ffb36b 100%)",
    ...productMetaById[1]
  },
  {
    id: 2,
    name: "Arc Court Elevate",
    category: "Basketball",
    description: "High-traction outsole and locked-in midfoot wrap for explosive cuts.",
    price: 6290,
    badge: "Hot",
    accent: "linear-gradient(135deg, #111111 0%, #595959 100%)",
    ...productMetaById[2]
  },
  {
    id: 3,
    name: "Form Studio X",
    category: "Training",
    description: "Wide platform trainer with zoned stability and quick-react forefoot flex.",
    price: 5190,
    badge: "Best Seller",
    accent: "linear-gradient(135deg, #0f766e 0%, #69d4c7 100%)",
    ...productMetaById[3]
  },
  {
    id: 4,
    name: "Metro Glide 02",
    category: "Lifestyle",
    description: "Soft streetwear cushioning and layered materials for all-day wear.",
    price: 5490,
    badge: "Limited",
    accent: "linear-gradient(135deg, #6d28d9 0%, #d8b4fe 100%)",
    ...productMetaById[4]
  },
  {
    id: 5,
    name: "Echo Street P-6000",
    category: "Lifestyle",
    description: "Retro runner lines with layered comfort for women’s everyday rotation.",
    price: 6790,
    badge: "Trending",
    accent: "linear-gradient(135deg, #bfc8d6 0%, #f5f5f5 100%)",
    ...productMetaById[5]
  },
  {
    id: 6,
    name: "Jordan Spizike Low",
    category: "Basketball",
    description: "Icon-led Jordan design with street-ready comfort and bold heritage details.",
    price: 8990,
    badge: "Jordan",
    accent: "linear-gradient(135deg, #2b2b2b 0%, #c1121f 100%)",
    ...productMetaById[6]
  }
];
