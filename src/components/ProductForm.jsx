import { useState } from "react";
import { productAPI } from "../utils/api";
import { useFetch } from "../hooks/useFetch";
import Field from "./Field";
import ProductImage from "./ProductImage";

const CURRENCIES = [
  "USD", "EUR", "GBP", "BDT", "INR", "CNY", "JPY", "KRW", "SGD", "AED", "SAR",
  "CAD", "AUD", "BRL", "MXN",
];
const UNITS = ["unit", "kg", "tonne", "litre", "metre", "box", "carton", "pallet"];
const EMPTY = {
  name: "",
  image: "",
  price: "",
  currency: "USD",
  availableQuantity: "",
  unit: "unit",
  category: "",
  originCountry: "",
  description: "",
};

const withCurrent = (options, current) =>
  !current || options.includes(current) ? options : [current, ...options];

const check = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter a name of at least 2 characters";
  if (!/^https?:\/\/\S+\.\S+/.test(values.image.trim())) {
    errors.image = "Paste a link that starts with https://";
  }
  if (values.price === "" || !(Number(values.price) >= 0)) {
    errors.price = "Enter a price of 0 or more";
  }
  if (!/^\d+$/.test(String(values.availableQuantity).trim())) {
    errors.availableQuantity = "Enter a whole number, 0 or more";
  }
  if (!values.category.trim()) errors.category = "Enter a category";
  if (!values.originCountry.trim()) errors.originCountry = "Enter the country it ships from";
  return errors;
};

const parse = (values) => ({
  ...Object.fromEntries(Object.entries(values).map(([k, v]) => [k, String(v).trim()])),
  price: Number(values.price),
  availableQuantity: Number(values.availableQuantity),
});

export default function ProductForm({ product, submitLabel, onSubmit }) {
  const [initial] = useState(() =>
    product
      ? Object.fromEntries(Object.keys(EMPTY).map((key) => [key, product[key] ?? EMPTY[key]]))
      : EMPTY,
  );
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");
  const [saving, setSaving] = useState(false);
  const { data: known } = useFetch(productAPI.filters);

  const bind = (name) => ({
    name,
    className: "input",
    value: values[name],
    onChange: (event) => {
      setValues((previous) => ({ ...previous, [name]: event.target.value }));
      setErrors((previous) => ({ ...previous, [name]: undefined }));
    },
  });

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = check(values);
    setErrors(found);
    setFailure("");
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    // Send only what changed. Untouched stock must not overwrite sales made
    // while this form was open.
    const next = parse(values);
    const before = product ? parse(initial) : {};
    const changes = Object.fromEntries(
      Object.entries(next).filter(([key, value]) => value !== before[key]),
    );

    setSaving(true);
    try {
      await onSubmit(changes);
    } catch (error) {
      setFailure(error.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 items-start lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Product name" error={errors.name} className="sm:col-span-2">
          {(props) => <input {...props} {...bind("name")} maxLength={100} />}
        </Field>
        <Field
          label="Photo link"
          hint="A direct link to an image that is already online"
          error={errors.image}
          className="sm:col-span-2"
        >
          {(props) => <input {...props} {...bind("image")} type="url" inputMode="url" />}
        </Field>
        <Field label="Price per unit" error={errors.price}>
          {(props) => (
            <input {...props} {...bind("price")} type="number" min="0" step="0.01" inputMode="decimal" />
          )}
        </Field>
        <Field label="Currency">
          {(props) => (
            <select {...props} {...bind("currency")}>
              {withCurrent(CURRENCIES, initial.currency).map((code) => (
                <option key={code}>{code}</option>
              ))}
            </select>
          )}
        </Field>
        <Field
          label="In stock"
          hint={product && "Goes down by itself when someone imports"}
          error={errors.availableQuantity}
        >
          {(props) => <input {...props} {...bind("availableQuantity")} inputMode="numeric" />}
        </Field>
        <Field label="Sold by the">
          {(props) => (
            <select {...props} {...bind("unit")}>
              {withCurrent(UNITS, initial.unit).map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Category" error={errors.category}>
          {(props) => (
            <input {...props} {...bind("category")} list="known-categories" maxLength={50} />
          )}
        </Field>
        <Field label="Ships from" error={errors.originCountry}>
          {(props) => (
            <input
              {...props}
              {...bind("originCountry")}
              list="known-countries"
              autoComplete="country-name"
              maxLength={100}
            />
          )}
        </Field>
        <Field label="Description" optional className="sm:col-span-2">
          {(props) => <textarea {...props} {...bind("description")} rows={5} maxLength={1000} />}
        </Field>
        <datalist id="known-categories">
          {known?.categories.map(({ value }) => <option key={value} value={value} />)}
        </datalist>
        <datalist id="known-countries">
          {known?.countries.map(({ value }) => <option key={value} value={value} />)}
        </datalist>

        <div className="sm:col-span-2">
          {failure && (
            <p role="alert" className="mb-4 text-danger">
              {failure}
            </p>
          )}
          <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={saving}>
            {saving ? "Saving…" : submitLabel}
          </button>
        </div>
      </div>

      <aside className={`order-first lg:order-none ${values.image ? "" : "max-lg:hidden"}`}>
        <p className="mb-1.5 font-semibold">Photo preview</p>
        <ProductImage
          product={{ ...values, name: values.name || "Your product" }}
          width={640}
          className="aspect-[4/3] w-full max-w-48 lg:max-w-none"
        />
      </aside>
    </form>
  );
}
