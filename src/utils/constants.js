// Constants used throughout the application
export const COUNTRIES = [
  "USA",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "China",
  "India",
  "Brazil",
  "Mexico",
  "Singapore",
  "South Korea",
  "UAE",
  "Saudi Arabia",
];

export const DEFAULT_PRODUCT_IMAGE =
  "https://via.placeholder.com/400x300?text=Product+Image";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  ALL_PRODUCTS: "/products",
  PRODUCT_DETAILS: "/product/:id",
  ADD_EXPORT: "/add-export",
  MY_EXPORTS: "/my-exports",
  MY_IMPORTS: "/my-imports",
};

export const FALLBACK_USER_IMAGE =
  "https://via.placeholder.com/40x40?text=User";

export const DEMO_PRODUCTS = [
  {
    productName: "Premium Electronics Device",
    images: ["https://via.placeholder.com/400x300?text=Electronics"],
    unitPrice: 299.99,
    currency: "USD",
    quantity: 50,
    unit: "pcs",
    category: "Electronics",
    description: "High-quality electronic device with advanced features",
  },
  {
    productName: "Luxury Leather Goods",
    images: ["https://via.placeholder.com/400x300?text=Leather+Goods"],
    unitPrice: 199.99,
    currency: "USD",
    quantity: 30,
    unit: "pcs",
    category: "Fashion",
    description: "Authentic leather products handcrafted with precision",
  },
  {
    productName: "Organic Tea Collection",
    images: ["https://via.placeholder.com/400x300?text=Tea"],
    unitPrice: 45.99,
    currency: "USD",
    quantity: 100,
    unit: "box",
    category: "Food",
    description: "Premium organic tea from the finest plantations",
  },
];
