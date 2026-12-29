import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authErrorMessage } from "../utils/authErrors";
import { showError, showSuccess } from "../utils/helpers";

export default function VerifyBanner() {
  const { user, resendVerification, checkVerified } = useAuth();
  const [busy, setBusy] = useState(false);

  if (!user || user.emailVerified) return null;

  const run = (action) => async () => {
    setBusy(true);
    try {
      await action();
    } catch (error) {
      showError(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const resend = run(async () => {
    await resendVerification();
    showSuccess("Verification email sent");
  });
  const check = run(async () => {
    const updated = await checkVerified();
    if (updated?.emailVerified) showSuccess("Email verified");
    else showError("Not verified yet. Open the link in the email first.");
  });

  return (
    <div className="bg-signal text-on-signal">
      <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-1 py-2 text-sm">
        <p>
          Verify <strong className="break-all">{user.email}</strong> with the link we emailed you.
        </p>
        <button type="button" className="min-h-9 font-bold underline" disabled={busy} onClick={check}>
          I&apos;ve done it
        </button>
        <button type="button" className="min-h-9 font-bold underline" disabled={busy} onClick={resend}>
          Send it again
        </button>
      </div>
    </div>
  );
}
