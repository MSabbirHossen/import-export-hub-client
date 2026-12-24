import { useCallback } from "react";
import { Link } from "react-router";
import { LuX } from "react-icons/lu";
import { EmptyState, ErrorNote, RowsSkeleton } from "../components/Feedback";
import Pagination from "../components/Pagination";
import { useFetch } from "../hooks/useFetch";
import { usePageParam } from "../hooks/usePageParam";
import { notificationAPI } from "../utils/api";
import { formatDate, showError } from "../utils/helpers";

const announce = () => window.dispatchEvent(new Event("notifications-changed"));

// Only paths inside this site are followed.
const safePath = (path) => (/^\/(?![/\\])/.test(path || "") ? path : "/notifications");

export default function NotificationsPage() {
  const [page, setPage] = usePageParam();
  const load = useCallback(() => notificationAPI.list({ page, limit: 20 }), [page]);
  const { data: items, pagination, loading, error, reload, setData } = useFetch(load);
  const hasUnread = items?.some((item) => !item.isRead);

  const run = async (action, update) => {
    try {
      await action();
      if (update) setData(update);
      announce();
    } catch (failure) {
      showError(failure.message);
    }
  };

  const readAll = () =>
    run(notificationAPI.markAllRead, (list) => list.map((n) => ({ ...n, isRead: true })));
  const read = (item) => !item.isRead && run(() => notificationAPI.markRead(item._id));
  const remove = (item) =>
    run(
      () => notificationAPI.remove(item._id),
      (list) => list.filter(({ _id }) => _id !== item._id),
    );

  return (
    <main className="wrap page">
      <div className="max-w-3xl">
      <title>Notifications | ImportHub</title>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="title">Notifications</h1>
        {hasUnread && (
          <button type="button" className="btn btn-quiet" onClick={readAll}>
            Mark all as read
          </button>
        )}
      </div>

      <div className="mt-8">
        {error && <ErrorNote error={error} onRetry={reload} />}
        {loading && !items && <RowsSkeleton />}
        {items?.length === 0 && (
          <EmptyState title="Nothing new">
            You&apos;ll hear here when an order arrives or an import moves on. Notifications are
            kept for 30 days.
          </EmptyState>
        )}
        {items?.length > 0 && (
          <ul className="border-t border-line">
            {items.map((item) => (
              <li
                key={item._id}
                className={`relative flex items-start gap-4 border-b border-line py-4 pl-4 ${
                  item.isRead ? "" : "bg-surface"
                }`}
              >
                {!item.isRead && <span className="absolute inset-y-0 left-0 w-1 bg-signal" />}
                <Link
                  to={safePath(item.actionUrl)}
                  onClick={() => read(item)}
                  className="group min-w-0 flex-1"
                >
                  <span className="font-semibold underline-offset-4 group-hover:underline">
                    {item.title}
                    {!item.isRead && <span className="sr-only">, unread</span>}
                  </span>
                  <span className="block break-words">{item.message}</span>
                  <span className="block text-sm text-muted">{formatDate(item.createdAt)}</span>
                </Link>
                <button
                  type="button"
                  className="btn btn-icon shrink-0 hover:bg-sunken"
                  aria-label={`Delete notification: ${item.title}`}
                  onClick={() => remove(item)}
                >
                  <LuX size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
        <Pagination pagination={pagination} onChange={setPage} />
      </div>
      </div>
    </main>
  );
}
