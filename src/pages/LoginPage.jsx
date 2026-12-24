import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import AuthLayout from "../components/AuthLayout";
import { Spinner } from "../components/Feedback";
import Field from "../components/Field";
import GoogleButton from "../components/GoogleButton";
import { useAuth } from "../context/AuthContext";
import { authErrorMessage } from "../utils/authErrors";

// Where to go once signed in. First-time accounts choose their role first.
export function SignedInRedirect({ user, from }) {
  if (user.hasProfile === false) {
    return <Navigate to="/my-profile" replace state={{ from }} />;
  }
  return (
    <Navigate to={from ? `${from.pathname}${from.search || ""}` : "/products"} replace />
  );
}

export default function LoginPage() {
  const { user, loading, login, loginWithGoogle } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <Spinner />;
  if (user) return <SignedInRedirect user={user} from={location.state?.from} />;

  const attempt = async (action) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (failure) {
      setError(authErrorMessage(failure) || "");
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      footer={
        <>
          New here?{" "}
          <Link to="/register" state={location.state} className="link">Create an account</Link>
        </>
      }
    >
      <title>Sign in | ImportHub</title>
      <form
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          attempt(() => login(email.trim(), password));
        }}
      >
        <Field label="Email">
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
        <Field label="Password">
          {(props) => (
            <input
              {...props}
              type="password"
              className="input"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          )}
        </Field>
        <Link to="/forgot-password" state={{ email }} className="link justify-self-start">
          Forgot your password?
        </Link>
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <GoogleButton disabled={busy} onClick={() => attempt(loginWithGoogle)} />
    </AuthLayout>
  );
}
