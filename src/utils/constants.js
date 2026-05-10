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
    name: "Premium Electronics Device",
    image: "https://via.placeholder.com/400x300?text=Electronics",
    price: 299.99,
    originCountry: "Japan",
    rating: 4.5,
    availableQuantity: 50,
    description: "High-quality electronic device with advanced features",
  },
  {
    name: "Luxury Leather Goods",
    image: "https://via.placeholder.com/400x300?text=Leather+Goods",
    price: 199.99,
    originCountry: "Italy",
    rating: 4.8,
    availableQuantity: 30,
    description: "Authentic leather products handcrafted with precision",
  },
  {
    name: "Organic Tea Collection",
    image: "https://via.placeholder.com/400x300?text=Tea",
    price: 45.99,
    originCountry: "India",
    rating: 4.3,
    availableQuantity: 100,
    description: "Premium organic tea from the finest plantations",
  },
];
