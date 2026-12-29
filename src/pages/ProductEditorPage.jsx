import { useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ErrorNote, Spinner } from "../components/Feedback";
import ProductForm from "../components/ProductForm";
import { useAuth } from "../context/AuthContext";
import { useFetch } from "../hooks/useFetch";
import { productAPI } from "../utils/api";
import { showSuccess } from "../utils/helpers";

export function AddProductPage() {
  const navigate = useNavigate();

  const add = async (values) => {
    await productAPI.create(values);
    showSuccess("Product listed");
    navigate("/my-exports");
  };

  return (
    <main className="wrap page">
      <title>List a product | ImportHub</title>
      <h1 className="title mb-8">List a product</h1>
      <ProductForm submitLabel="List product" onSubmit={add} />
    </main>
  );
}

export function EditProductPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const load = useCallback(() => productAPI.get(id), [id]);
  const { data: product, loading, error, reload } = useFetch(load);

  if (loading) return <Spinner />;

  const save = async (changes) => {
    if (Object.keys(changes).length > 0) {
      await productAPI.update(id, changes);
      showSuccess("Changes saved");
    }
    navigate("/my-exports");
  };

  return (
    <main className="wrap page">
      <title>Edit product | ImportHub</title>
      <Link to="/my-exports" className="link">My exports</Link>
      <h1 className="title mt-4 mb-8">Edit product</h1>
      {error ? (
        <ErrorNote error={error} onRetry={reload} />
      ) : product.exporterId !== user.uid ? (
        <ErrorNote error={{ message: "You can only edit products you listed." }} />
      ) : (
        <ProductForm product={product} submitLabel="Save changes" onSubmit={save} />
      )}
    </main>
  );
}
