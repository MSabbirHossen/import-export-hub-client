# 🏗️ Import Export Hub - Architecture & Setup Guide

## Project Overview

Import Export Hub is a full-stack web application built with React and Firebase. It enables users to:

- **Browse** global products from exporters
- **Import** products into their personal collection
- **Export** their own products to the marketplace
- **Manage** inventory and import history

---

## 🎯 Architecture Overview

### Technology Stack

```
┌─────────────────────────────────────────────┐
│           Frontend (React + Vite)           │
│  - UI Components (Tailwind + DaisyUI)      │
│  - State Management (Context API)           │
│  - Routing (React Router v7)               │
└────────────────┬────────────────────────────┘
                 │
                 │ HTTPS
                 │
┌────────────────▼────────────────────────────┐
│       Firebase (Backend-as-a-Service)      │
│  ┌──────────────────────────────────────┐  │
│  │  Authentication                      │  │
│  │  - Email/Password Login              │  │
│  │  - Google OAuth                      │  │
│  └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────┐  │
│  │  Firestore (Database)                │  │
│  │  - Collections: products, imports    │  │
│  │  - Real-time sync                    │  │
│  │  - Security rules                    │  │
│  └──────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 📁 Folder Structure Explained

### `/src/components/` - Reusable Components

**Header.jsx**

- Navigation bar with logo
- User authentication UI
- Theme toggle button
- Mobile responsive menu

**Footer.jsx**

- Copyright information
- Social media links
- Quick links
- Contact information

**ProductCard.jsx**

- Display product in grid format
- Shows: image, name, price, rating, stock
- Links to product details

**ImportModal.jsx**

- Modal for importing products
- Quantity input with validation
- Prevents over-importing stock
- Calculates total price

**ProtectedRoute.jsx**

- Wraps private pages
- Redirects unauthenticated users to login
- Shows loading spinner while checking auth

### `/src/pages/` - Page Components

**HomePage.jsx**

- Hero banner section
- Latest 6 products display
- Feature highlights
- Marquee scrolling text
- Call-to-action sections

**LoginPage.jsx**

- Email/password form
- Google OAuth button
- Error handling with toasts
- Link to register page

**RegisterPage.jsx**

- Sign-up form with validation
- Password strength requirements
- Photo URL field
- Google OAuth option

**AllProductsPage.jsx**

- Displays all products
- Search by product name
- 3-column grid layout
- Filter results dynamically

**ProductDetailsPage.jsx**

- Full product information
- High-resolution image
- Stock availability display
- Import modal trigger
- Product reviews section

**AddExportPage.jsx**

- Form to create new products
- Image preview
- Country selection
- Stock quantity input
- Form validation

**MyExportsPage.jsx**

- Shows user's created products
- Inline edit functionality
- Delete button with confirmation
- Stock management

**MyImportsPage.jsx**

- Shows user's imported products
- Import quantity display
- Total price calculation
- Remove import button
- Links back to product details

### `/src/context/` - Global State Management

**AuthContext.jsx**

```javascript
Provides:
- User authentication state
- Login/Register/Logout functions
- Google OAuth integration
- Loading and error states
```

**ThemeContext.jsx**

```javascript
Provides:
- Dark/Light mode toggle
- Theme persistence (localStorage)
- System preference detection
```

### `/src/hooks/` - Custom React Hooks

**useProducts.js**

```javascript
Provides:
- fetchProducts() - Get all products
- fetchLatestProducts() - Get 6 latest
- fetchExporterProducts() - Get user's products
- addProduct() - Create new product
- updateProduct() - Modify product
- deleteProduct() - Remove product
- updateAvailableQuantity() - Decrease stock
```

**useImports.js**

```javascript
Provides:
- addImport() - Add to user's imports
- fetchUserImports() - Get user's imports
- removeImport() - Remove from imports
```

### `/src/utils/` - Utility Functions

**helpers.js**

```javascript
- showSuccess() - Success toast notification
- showError() - Error toast notification
- validateEmail() - Email validation
- validatePassword() - Password validation
- formatCurrency() - Currency formatting
- searchByName() - Search products
```

**constants.js**

```javascript
- COUNTRIES array
- ROUTES object
- DEFAULT_PRODUCT_IMAGE
- DEMO_PRODUCTS sample data
```

---

## 🔄 Data Flow

### User Authentication Flow

```
User visits site
        │
        ▼
Check if logged in (onAuthStateChanged)
        │
        ├─ YES → Load user data → Fetch user imports/exports
        │
        └─ NO → Show login/register options
```

### Product Import Flow

```
User clicks "Import Now"
        │
        ▼
ImportModal opens with product data
        │
User selects quantity (validated against stock)
        │
        ▼
User submits import
        │
        ├─ Add to imports collection
        ├─ Decrease product available quantity
        └─ Show success toast
        │
        ▼
Product details update in real-time
```

### Product Creation Flow

```
User fills Add Export form
        │
        ▼
Form validation (all fields required)
        │
        ▼
Submit to Firestore
        │
        ├─ Add to products collection
        ├─ Set exporterId to current user
        └─ Set timestamps
        │
        ▼
Product appears in All Products page
```

---

## 🔐 Security Implementation

### Protected Routes

```javascript
// Only authenticated users can access these:
- /add-export
- /my-exports
- /my-imports
```

### Firebase Security Rules

```javascript
// Rules should be set in Firebase Console:

// Products: Anyone can read, only owners can modify
match /products/{document=**} {
  allow read: if true;
  allow create: if request.auth != null;
  allow update, delete: if request.auth.uid == resource.data.exporterId;
}

// Imports: Users can only read/modify their own
match /imports/{document=**} {
  allow read: if request.auth.uid == resource.data.userId;
  allow create: if request.auth != null;
  allow delete: if request.auth.uid == resource.data.userId;
}

// Users: Anyone can read, users can update own
match /users/{document=**} {
  allow read: if true;
  allow create: if request.auth != null;
  allow update: if request.auth.uid == resource.id;
}
```

---

## 🗄️ Firestore Database Structure

### Collections Layout

```
Firebase Project
│
├── products/                    ← All marketplace products
│   ├── doc1 → {product data}
│   ├── doc2 → {product data}
│   └── doc3 → {product data}
│
├── imports/                     ← User imports
│   ├── import1 → {import data}
│   ├── import2 → {import data}
│   └── import3 → {import data}
│
└── users/                       ← User profiles
    ├── uid1 → {user data}
    ├── uid2 → {user data}
    └── uid3 → {user data}
```

---

## ⚙️ Component Composition

### Page Layout Structure

```
<BrowserRouter>
  <AuthProvider>
    <ThemeProvider>
      <Header />      ← Navigation, Auth UI, Theme Toggle
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          ...
          <Route path="/protected" element={
            <ProtectedRoute>
              <ProtectedPage />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <Footer />      ← Copyright, Links, Social
      <ToastContainer />  ← Notifications
    </ThemeProvider>
  </AuthProvider>
</BrowserRouter>
```

---

## 🚀 Deployment Architecture

### Frontend Deployment (Netlify/Vercel)

```
Source Code
    │
    ├─ GitHub Repository
    │
    ▼
Build Process (npm run build)
    │
    ├─ Vite transpiles JSX
    ├─ Tailwind CSS compiles
    ├─ Minified output
    │
    ▼
/dist folder created
    │
    ▼
CDN Distribution (Global)
    │
    ▼
User Browsers (Cached & Fast)
```

### Backend (Firebase)

```
Firestore Database
    │
    ├─ Auto-scaling
    ├─ Global replication
    ├─ Real-time sync
    │
Firebase Auth
    │
    ├─ Email/Password
    ├─ OAuth Providers
    ├─ Token management
```

---

## 📊 Key Integration Points

### Firebase Authentication

```javascript
// In AuthContext.jsx
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const auth = getAuth(app);
// Handles: login, register, logout, Google OAuth
```

### Firestore Database

```javascript
// In useProducts.js
import { collection, addDoc, getDocs } from "firebase/firestore";

const db = getFirestore(app);
// Handles: CRUD operations on collections
```

### Real-time Updates

```javascript
// Firestore automatically syncs data
// Components re-render when data changes
// No manual API polling needed
```

---

## 🎨 Styling Architecture

### CSS Framework Stack

```
HTML
  │
  ▼
Tailwind CSS (Utility classes)
  │
  ├─ Responsive utilities (@media)
  ├─ Color system
  ├─ Spacing scale
  │
  ▼
DaisyUI Components (Higher-level components)
  │
  ├─ Buttons
  ├─ Cards
  ├─ Forms
  ├─ Navigation
  │
  ▼
Custom CSS (index.css)
  │
  ├─ Global styles
  ├─ Animations
  ├─ Custom utilities
  │
  ▼
Final Styled Component
```

---

## 🔄 State Management Flow

### Global State Hierarchy

```
App Component
│
├─ AuthProvider
│  │
│  └─ useAuth() → { user, login, logout, register }
│
├─ ThemeProvider
│  │
│  └─ useTheme() → { theme, toggleTheme }
│
└─ Routes
   │
   └─ Individual Pages
      │
      ├─ useProducts() → { products, addProduct, ... }
      ├─ useImports() → { imports, addImport, ... }
      ├─ useAuth() → { user, ... }
      └─ useTheme() → { theme, toggleTheme }
```

---

## 🧪 Testing Scenarios

### Test User Flows

1. **New User Registration**
   - Visit home → Register → Fill form → Create account → Auto-login

2. **Import Product**
   - Browse products → Click details → Import Now → Select qty → Submit → See in My Imports

3. **Export Product**
   - Login → Add Export → Fill form → Submit → See in My Exports

4. **Search Products**
   - Visit All Products → Type in search → See filtered results

5. **Dark Mode**
   - Click theme toggle → See dark theme applied → Refresh → Persists

---

## 📈 Performance Optimizations

- ✅ Code splitting (lazy routes)
- ✅ Image optimization
- ✅ Firestore indexing
- ✅ Component memoization (where needed)
- ✅ CSS minification
- ✅ Tree shaking (Vite)
- ✅ CDN caching

---

## 🐛 Common Issues & Solutions

| Issue                   | Cause                  | Solution                        |
| ----------------------- | ---------------------- | ------------------------------- |
| Firebase not connecting | Wrong credentials      | Check .env.local has all values |
| Images not loading      | Invalid URL            | Use working image URLs          |
| Auth loop               | Missing ProtectedRoute | Wrap private routes correctly   |
| Styles broken           | CSS not bundled        | Clear cache, rebuild            |
| Imports not saving      | Security rules         | Update Firestore rules          |

---

## 📝 Development Notes

### Best Practices Used

1. **Separation of Concerns**
   - Components: UI rendering
   - Hooks: Logic & state
   - Context: Global state
   - Utils: Helper functions

2. **Error Handling**
   - Try-catch blocks
   - Toast notifications
   - User-friendly messages

3. **Performance**
   - Lazy loading routes
   - Optimized re-renders
   - Efficient queries

4. **Security**
   - Protected routes
   - Firebase security rules
   - Input validation

5. **Maintainability**
   - Clear file structure
   - Comprehensive comments
   - Consistent naming
   - Modular components

---

## 🚀 Next Steps for Enhancement

- Add product categories
- Implement reviews/ratings system
- Add wishlist feature
- Payment integration
- CSV export for My Exports
- Admin dashboard
- Email notifications
- Advanced analytics

---

**Document Version:** 1.0  
**Last Updated:** January 2025
