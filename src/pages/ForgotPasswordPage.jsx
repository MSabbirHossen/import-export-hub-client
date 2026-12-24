import { useState } from "react";
import { Link, useLocation } from "react-router";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import { useAuth } from "../context/AuthContext";
import { authErrorMessage } from "../utils/authErrors";

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await resetPassword(email.trim());
      setSentTo(email.trim());
    } catch (failure) {
      setError(authErrorMessage(failure));
    } finally {
      setBusy(false);
    }
  };

  const back = <Link to="/login" className="link">Back to sign in</Link>;

  if (sentTo) {
    return (
      <AuthLayout title="Check your email" footer={back}>
        <title>Check your email | ImportHub</title>
        <p role="status">
          If <strong className="break-all">{sentTo}</strong> has an account, a link to set a new
          password is on its way. It can take a few minutes, and may land in spam.
        </p>
        <button type="button" className="btn btn-quiet mt-6" onClick={() => setSentTo("")}>
          Use a different email
        </button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      intro="We'll email you a link to set a new one."
      footer={back}
    >
      <title>Reset your password | ImportHub</title>
      <form className="grid gap-5" onSubmit={submit}>
        <Field label="Email" error={error}>
          {(props) => (
            <input
              {...props}
              type="email"
              className="input"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          )}
        </Field>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Sending…" : "Send reset link"}
        </button>
      </form>
    </AuthLayout>
  );
}
