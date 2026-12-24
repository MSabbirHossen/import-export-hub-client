import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../config/firebase";
import { userAPI } from "../utils/api";

const AuthContext = createContext(null);

const fromFirebase = (account) => ({
  uid: account.uid,
  email: account.email,
  emailVerified: account.emailVerified,
  displayName: account.displayName || account.email,
  photoURL: account.photoURL,
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // While an account is being created the profile does not exist yet, so the
  // listener below must leave loading it to register().
  const creating = useRef(false);

  const refreshUser = useCallback(async () => {
    const account = auth.currentUser;
    if (!account) {
      setUser(null);
      return null;
    }
    let next;
    try {
      const { data } = await userAPI.profile();
      next = { ...data, emailVerified: account.emailVerified };
    } catch {
      // Signed in, but the role is unknown. The UI offers a retry instead of
      // quietly treating the person as an importer.
      next = { ...fromFirebase(account), role: null, profileError: true };
    }
    // They may have signed out or switched account while this was loading.
    if (auth.currentUser?.uid !== account.uid) return null;
    setUser(next);
    return next;
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(auth, async () => {
        if (creating.current) return;
        await refreshUser();
        setLoading(false);
      }),
    [refreshUser],
  );

  const register = useCallback(
    async ({ email, password, name, role }) => {
      creating.current = true;
      try {
        const { user: account } = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        await updateProfile(account, { displayName: name });
        // Best effort: the banner lets them ask for the email again.
        sendEmailVerification(account).catch(() => {});
        await userAPI.save({ displayName: name, role });
      } finally {
        creating.current = false;
        await refreshUser();
        setLoading(false);
      }
    },
    [refreshUser],
  );

  const login = useCallback(
    async (email, password) => {
      await signInWithEmailAndPassword(auth, email, password);
      return refreshUser();
    },
    [refreshUser],
  );

  // Returns the user; hasProfile is false the first time someone signs in.
  const loginWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
    return refreshUser();
  }, [refreshUser]);

  const saveProfile = useCallback(
    async (changes) => {
      await userAPI.save(changes);
      return refreshUser();
    },
    [refreshUser],
  );

  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
  }, []);

  const resetPassword = useCallback(async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      // Do not reveal which emails have accounts.
      if (error.code !== "auth/user-not-found") throw error;
    }
  }, []);

  const resendVerification = useCallback(
    () => sendEmailVerification(auth.currentUser),
    [],
  );

  // After the link is clicked in another tab, pick up the new status.
  const checkVerified = useCallback(async () => {
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    return refreshUser();
  }, [refreshUser]);

  const value = useMemo(
    () => ({
      user,
      loading,
      register,
      login,
      loginWithGoogle,
      saveProfile,
      logout,
      resetPassword,
      resendVerification,
      checkVerified,
      refreshUser,
    }),
    [
      user,
      loading,
      register,
      login,
      loginWithGoogle,
      saveProfile,
      logout,
      resetPassword,
      resendVerification,
      checkVerified,
      refreshUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
