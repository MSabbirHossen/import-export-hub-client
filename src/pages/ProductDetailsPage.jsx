import { useCallback, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { ErrorNote, Spinner } from "../components/Feedback";
import Field from "../components/Field";
import ProductImage from "../components/ProductImage";
import QuantityInput, { parseQuantity } from "../components/QuantityInput";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { importAPI, productAPI } from "../utils/api";
import {
  formatDate,
  formatMoney,
  formatQuantity,
  showSuccess,
  tidyCase,
} from "../utils/helpers";
import { isImporter } from "../utils/roles";

function ImportForm({ product, onStockChange }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState("1");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const stock = product.availableQuantity;
  const amount = parseQuantity(quantity);

  if (loading) return <div className="skeleton h-32" />;
  if (user?.uid === product.exporterId) {
    return (
      <>
        <p>This is your listing.</p>
        <Link to={`/my-exports/${product._id}/edit`} className="btn btn-quiet mt-4">
          Edit product
        </Link>
      </>
    );
  }
  if (stock === 0) return <p className="font-semibold text-danger">Sold out</p>;
  if (!user) {
    return (
      <>
        <p>Sign in to import this product.</p>
        <Link to="/login" state={{ from: location }} className="btn btn-primary mt-4 w-full">
          Sign in to import
        </Link>
      </>
    );
  }
  if (user.role && !isImporter(user)) {
    return (
      <p>
        Your account is for exporting only.{" "}
        <Link to="/my-profile" className="link">Turn on importing</Link> in your profile.
      </p>
    );
  }

  const submit = async (event) => {
    event.preventDefault();
    if (!(amount >= 1)) return setError("Enter a whole number of at least 1");
    if (amount > stock) {
      return setError(`Only ${formatQuantity(stock, product.unit)} in stock`);
    }
    setError("");
    setSaving(true);
    try {
      await importAPI.create(product._id, amount);
      showSuccess("Import requested");
      navigate("/my-imports");
    } catch (failure) {
      setError(failure.message);
      setSaving(false);
      if (failure.status === 409) onStockChange();
    }
    return undefined;
  };

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Quantity" error={error}>
        {(props) => (
          <QuantityInput
            {...props}
            max={stock}
            value={quantity}
            onChange={(value) => {
              setQuantity(value);
              setError("");
            }}
          />
        )}
      </Field>
      <p className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-4">
        Total
        <strong className="text-2xl">
          {formatMoney((amount || 0) * product.price, product.currency)}
        </strong>
      </p>
      <button type="submit" className="btn btn-primary mt-4 w-full" disabled={saving}>
        {saving ? "Requesting…" : "Request import"}
      </button>
      <p className="mt-3 text-sm text-muted">
        You pay nothing here. The exporter will see your name and email so they can arrange
        payment and delivery. You can cancel until they confirm.
      </p>
    </form>
  );
}

export default function ProductDetailsPage() {
  const { id } = useParams();
  const load = useCallback(() => productAPI.get(id), [id]);
  const { data: product, loading, error, reload } = useFetch(load);

  if (error) {
    const missing = error.status === 404 || error.status === 400;
    return (
      <main className="wrap page">
        <title>Product not found | ImportHub</title>
        {missing ? (
          <>
            <h1 className="title">This product isn&apos;t listed any more</h1>
            <Link to="/products" className="btn btn-primary mt-6">See all products</Link>
          </>
        ) : (
          <ErrorNote error={error} onRetry={reload} />
        )}
      </main>
    );
  }
  if (!product && loading) return <Spinner />;

  const specs = Object.entries(product.specifications);
  const facts = [
    ["Ships from", product.originCountry],
    ["Category", tidyCase(product.category)],
    ["Sold by the", product.unit],
    ...(product.exporterName ? [["Exporter", product.exporterName]] : []),
    ["Listed", formatDate(product.createdAt)],
    ...specs.map(([key, value]) => [key, String(value)]),
  ];

  return (
    <main className="wrap page">
      <title>{`${product.name} | ImportHub`}</title>
      <Link to="/products" className="link">All products</Link>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
        <ProductImage
          key={product.image}
          product={product}
          width={1200}
          eager
          className="aspect-[4/3] w-full lg:sticky lg:top-24"
        />
        <div>
          <h1 className="title">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold">
            {formatMoney(product.price, product.currency)}
            <span className="text-base font-normal text-muted"> per {product.unit}</span>
          </p>
          <p className="mt-1 text-muted">
            {formatQuantity(product.availableQuantity, product.unit)} in stock
          </p>

          <div className="panel mt-6 p-5">
            <ImportForm key={product._id} product={product} onStockChange={reload} />
          </div>

          {product.description && (
            <p className="mt-8 max-w-prose whitespace-pre-line">{product.description}</p>
          )}
          <dl className="mt-8 border-t border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-line py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </main>
  );
}
