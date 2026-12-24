const MESSAGES = {
  "auth/invalid-credential": "That email and password don't match an account.",
  "auth/wrong-password": "That email and password don't match an account.",
  "auth/user-not-found": "That email and password don't match an account.",
  "auth/user-disabled": "This account has been turned off.",
  "auth/email-already-in-use": "This email already has an account. Sign in instead.",
  "auth/invalid-email": "That email address isn't valid.",
  "auth/weak-password": "Choose a longer password.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed":
    "Can't reach the server. Check your connection and try again.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups and try again.",
  "auth/unauthorized-domain": "Google sign-in isn't set up for this web address yet.",
};

const CLOSED_BY_USER = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];

// null means the person closed the window themselves, so there is nothing to say.
export const authErrorMessage = (error) => {
  if (CLOSED_BY_USER.includes(error?.code)) return null;
  if (error?.code?.startsWith("auth/")) {
    return MESSAGES[error.code] || "Sign-in didn't work. Try again.";
  }
  return error?.message || "Something went wrong. Try again.";
};
