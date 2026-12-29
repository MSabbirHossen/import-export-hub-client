import { useState } from "react";
import { Link, useLocation } from "react-router";
import AuthLayout from "../components/AuthLayout";
import { Spinner } from "../components/Feedback";
import Field from "../components/Field";
import GoogleButton from "../components/GoogleButton";
import RolePicker from "../components/RolePicker";
import { useAuth } from "../context/AuthContext";
import { authErrorMessage } from "../utils/authErrors";
import { MIN_PASSWORD, isEmail, passwordProblem } from "../utils/helpers";
import { SignedInRedirect } from "./LoginPage";

export default function RegisterPage() {
  const { user, loading, register, loginWithGoogle } = useAuth();
  const location = useLocation();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [role, setRole] = useState("importer");
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <Spinner />;
  if (user) return <SignedInRedirect user={user} from={location.state?.from} />;

  const bind = (name) => ({
    name,
    className: "input",
    value: values[name],
    onChange: (event) => {
      setValues((v) => ({ ...v, [name]: event.target.value }));
      setErrors((e) => ({ ...e, [name]: undefined }));
    },
  });

  const attempt = async (action) => {
    setBusy(true);
    setFailure("");
    try {
      await action();
    } catch (error) {
      setFailure(authErrorMessage(error) || "");
      setBusy(false);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = {};
    if (values.name.trim().length < 2) found.name = "Enter your name or business name";
    if (!isEmail(values.email.trim())) found.email = "Enter an email like name@example.com";
    const problem = passwordProblem(values.password);
    if (problem) found.password = problem;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.elements[first].focus();
      return;
    }
    attempt(() =>
      register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        role,
      }),
    );
  };

  return (
    <AuthLayout
      title="Create an account"
      footer={
        <>
          Already have one?{" "}
          <Link to="/login" state={location.state} className="link">Sign in</Link>
        </>
      }
    >
      <title>Create an account | ImportHub</title>
      <form className="grid gap-5" onSubmit={submit} noValidate>
        <RolePicker value={role} onChange={setRole} />
        <Field label="Name" hint="Your own or your business" error={errors.name}>
          {(props) => <input {...props} {...bind("name")} autoComplete="name" maxLength={100} />}
        </Field>
        <Field label="Email" error={errors.email}>
          {(props) => <input {...props} {...bind("email")} type="email" autoComplete="email" />}
        </Field>
        <Field
          label="Password"
          hint={`At least ${MIN_PASSWORD} characters, with upper and lower case`}
          error={errors.password}
        >
          {(props) => (
            <input {...props} {...bind("password")} type="password" autoComplete="new-password" />
          )}
        </Field>
        {failure && <p role="alert" className="text-danger">{failure}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>
      <GoogleButton disabled={busy} onClick={() => attempt(loginWithGoogle)} />
    </AuthLayout>
  );
}
