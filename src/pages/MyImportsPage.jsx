import { useCallback, useState } from "react";
import { Link } from "react-router";
import ConfirmButton from "../components/ConfirmButton";
import { EmptyState, ErrorNote, RowsSkeleton } from "../components/Feedback";
import Pagination from "../components/Pagination";
import ProductImage from "../components/ProductImage";
import QuantityInput, { parseQuantity } from "../components/QuantityInput";
import StatusTrack from "../components/StatusTrack";
import { useFetch } from "../hooks/useFetch";
import { usePageParam } from "../hooks/usePageParam";
import { importAPI } from "../utils/api";
import {
  downloadBlob,
  formatDate,
  formatMoney,
  formatQuantity,
  showError,
  showSuccess,
} from "../utils/helpers";

function QuantityEditor({ item, onSaved }) {
  const [value, setValue] = useState(String(item.quantity));
  const [saving, setSaving] = useState(false);
  const amount = parseQuantity(value);
  const max = item.quantity + (item.product?.availableQuantity ?? 0);

  const save = async (event) => {
    event.preventDefault();
    if (!(amount >= 1) || amount > max) {
      showError(`Enter a number from 1 to ${max}`);
      return;
    }
    setSaving(true);
    try {
      await importAPI.setQuantity(item._id, amount);
      showSuccess("Quantity updated");
    } catch (failure) {
      showError(failure.message);
    } finally {
      setSaving(false);
      onSaved();
    }
  };

  return (
    <form onSubmit={save} className="flex flex-wrap gap-3">
      <QuantityInput
        aria-label={`Quantity of ${item.productName}`}
        value={value}
        max={max}
        onChange={setValue}
      />
      {value !== String(item.quantity) && (
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving…" : "Save"}
        </button>
      )}
    </form>
  );
}

function ImportRow({ item, onChange }) {
  const act = (action, message) => async () => {
    try {
      await action();
      showSuccess(message);
    } catch (failure) {
      showError(failure.message);
    }
    onChange();
  };
  const remove = () => importAPI.remove(item._id);

  return (
    <li className="grid gap-x-8 gap-y-5 border-b border-line py-6 md:grid-cols-[2fr_1.2fr_auto] md:items-start">
      <div className="grid grid-cols-[5rem_1fr] gap-4 sm:grid-cols-[7rem_1fr]">
        <ProductImage product={item.product} width={280} alt="" className="aspect-[4/3] w-full" />
        <div className="min-w-0">
          {item.product ? (
            <Link
              to={`/product/${item.product._id}`}
              className="font-semibold underline-offset-4 hover:underline"
            >
              {item.productName}
            </Link>
          ) : (
            <p className="font-semibold">{item.productName}</p>
          )}
          <p className="mt-1">
            {formatQuantity(item.quantity, item.unit)} at{" "}
            {formatMoney(item.productPrice, item.currency)},{" "}
            <strong>{formatMoney(item.totalPrice, item.currency)}</strong> in total
          </p>
          <p className="mt-1 text-sm text-muted">Requested {formatDate(item.createdAt)}</p>
        </div>
      </div>

      <StatusTrack status={item.status} />

      <div className="flex flex-wrap gap-3 md:max-w-64 md:justify-end">
        {item.status === "pending" && (
          <>
            <QuantityEditor item={item} onSaved={onChange} />
            <ConfirmButton
              title="Cancel this import?"
              description={`${item.productName} goes back into the exporter's stock.`}
              confirmLabel="Cancel import"
              onConfirm={act(remove, "Import cancelled")}
            >
              Cancel import
            </ConfirmButton>
          </>
        )}
        {item.status === "shipped" && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={act(() => importAPI.setStatus(item._id, "delivered"), "Marked as received")}
          >
            Mark as received
          </button>
        )}
        {item.status === "cancelled" && (
          <button
            type="button"
            className="btn btn-quiet"
            onClick={act(remove, "Removed from your list")}
          >
            Remove from list
          </button>
        )}
      </div>
    </li>
  );
}

export default function MyImportsPage() {
  const [page, setPage] = usePageParam();
  const [downloading, setDownloading] = useState(false);
  const load = useCallback(() => importAPI.mine({ page, limit: 10 }), [page]);
  const { data: imports, pagination, loading, error, reload } = useFetch(load);

  const download = async () => {
    setDownloading(true);
    try {
      downloadBlob(await importAPI.mineCsv(), "my-imports.csv");
    } catch {
      showError("The download didn't work. Try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="wrap page">
      <title>My imports | ImportHub</title>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="title">My imports</h1>
        {imports?.length > 0 && (
          <button type="button" className="btn btn-quiet" onClick={download} disabled={downloading}>
            Download CSV
          </button>
        )}
      </div>

      <div className="mt-8">
        {error && <ErrorNote error={error} onRetry={reload} />}
        {loading && !imports && <RowsSkeleton />}
        {imports?.length === 0 && (
          <EmptyState
            title={page > 1 ? "Nothing on this page" : "You haven't imported anything yet"}
            action={<Link to="/products" className="btn btn-primary">See products</Link>}
          >
            Request a quantity on any product page and follow it here until it arrives.
          </EmptyState>
        )}
        {imports?.length > 0 && (
          <ul className="border-t border-line">
            {imports.map((item) => (
              // A saved quantity changes the key, which resets the editor to it.
              <ImportRow key={`${item._id}:${item.quantity}`} item={item} onChange={reload} />
            ))}
          </ul>
        )}
        <Pagination pagination={pagination} onChange={setPage} />
      </div>
    </main>
  );
}
