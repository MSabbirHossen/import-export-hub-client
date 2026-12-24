import { useState } from "react";
import { Link } from "react-router";
import ConfirmButton from "../components/ConfirmButton";
import { EmptyState, ErrorNote, RowsSkeleton } from "../components/Feedback";
import ProductImage from "../components/ProductImage";
import { useFetch } from "../hooks/useFetch";
import { productAPI } from "../utils/api";
import {
  downloadBlob,
  formatMoney,
  formatQuantity,
  showError,
  showSuccess,
  tidyCase,
} from "../utils/helpers";

export default function MyExportsPage() {
  const { data: products, loading, error, reload, setData } = useFetch(productAPI.mine);
  const [downloading, setDownloading] = useState(false);

  const download = async () => {
    setDownloading(true);
    try {
      downloadBlob(await productAPI.mineCsv(), "my-exports.csv");
    } catch {
      showError("The download didn't work. Try again.");
    } finally {
      setDownloading(false);
    }
  };

  const remove = async (product) => {
    try {
      await productAPI.remove(product._id);
      setData((list) => list.filter(({ _id }) => _id !== product._id));
      showSuccess("Product deleted");
    } catch (failure) {
      showError(failure.message);
    }
  };

  return (
    <main className="wrap page">
      <title>My exports | ImportHub</title>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="title">My exports</h1>
        <div className="flex flex-wrap gap-3">
          {products?.length > 0 && (
            <button type="button" className="btn btn-quiet" onClick={download} disabled={downloading}>
              Download CSV
            </button>
          )}
          <Link to="/add-export" className="btn btn-primary">List a product</Link>
        </div>
      </div>

      <div className="mt-8">
        {error && <ErrorNote error={error} onRetry={reload} />}
        {loading && !products && <RowsSkeleton />}
        {products?.length === 0 && (
          <EmptyState title="You haven't listed anything yet">
            List a product with a price and stock count, and importers can request it.
          </EmptyState>
        )}
        {products?.length > 0 && (
          <ul className="border-t border-line">
            {products.map((product) => (
              <li
                key={product._id}
                className="grid grid-cols-[5rem_1fr] items-center gap-x-4 gap-y-3 border-b border-line py-4 md:grid-cols-[6rem_2fr_1fr_1fr_auto] md:gap-x-6"
              >
                <ProductImage product={product} width={200} alt="" className="aspect-[4/3] w-full" />
                <div className="min-w-0">
                  <Link
                    to={`/product/${product._id}`}
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-muted">{tidyCase(product.category)}</p>
                </div>
                <p className="max-md:col-start-1 max-md:text-sm font-semibold">
                  {formatMoney(product.price, product.currency)}
                </p>
                <p
                  className={`max-md:text-right ${product.availableQuantity === 0 ? "font-semibold text-danger" : ""}`}
                >
                  {product.availableQuantity === 0
                    ? "Sold out"
                    : `${formatQuantity(product.availableQuantity, product.unit)} in stock`}
                </p>
                <div className="flex gap-3 max-md:col-span-2">
                  <Link
                    to={`/my-exports/${product._id}/edit`}
                    className="btn btn-quiet max-md:flex-1"
                    aria-label={`Edit ${product.name}`}
                  >
                    Edit
                  </Link>
                  <ConfirmButton
                    className="btn btn-danger max-md:flex-1"
                    aria-label={`Delete ${product.name}`}
                    title={`Delete ${product.name}?`}
                    description="It disappears from the marketplace. This can't be undone."
                    confirmLabel="Delete product"
                    onConfirm={() => remove(product)}
                  >
                    Delete
                  </ConfirmButton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
