import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { ErrorNote } from "../components/Feedback";
import Field from "../components/Field";
import RolePicker from "../components/RolePicker";
import { useAuth } from "../context/AuthContext";
import { showSuccess } from "../utils/helpers";

function ProfileForm({ user, saveProfile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isNew = !user.hasProfile;
  const [values, setValues] = useState({
    displayName: user.displayName || "",
    photoURL: user.photoURL || "",
    phone: user.phone || "",
    country: user.address.country,
    city: user.address.city,
    details: user.address.details,
  });
  const [role, setRole] = useState(user.role);
  const [failure, setFailure] = useState("");
  const [saving, setSaving] = useState(false);

  const bind = (name) => ({
    className: "input",
    value: values[name],
    onChange: (event) => setValues((v) => ({ ...v, [name]: event.target.value })),
  });

  const submit = async (event) => {
    event.preventDefault();
    const { country, city, details, ...rest } = values;
    setSaving(true);
    setFailure("");
    try {
      await saveProfile({
        displayName: rest.displayName.trim(),
        photoURL: rest.photoURL.trim(),
        phone: rest.phone.trim(),
        address: { country, city, details },
        role,
      });
      showSuccess("Profile saved");
      const from = location.state?.from;
      if (isNew) navigate(from ? `${from.pathname}${from.search || ""}` : "/products");
    } catch (error) {
      setFailure(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <RolePicker value={role} onChange={setRole} />
      </div>
      <Field label="Name" hint="Shown on your listings and orders" className="sm:col-span-2">
        {(props) => (
          <input {...props} {...bind("displayName")} required minLength={2} maxLength={100} autoComplete="name" />
        )}
      </Field>
      {!isNew && (
        <>
          <Field label="Phone" optional>
            {(props) => <input {...props} {...bind("phone")} type="tel" autoComplete="tel" maxLength={25} />}
          </Field>
          <Field label="Photo link" optional>
            {(props) => <input {...props} {...bind("photoURL")} type="url" inputMode="url" />}
          </Field>
          <Field label="Country" optional>
            {(props) => <input {...props} {...bind("country")} autoComplete="country-name" maxLength={100} />}
          </Field>
          <Field label="City" optional>
            {(props) => <input {...props} {...bind("city")} autoComplete="address-level2" maxLength={100} />}
          </Field>
          <Field label="Address" optional className="sm:col-span-2">
            {(props) => (
              <textarea {...props} {...bind("details")} rows={3} autoComplete="street-address" maxLength={500} />
            )}
          </Field>
        </>
      )}
      <div className="sm:col-span-2">
        {failure && <p role="alert" className="mb-4 text-danger">{failure}</p>}
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={saving}>
          {saving ? "Saving…" : isNew ? "Finish" : "Save changes"}
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const { user, saveProfile, refreshUser } = useAuth();

  return (
    <main className="wrap page">
      <title>Profile | ImportHub</title>
      <div className="flex items-center gap-4">
        {user.photoURL && (
          <img
            src={user.photoURL}
            alt=""
            referrerPolicy="no-referrer"
            className="size-14 rounded-full bg-sunken object-cover"
          />
        )}
        <div className="min-w-0">
          <h1 className="title">{user.hasProfile === false ? "Finish your account" : "Profile"}</h1>
          <p className="mt-1 break-all text-muted">{user.email}</p>
        </div>
      </div>
      {user.profileError ? (
        <div className="mt-8">
          <ErrorNote error={{ message: "Your account details didn't load." }} onRetry={refreshUser} />
        </div>
      ) : (
        <ProfileForm user={user} saveProfile={saveProfile} />
      )}
    </main>
  );
}
