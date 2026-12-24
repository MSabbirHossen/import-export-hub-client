import { useCallback, useState } from "react";
import { useSearchParams } from "react-router";
import ConfirmButton from "../components/ConfirmButton";
import { EmptyState, ErrorNote, RowsSkeleton } from "../components/Feedback";
import Pagination from "../components/Pagination";
import StatusTrack from "../components/StatusTrack";
import { useFetch } from "../hooks/useFetch";
import { usePageParam } from "../hooks/usePageParam";
import { importAPI } from "../utils/api";
import { formatDate, formatMoney, formatQuantity, showError, showSuccess } from "../utils/helpers";

const TABS = [
  ["", "All"],
  ["pending", "To confirm"],
  ["confirmed", "To ship"],
  ["shipped", "On the way"],
  ["delivered", "Delivered"],
  ["cancelled", "Cancelled"],
];

const NEXT = {
  pending: ["confirmed", "Confirm order", "Order confirmed"],
  confirmed: ["shipped", "Mark as shipped", "Marked as shipped"],
  shipped: ["delivered", "Mark as delivered", "Marked as delivered"],
};

function OrderRow({ order, onChange }) {
  const [saving, setSaving] = useState(false);
  const next = NEXT[order.status];

  const move = async (status, message) => {
    setSaving(true);
    try {
      await importAPI.setStatus(order._id, status);
      showSuccess(message);
    } catch (failure) {
      showError(failure.message);
    } finally {
      setSaving(false);
      onChange();
    }
  };

  return (
    <li className="grid gap-x-8 gap-y-4 border-b border-line py-6 md:grid-cols-[1.6fr_1.2fr_auto] md:items-start">
      <div className="min-w-0">
        <h2 className="text-base font-semibold" style={{ fontStretch: "100%" }}>
          {formatQuantity(order.quantity, order.unit)} × {order.productName}
        </h2>
        <p className="mt-1">
          <strong>{formatMoney(order.totalPrice, order.currency)}</strong>
        </p>
        <p className="mt-1 break-words text-muted">
          {order.importerName && `${order.importerName}, `}
          <a className="link" href={`mailto:${order.importerEmail}`}>{order.importerEmail}</a>
        </p>
        <p className="mt-1 text-sm text-muted">Requested {formatDate(order.createdAt)}</p>
      </div>

      <StatusTrack status={order.status} />

      <div className="flex flex-wrap gap-3 md:max-w-56 md:justify-end">
        {next && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={saving}
            onClick={() => move(next[0], next[2])}
          >
            {next[1]}
          </button>
        )}
        {["pending", "confirmed"].includes(order.status) && (
          <ConfirmButton
            disabled={saving}
            title="Cancel this order?"
            description="The importer is told, and the quantity goes back into your stock."
            confirmLabel="Cancel order"
            onConfirm={() => move("cancelled", "Order cancelled")}
          >
            Cancel order
          </ConfirmButton>
        )}
      </div>
    </li>
  );
}

export default function OrdersPage() {
  const [params, setParams] = useSearchParams();
  const [page, setPage] = usePageParam();
  const status = params.get("status") || "";
  const load = useCallback(
    () => importAPI.received({ page, limit: 10, ...(status && { status }) }),
    [page, status],
  );
  const { data: orders, pagination, loading, error, reload } = useFetch(load);

  return (
    <main className="wrap page">
      <title>Orders | ImportHub</title>
      <h1 className="title">Orders</h1>

      <div
        role="group"
        aria-label="Filter orders"
        className="mt-6 flex gap-5 overflow-x-auto border-b border-line"
      >
        {TABS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            className={`min-h-11 shrink-0 border-b-3 font-semibold ${
              status === value ? "border-brand" : "border-transparent text-muted hover:text-ink"
            }`}
            onClick={() => setParams(value ? { status: value } : {})}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={loading && orders ? "opacity-60" : ""} aria-busy={loading}>
        {error && <div className="mt-8"><ErrorNote error={error} onRetry={reload} /></div>}
        {loading && !orders && <div className="mt-6"><RowsSkeleton /></div>}
        {orders?.length === 0 && (
          <div className="mt-8">
            <EmptyState title={status ? "No orders here right now" : "No orders yet"}>
              When someone requests one of your products, you confirm and ship it from this page.
            </EmptyState>
          </div>
        )}
        {orders?.length > 0 && (
          <ul>
            {orders.map((order) => <OrderRow key={order._id} order={order} onChange={reload} />)}
          </ul>
        )}
      </div>
      <Pagination pagination={pagination} onChange={setPage} />
    </main>
  );
}
