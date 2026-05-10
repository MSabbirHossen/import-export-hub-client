# 🚢 Import Export Hub

A modern, full-stack web application for global import and export marketplace management. Buy and sell products worldwide with a clean, intuitive interface.

**Live Site:** [Deploy on Netlify/Vercel]  
**GitHub Repository:** [Your GitHub Link]

---

## ✨ Key Features

- 🌍 **Global Marketplace** - Browse and list products from suppliers worldwide
- 🔐 **Secure Authentication** - Email/password and Google OAuth login
- 🛒 **Easy Importing** - Import products with quantity selection and instant stock updates
- 📦 **Product Management** - Create, update, and delete export listings
- 🎯 **Advanced Search** - Search products by name across the marketplace
- 🌙 **Dark/Light Mode** - Toggle between themes for comfortable browsing
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- ⚡ **Real-time Updates** - Instant synchronization across the platform
- 🎨 **Modern UI** - Built with Tailwind CSS and DaisyUI components

---

## 🛠️ Tech Stack

### Frontend

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Lightning-fast build tool
- **React Router 7.13.0** - Client-side routing
- **Tailwind CSS 4.2.4** - Utility-first CSS framework
- **DaisyUI 5.5.14** - Component library
- **Firebase 12.12.1** - Authentication & Database
- **Framer Motion 12.0.0** - Animations
- **React Toastify 11.0.5** - Toast notifications

### Backend & Database

- **Firebase Authentication** - Secure user login
- **Firestore** - NoSQL cloud database
- **Google OAuth** - Third-party authentication

### Additional Libraries

- **React Icons 5.5.0** - Icon library
- **React Fast Marquee 1.6.5** - Scrolling text
- **Date-fns 4.1.0** - Date utilities

---

## 📋 Project Structure

```
import-export-hub-client/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Header.jsx      # Navigation header
│   │   ├── Footer.jsx      # Footer section
│   │   ├── ProductCard.jsx # Product card display
│   │   ├── ImportModal.jsx # Import quantity modal
│   │   └── ProtectedRoute.jsx # Route protection
│   ├── pages/              # Page components
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── AllProductsPage.jsx
│   │   ├── ProductDetailsPage.jsx
│   │   ├── AddExportPage.jsx
│   │   ├── MyExportsPage.jsx
│   │   └── MyImportsPage.jsx
│   ├── context/            # Context providers
│   │   ├── AuthContext.jsx # Authentication state
│   │   └── ThemeContext.jsx # Theme management
│   ├── hooks/              # Custom React hooks
│   │   ├── useProducts.js  # Product operations
│   │   └── useImports.js   # Import operations
│   ├── config/             # Configuration files
│   │   └── firebase.js     # Firebase setup
│   ├── utils/              # Utility functions
│   │   ├── helpers.js      # Helper functions
│   │   └── constants.js    # App constants
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static files
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── .env.example           # Environment variables template
└── README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Firebase Project** (for backend setup)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/import-export-hub.git
   cd import-export-hub-client
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Firebase**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project (or use existing)
   - Create a web app in your Firebase project
   - Copy your Firebase config

4. **Configure environment variables**
   - Copy `.env.example` to `.env.local`
   - Add your Firebase credentials:

   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   ```

5. **Create Firestore Collections**
   - In Firebase Console, create these collections:
     - `products` - Store all products
     - `imports` - Store user imports
     - `users` - Store user profiles

### Running Locally

```bash
# Start development server
npm run dev

# The app will open at http://localhost:3000
```

### Building for Production

```bash
# Build the app
npm run build

# Preview the production build
npm run preview
```

---

## 📱 Pages & Features

### 1. **Home Page**

- Hero banner with call-to-action
- Latest 6 products carousel
- Feature highlights section
- Marquee scrolling text
- Quick navigation

### 2. **Authentication**

- **Login** - Email/password or Google OAuth
- **Register** - Create new account with password validation
- Password requirements:
  - Minimum 6 characters
  - At least 1 uppercase letter
  - At least 1 lowercase letter

### 3. **All Products**

- 3-column responsive grid
- Product search by name
- Product filters (optional)
- Real-time product updates

### 4. **Product Details**

- Full product information
- Stock availability check
- Rating and reviews
- Import quantity selector
- Seller information

### 5. **Add Export**

- Form to create new products
- Image URL preview
- Country selection dropdown
- Quantity input
- Automatic database sync

### 6. **My Exports** (Protected)

- View all products created by user
- Edit product details inline
- Delete products
- Real-time inventory updates
- Stock management

### 7. **My Imports** (Protected)

- View all imported products
- Import date and quantity display
- Quick product link access
- Remove imports
- Total price calculation

---

## 🔐 Security Features

- ✅ Protected routes (private pages require login)
- ✅ Firebase Authentication
- ✅ Password validation
- ✅ User data isolation
- ✅ Secure token management
- ✅ HTTPS connection (on production)

---

## 🎨 Design Features

- 🎯 Consistent UI/UX design
- 📐 3-column grid layouts
- 🖼️ Uniform image sizing
- 🎨 DaisyUI component library
- 🌈 Color-coded badges and alerts
- ♿ Accessible form controls
- 📱 Mobile-first responsive design
- 🌙 Dark mode support

---

## 💾 Database Schema

### Products Collection

```javascript
{
  id: string,
  name: string,
  image: string,
  price: number,
  originCountry: string,
  rating: number,
  availableQuantity: number,
  description: string,
  exporterId: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Imports Collection

```javascript
{
  id: string,
  userId: string,
  productId: string,
  productData: object,
  quantity: number,
  createdAt: timestamp
}
```

### Users Collection

```javascript
{
  uid: string,
  email: string,
  name: string,
  photoURL: string,
  role: string, // 'importer' or 'exporter'
  createdAt: timestamp
}
```

---

## 🚀 Deployment

### Deploy to Netlify

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Connect to Netlify**
   - Push to GitHub
   - Connect GitHub repo to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`

3. **Add environment variables**
   - In Netlify dashboard, add all `VITE_*` variables from `.env`

### Deploy to Vercel

1. **Push to GitHub**

   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Import project from GitHub
   - Add environment variables
   - Deploy automatically

---

## 📚 API Integration

All data is managed through Firebase:

- **Authentication** - Firebase Auth (email/password, Google OAuth)
- **Database** - Firestore (real-time updates)
- **Storage** - Firebase Storage (product images)

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build           # Build for production
npm run preview         # Preview production build

# Linting
npm run lint            # Run ESLint
```

---

## 📝 Git Commit Best Practices

This project follows meaningful commit practices:

- ✅ Descriptive commit messages
- ✅ Atomic commits (one feature per commit)
- ✅ Minimum 15 client-side commits
- ✅ Clear branch naming

Example commits:

```
git commit -m "feat: add product search functionality"
git commit -m "fix: resolve import modal quantity validation"
git commit -m "style: update header navigation styling"
git commit -m "refactor: optimize product card component"
```

---

## 🐛 Troubleshooting

### Issue: Firebase Not Connecting

- **Solution**: Check `.env.local` file has correct Firebase credentials
- Verify Firebase project has Firestore database created

### Issue: Google OAuth Not Working

- **Solution**: Add your domain to Firebase Authorized domains
- Ensure Google Client ID is correct

### Issue: Images Not Loading

- **Solution**: Use valid image URLs
- Check image URL is accessible from browser
- Images must be under 5MB for optimal performance

### Issue: Styles Not Applying

- **Solution**: Clear browser cache
- Rebuild with `npm run build`
- Check Tailwind CSS config includes all file paths

---

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourname](https://github.com/yourname)
- Email: your.email@example.com
- Portfolio: [yourportfolio.com](https://yourportfolio.com)

---

## 🙏 Acknowledgments

- Firebase for backend services
- DaisyUI for beautiful components
- Tailwind CSS for styling utilities
- React community for amazing tools
- All contributors and testers

---

## 📞 Support

Have questions? Feel free to:

- Open an issue on GitHub
- Contact via email
- Check existing documentation
- Review code comments for implementation details

---

**Made with ❤️ for the global trading community**

_Last Updated: May 2026_
#   i m p o r t - e x p o r t - h u b - c l i e n t 
 
 
