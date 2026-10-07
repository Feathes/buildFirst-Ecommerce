// Category cards on the home page
export const categories = [
  {
    id: 1,
    title: "Electronics",
    text: "Gadgets and accessories for everyday use.",
    icon: "🎧",
    items: ["Headphones", "Speakers", "Smartwatches"],
    link: "/products?category=Electronics",
  },
  {
    id: 2,
    title: "Battery",
    text: "Stay charged with power banks and cells.",
    icon: "🔋",
    items: ["Power banks", "Rechargeable cells", "Chargers"],
    link: "/products?category=Battery",
  },
  {
    id: 3,
    title: "All categories",
    text: "Browse everything we have in the store.",
    icon: "🛍️",
    items: ["View all"],
    link: "/products",
  },
];

// Same fields as your Mongoose Product schema (_id comes from MongoDB)
export const products = [
  {
    _id: "1",
    name: "Wireless Headphones",
    description:
      "Over-ear Bluetooth headphones with deep bass, active noise reduction and up to 30 hours of battery life. Comes with a carry case and a fast-charging USB-C cable.",
    price: "2499",
    category: "Electronics",
    stock: "25",
    imageUrl: "https://picsum.photos/seed/headphones/600/450",
    rating: 4.5,
    numReviews: 128,
  },
  {
    _id: "2",
    name: "Power Bank 20000mAh",
    description:
      "High-capacity power bank with dual USB output and 22.5W fast charging. Charges a phone about 4 times on a single charge. Includes overcharge and short-circuit protection.",
    price: "1799",
    category: "Battery",
    stock: "40",
    imageUrl: "https://picsum.photos/seed/powerbank/600/450",
    rating: 4.3,
    numReviews: 86,
  },
  {
    _id: "3",
    name: "Smart Watch",
    description:
      "AMOLED display smartwatch with heart-rate and sleep tracking, 100+ sport modes, call notifications and a 7-day battery.",
    price: "3299",
    category: "Electronics",
    stock: "12",
    imageUrl: "https://picsum.photos/seed/smartwatch/600/450",
    rating: 4.2,
    numReviews: 54,
  },
];

export const features = [
  { id: 1, icon: "🚚", title: "Free Shipping", text: "On orders above ₹999" },
  { id: 2, icon: "↩️", title: "Easy Returns", text: "7-day return policy" },
  { id: 3, icon: "🔒", title: "Secure Payment", text: "100% safe checkout" },
  { id: 4, icon: "💬", title: "24/7 Support", text: "We're always here" },
];
