// Roll'd Prototype — Mock Data

const STORE = {
  name: "Roll'd Geelong",
  address: "123 Moorabool St, Geelong VIC 3220",
  hours: "10:00 AM - 9:00 PM",
};

const CATEGORIES = [
  { id: "home", name: "Home", icon: "🏠" },
  { id: "meal-deals", name: "Meal deals", icon: "🎉" },
  { id: "pho", name: "Pho", icon: "🍜" },
  { id: "noodles", name: "Noodles", icon: "🍝" },
  { id: "soldiers", name: "Soldiers", icon: "🌯" },
  { id: "bao", name: "Bao", icon: "🥟" },
  { id: "com", name: "Com", icon: "🍚" },
  { id: "goi", name: "Gỏi", icon: "🥗" },
  { id: "sides", name: "Sides", icon: "🥠" },
  { id: "drinks", name: "Drink", icon: "🥤" },
];

const MENU_CATEGORIES = [
  { id: "pho", name: "Pho", subtitle: "Noodle Salad", image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=200&h=200&fit=crop" },
  { id: "noodle-soup", name: "Noodle soup", subtitle: "Noodle Soup", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop" },
  { id: "soldiers", name: "Soldiers", subtitle: "Rice paper rolls", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=200&h=200&fit=crop" },
  { id: "bao", name: "Bao", subtitle: "Steamed buns", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&h=200&fit=crop" },
  { id: "com", name: "Com", subtitle: "Rice", image: "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=200&h=200&fit=crop" },
  { id: "goi", name: "Gỏi", subtitle: "Vietnam Salad", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop" },
];

const PRODUCTS = [
  {
    id: "seafood-spr-rolls",
    name: "Seafood Spr Rolls",
    category: "Sides",
    calories: 1120,
    calUnit: "KJ",
    price: 5.50,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=300&h=300&fit=crop",
    description: "Crispy spring rolls filled with fresh seafood and herbs.",
  },
  {
    id: "vietnam-iced-coffee",
    name: "Vietnam Iced Coffee",
    category: "Drink",
    calories: 995,
    calUnit: "kJ",
    price: 4.50,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop",
    description: "Traditional Vietnamese iced coffee with condensed milk.",
  },
  {
    id: "vegetable-rolls",
    name: "Vegetable Rolls",
    category: "Sides",
    calories: 850,
    calUnit: "kJ",
    price: 4.50,
    vegan: true,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&h=300&fit=crop",
    description: "Fresh rice paper rolls with seasonal vegetables.",
  },
  {
    id: "pho-bo",
    name: "Mixed Beef & Chicken Pho",
    category: "Pho",
    calories: 1850,
    calUnit: "kJ",
    price: 15.50,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=300&h=300&fit=crop",
    description: "Pho is a flavourful Vietnamese noodle soup, typically made with beef or chicken broth, and rice noodles.",
  },
  {
    id: "chicken-pho",
    name: "Chicken Pho",
    category: "Pho",
    calories: 1650,
    calUnit: "kJ",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=300&fit=crop",
    description: "Classic chicken pho with rice noodles and fresh herbs.",
  },
  {
    id: "mushroom-tofu-pho",
    name: "Mushroom & Tofu Pho",
    category: "Pho",
    calories: 1400,
    calUnit: "kJ",
    price: 14.50,
    vegan: true,
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=300&h=300&fit=crop",
    description: "Vegan pho with mushrooms, tofu, and aromatic broth.",
  },
  {
    id: "bbq-chicken-bao",
    name: "BBQ Chicken Bao",
    category: "Bao",
    calories: 980,
    calUnit: "kJ",
    price: 8.50,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&h=300&fit=crop",
    description: "Fluffy steamed bun filled with flavourful BBQ chicken, fried shallot, fresh herbs and vegetables, topped with chilli mayonnaise sauce.",
    rating: 4.8,
    reviews: 124,
    modifiers: [
      {
        name: "Size",
        type: "radio",
        required: true,
        options: [
          { name: "Regular", price: 0, calories: "980 kJ" },
          { name: "Large", price: 3.00, calories: "1460 kJ" },
        ],
      },
      {
        name: "Customise bao",
        type: "checkbox",
        options: [
          { name: "Extra BBQ Chicken", price: 2.50 },
          { name: "Extra Lemongrass Beef", price: 2.50 },
          { name: "Extra Roast Pork", price: 2.50 },
          { name: "Extra Tofu", price: 2.00 },
          { name: "Extra Duck", price: 3.00 },
        ],
      },
    ],
  },
  {
    id: "crispy-prawn",
    name: "Crispy Prawn",
    category: "Sides",
    calories: 995,
    calUnit: "kJ",
    price: 4.50,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=300&fit=crop",
    description: "Golden crispy prawns served with sweet chilli sauce.",
  },
  {
    id: "soldier-1-drink",
    name: "1 Soldier & 1 Drink",
    category: "Meal deals",
    calories: 120,
    calUnit: "cal",
    price: 7.00,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=300&h=300&fit=crop",
    description: "Choose any soldier roll with a drink.",
  },
  {
    id: "2-soldiers-1-drink",
    name: "2 Soldiers & 1 Drink",
    category: "Meal deals",
    calories: 120,
    calUnit: "cal",
    price: 7.00,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&h=300&fit=crop",
    description: "Choose any two soldier rolls with a drink.",
  },
  {
    id: "seafood-pho",
    name: "Seafood Pho",
    category: "Pho",
    calories: 1900,
    calUnit: "kJ",
    price: 16.50,
    image: "https://images.unsplash.com/photo-1576577445504-6af96477db52?w=300&h=300&fit=crop",
    description: "Seafood pho with prawns, squid, and fish cake.",
  },
  {
    id: "sweet-potato-fries",
    name: "Sweet Potato Fries",
    category: "Sides",
    calories: 780,
    calUnit: "kJ",
    price: 5.00,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=300&fit=crop",
    description: "Crispy sweet potato fries with aioli.",
  },
];

const MEAL_DEALS = [
  {
    id: "deal-1",
    title: "2 Fresh Rolls & 1 Drink $12",
    description: "Don't miss the offer to enjoy double rolls with drink",
    price: 12.00,
    originalPrice: 15.00,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=200&fit=crop",
  },
  {
    id: "deal-2",
    title: "Family Pack $35",
    description: "4 rolls, 2 sides, and 4 drinks for the whole family",
    price: 35.00,
    originalPrice: 45.00,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=200&fit=crop",
  },
];

const CART_ITEMS = [
  {
    id: "cart-1",
    name: "Meal Combo 2",
    details: "1 x Roll BBQ Chicken, Hoisin Sauce, Sriracha sauce\n1 x Roll Garlic Prawn, Hoisin Sauce, Sriracha sauce",
    price: 12.00,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=100&h=100&fit=crop",
  },
];

const RECENTLY_ORDERED = [
  { name: "BBQ Chicken Bao", category: "Bao Steamed Bun", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=80&h=80&fit=crop" },
  { name: "Vietnamese Iced Coffee", category: "Beverages", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=80&h=80&fit=crop" },
  { name: "1 Soldier & 1 Drink", category: "Meal Deals", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=80&h=80&fit=crop" },
];

const RECENTLY_SEARCHED = [
  { name: "Low Carb Tofu Soldier", category: "Soldiers" },
  { name: "Sweet Potato Fries", category: "Sides" },
  { name: "Vietnamese Iced Coffee", category: "Beverages" },
];

const SUGGESTIONS = [
  { ...PRODUCTS[0], badge: "Best seller" },
  PRODUCTS[7],
  PRODUCTS[1],
];
