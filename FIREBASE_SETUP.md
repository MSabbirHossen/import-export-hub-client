# 🔥 Firebase Setup Guide

This guide walks you through setting up Firebase for the Import Export Hub project.

---

## Step 1: Create Firebase Project

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com

2. **Create a new project**
   - Click "Create a project" button
   - Enter project name: `import-export-hub`
   - Accept terms and continue
   - Choose analytics options (optional)
   - Click "Create project"

---

## Step 2: Create Web App

1. **Add web app to project**
   - In Firebase Console, look for "Web" icon or "Add app" button
   - Select "Web" platform
   - Give your app a name: `import-export-hub-web`
   - Check "Also set up Firebase Hosting for this app" (optional)
   - Click "Register app"

2. **Copy Firebase Configuration**
   - You'll see a script with config object
   - Copy the config details:

   ```javascript
   {
     apiKey: "YOUR_API_KEY",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef123456"
   }
   ```

3. **Add to .env file**
   ```
   VITE_FIREBASE_API_KEY=YOUR_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
   ```

---

## Step 3: Enable Authentication Methods

1. **Go to Authentication**
   - In Firebase Console, click "Authentication" (left sidebar)
   - Click "Get started" or "Sign-in method" tab

2. **Enable Email/Password**
   - Click on "Email/Password"
   - Toggle "Enable"
   - Check "Email link sign-in" (optional)
   - Click "Save"

3. **Enable Google OAuth**
   - Click on "Google"
   - Toggle "Enable"
   - Select project support email
   - Add application name and logo (optional)
   - Click "Save"

4. **Set Authorized Domains** (for production)
   - Go to Authentication → Settings → Authorized domains
   - Add your domain (e.g., `yourdomain.com`)
   - Firebase Hosting domain is auto-added

---

## Step 4: Create Firestore Database

1. **Create Firestore Database**
   - In Firebase Console, click "Firestore Database" (left sidebar)
   - Click "Create database"
   - Choose location (us-central1 is recommended)
   - Choose security rules:
     - **Development mode**: Anyone can read/write (for testing)
     - **Production mode**: Secure by default (recommended for production)
   - Click "Create"

2. **Start in Production Mode** (Recommended)
   - Set up proper security rules
   - See "Security Rules" section below

---

## Step 5: Set Up Firestore Collections

1. **Create Collections**
   - Click "Start collection" button
   - Create these collections:

   **Collection 1: products**
   - Collection ID: `products`
   - Add first document (optional): Can skip or add later

   **Collection 2: imports**
   - Collection ID: `imports`
   - Add first document (optional): Can skip or add later

   **Collection 3: users**
   - Collection ID: `users`
   - Add first document (optional): Can skip or add later

---

## Step 6: Set Up Security Rules

1. **Go to Firestore Rules**
   - In Firestore Database, click "Rules" tab

2. **Replace with these rules**

   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {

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

       // Default: deny all
       match /{document=**} {
         allow read, write: if false;
       }
     }
   }
   ```

3. **Publish Rules**
   - Click "Publish" button
   - Confirm changes

---

## Step 7: Configure Google OAuth

1. **Get Google OAuth Credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create new project or select existing
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - Choose "Web application"
   - Add authorized JavaScript origins:
     ```
     http://localhost:3000
     https://yourdomain.com
     https://your-firebase-hosting-domain.firebaseapp.com
     ```
   - Add authorized redirect URIs:
     ```
     http://localhost:3000
     https://yourdomain.com
     https://your-firebase-hosting-domain.firebaseapp.com
     ```
   - Click "Create"
   - Copy Client ID

2. **Add to .env**
   ```
   VITE_GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
   ```

---

## Step 8: Test Authentication

1. **Start your app**

   ```bash
   npm run dev
   ```

2. **Test Registration**
   - Go to http://localhost:3000/register
   - Create account with valid email and password
   - Should see success message

3. **Test Login**
   - Go to http://localhost:3000/login
   - Log in with created account
   - Should see success and redirect to home

4. **Test Google Login**
   - Should see Google button
   - Click and follow OAuth flow
   - Should create account and auto-login

---

## Step 9: Add Sample Data (Optional)

1. **Add Sample Products**
   - Go to Firestore Console
   - Click "products" collection
   - Click "Add document"
   - Auto-generate ID
   - Add fields:
     ```
     name: string → "Premium Electronics"
     image: string → "https://via.placeholder.com/400x300"
     price: number → 299.99
     originCountry: string → "Japan"
     rating: number → 4.5
     availableQuantity: number → 50
     description: string → "High-quality device"
     exporterId: string → "test-user-id"
     createdAt: timestamp → current
     updatedAt: timestamp → current
     ```

---

## Step 10: Deploy to Firebase Hosting (Optional)

1. **Install Firebase CLI**

   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**

   ```bash
   firebase login
   ```

3. **Initialize Firebase Hosting**

   ```bash
   firebase init hosting
   ```

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

## Troubleshooting

### Issue: "Permission denied" on Firestore operations

**Solutions:**

- Check security rules are correctly set
- Verify user is authenticated
- Check `exporterId` or `userId` fields match current user
- Use Firebase Console to test rules

### Issue: Google OAuth not working

**Solutions:**

- Verify Google Client ID in .env
- Add your domain to Google Cloud authorized origins
- Check Firebase Authentication has Google enabled
- Clear browser cookies and try again

### Issue: Cannot create database

**Solutions:**

- Ensure billing is enabled on Firebase project
- Check project location isn't full
- Try different location

### Issue: Collections not appearing

**Solutions:**

- Refresh page
- Check Firestore is in selected location
- Ensure you're in correct Firebase project
- Try creating document manually first

---

## Environment Variables Checklist

Before running the app, ensure `.env` has:

- [ ] `VITE_FIREBASE_API_KEY`
- [ ] `VITE_FIREBASE_AUTH_DOMAIN`
- [ ] `VITE_FIREBASE_PROJECT_ID`
- [ ] `VITE_FIREBASE_STORAGE_BUCKET`
- [ ] `VITE_FIREBASE_MESSAGING_SENDER_ID`
- [ ] `VITE_FIREBASE_APP_ID`
- [ ] `VITE_GOOGLE_CLIENT_ID`

---

## Security Best Practices

1. ✅ Never commit `.env` file to GitHub
2. ✅ Keep API keys secret in production
3. ✅ Use security rules for data protection
4. ✅ Enable authentication for all operations
5. ✅ Set up billing alerts
6. ✅ Regular backups (Firebase does auto)
7. ✅ Monitor Firestore usage in console

---

## Useful Firebase Console Features

- **Activity Log** - See all operations
- **Metrics** - Monitor usage and performance
- **Backups** - Automatic daily backups
- **Extensions** - Add pre-built extensions
- **Emulator** - Local testing environment

---

## Next Steps

1. ✅ Create Firebase project
2. ✅ Set up authentication
3. ✅ Create Firestore database
4. ✅ Set security rules
5. ✅ Configure Google OAuth
6. ✅ Test locally
7. ✅ Deploy to production
8. ✅ Monitor and maintain

---

## References

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firebase Console](https://console.firebase.google.com)

---

**Last Updated:** January 2025
