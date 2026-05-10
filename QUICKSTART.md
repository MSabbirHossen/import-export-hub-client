# ⚡ Quick Start Guide

Get Import Export Hub running in 5 minutes!

---

## 🚀 Prerequisites

Before starting, make sure you have:

- **Node.js v18+** - [Download](https://nodejs.org)
- **npm or yarn** - Comes with Node.js
- **Git** - [Download](https://git-scm.com)
- **Code Editor** - VS Code recommended
- **Firebase Account** - [Sign up free](https://firebase.google.com)

---

## ⏱️ 5-Minute Setup

### 1️⃣ Clone & Install (2 min)

```bash
# Clone repository
git clone https://github.com/yourusername/import-export-hub.git
cd import-export-hub-client

# Install dependencies
npm install
```

### 2️⃣ Firebase Setup (1 min)

1. Create Firebase project: https://console.firebase.google.com
2. Enable Email/Password & Google Auth
3. Create Firestore Database
4. Copy your config credentials

### 3️⃣ Environment Configuration (1 min)

Create `.env` file in root:

```
VITE_FIREBASE_API_KEY=YOUR_API_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_BUCKET.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com
```

### 4️⃣ Start Development (1 min)

```bash
npm run dev
```

App opens at http://localhost:3000 🎉

---

## 🎯 First Actions

### Create Account

1. Click "Register" button
2. Fill in: Name, Email, Password, Photo URL
3. Password must have: 6+ chars, uppercase, lowercase

### Add Product (Export)

1. Log in to your account
2. Click "Add Export" in navigation
3. Fill product details
4. Click "Add Export"

### Import Product

1. Go to "All Products"
2. Click "See Details" on any product
3. Click "Import Now"
4. Select quantity
5. Click "Confirm Import"

### View Your Data

- **My Exports** - Products you created
- **My Imports** - Products you imported
- **All Products** - Browse marketplace

---

## 🔧 Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linter
npm run lint

# Install new package
npm install package-name
```

---

## 📁 Key Files to Know

| File                          | Purpose                      |
| ----------------------------- | ---------------------------- |
| `src/App.jsx`                 | Main app component & routing |
| `src/config/firebase.js`      | Firebase configuration       |
| `src/context/AuthContext.jsx` | Authentication state         |
| `.env`                        | Environment variables        |
| `package.json`                | Dependencies & scripts       |
| `tailwind.config.js`          | Styling configuration        |

---

## 🐛 Quick Troubleshooting

| Problem               | Solution                         |
| --------------------- | -------------------------------- |
| Port 3000 in use      | Run `npm run dev -- --port 3001` |
| Module not found      | Run `npm install` again          |
| Firebase auth failing | Check `.env` variables           |
| Styles not loading    | Clear browser cache              |
| Can't import products | Check Firestore rules are set    |

---

## ✅ Checklist

Before going live:

- [ ] Firebase project created
- [ ] All env variables added
- [ ] Can register and login
- [ ] Can create products (exports)
- [ ] Can import products
- [ ] Search works
- [ ] Dark mode works
- [ ] Responsive on mobile

---

## 📚 Next Steps

1. **Customize Design**
   - Update colors in `tailwind.config.js`
   - Modify brand name in `Header.jsx`

2. **Add Content**
   - Update footer links
   - Add your company info

3. **Deploy**
   - Deploy to Netlify or Vercel
   - Set production env variables

4. **Scale**
   - Add more features
   - Optimize performance
   - Set up monitoring

---

## 🆘 Need Help?

- Check [README.md](./README.md) for full documentation
- See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
- Read [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for Firebase details
- Check code comments in `/src` files

---

## 💡 Pro Tips

✅ Use VS Code extensions:

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Firebase Explorer

✅ Keep `.env` file secure:

- Never commit to GitHub
- Use `.env.local` for local testing
- Add to `.gitignore`

✅ Test before deploying:

- Run `npm run build` locally
- Test all pages and features
- Check mobile responsiveness

---

## 🎓 Learning Resources

- [React Tutorial](https://react.dev/learn)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Happy coding! 🚀**

---

**Last Updated:** January 2025
