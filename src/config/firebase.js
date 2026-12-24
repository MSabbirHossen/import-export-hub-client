import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
});

export const auth = getAuth(app);

const emulator = import.meta.env.VITE_FIREBASE_AUTH_EMULATOR;
if (import.meta.env.DEV && emulator) {
  connectAuthEmulator(auth, emulator, { disableWarnings: true });
}
