import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { EmptyState, ErrorNote } from "../components/Feedback";
import Field from "../components/Field";
import Pagination from "../components/Pagination";
import ProductCard from "../components/ProductCard";
import { useFetch } from "../hooks/useFetch";
import { usePageParam } from "../hooks/usePageParam";
import { productAPI } from "../utils/api";
import { formatNumber, tidyCase } from "../utils/helpers";

const SORTS = [
  ["createdAt:desc", "Newest"],
  ["price:asc", "Lowest price"],
  ["price:desc", "Highest price"],
  ["name:asc", "Name"],
];
const FILTERS = ["search", "category", "country", "availability"];

export default function AllProductsPage() {
  const [params, setParams] = useSearchParams();
  const [page, setPage] = usePageParam();
  const { data: options } = useFetch(productAPI.filters);

  const get = (key) => params.get(key) || "";
  const urlSearch = get("search");
  const sortBy = get("sortBy") || SORTS[0][0];
  const query = params.toString();

  const load = useCallback(() => {
    const request = Object.fromEntries(new URLSearchParams(query));
    return productAPI.list({ ...request, limit: 12 });
  }, [query]);
  const { data: products, pagination, loading, error, reload } = useFetch(load);

  const setParam = useCallback(
    (key, value) =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (value) next.set(key, value);
          else next.delete(key);
          next.delete("page");
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  // Search as you type, but only after a pause.
  const [draft, setDraft] = useState(urlSearch);
  const [lastUrlSearch, setLastUrlSearch] = useState(urlSearch);
  if (urlSearch !== lastUrlSearch) {
    setLastUrlSearch(urlSearch);
    if (urlSearch !== draft.trim()) setDraft(urlSearch);
  }
  useEffect(() => {
    const text = draft.trim();
    if (text === urlSearch) return undefined;
    const timer = setTimeout(() => setParam("search", text), 350);
    return () => clearTimeout(timer);
  }, [draft, urlSearch, setParam]);

  const filtered = FILTERS.some((key) => params.has(key));
  const clear = () => {
    setDraft("");
    setParams({});
  };

  // Show a category from the address even if it isn't in the list yet.
  const withSelected = (list = [], selected) =>
    !selected || list.some(({ value }) => value.toLowerCase() === selected.toLowerCase())
      ? list
      : [{ value: selected }, ...list];
  const pick = (list, selected) =>
    list.find(({ value }) => value.toLowerCase() === selected.toLowerCase())?.value || "";

  const categories = withSelected(options?.categories, get("category"));
  const countries = withSelected(options?.countries, get("country"));

  return (
    <main className="wrap page">
      <title>Products | ImportHub</title>
      <h1 className="title">Products</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <Field label="Search" className="col-span-2 lg:col-span-1">
          {(props) => (
            <input
              {...props}
              type="search"
              className="input"
              placeholder="Name, description or country"
              maxLength={100}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          )}
        </Field>
        <Field label="Category">
          {(props) => (
            <select
              {...props}
              className="input"
              value={pick(categories, get("category"))}
              onChange={(event) => setParam("category", event.target.value)}
            >
              <option value="">All</option>
              {categories.map(({ value }) => (
                <option key={value} value={value}>{tidyCase(value)}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Ships from">
          {(props) => (
            <select
              {...props}
              className="input"
              value={pick(countries, get("country"))}
              onChange={(event) => setParam("country", event.target.value)}
            >
              <option value="">Anywhere</option>
              {countries.map(({ value }) => <option key={value}>{value}</option>)}
            </select>
          )}
        </Field>
        <Field label="Sort by" className="col-span-2 sm:col-span-1">
          {(props) => (
            <select
              {...props}
              className="input"
              value={sortBy}
              onChange={(event) => setParam("sortBy", event.target.value)}
            >
              {SORTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          )}
        </Field>
      </div>

      <div className="mt-4 flex min-h-11 flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-4">
        <label className="flex min-h-11 items-center gap-2.5">
          <input
            type="checkbox"
            className="size-4 accent-brand"
            checked={get("availability") === "inStock"}
            onChange={(event) =>
              setParam("availability", event.target.checked ? "inStock" : "")
            }
          />
          In stock only
        </label>
        {filtered && (
          <button type="button" className="link min-h-11" onClick={clear}>
            Clear filters
          </button>
        )}
        <p className="ml-auto text-muted" aria-live="polite">
          {pagination &&
            `${formatNumber(pagination.totalCount)} ${pagination.totalCount === 1 ? "product" : "products"}`}
        </p>
      </div>

      <div className="mt-8" aria-busy={loading}>
        {error ? (
          <ErrorNote error={error} onRetry={reload} />
        ) : products?.length === 0 && !loading ? (
          <EmptyState
            title={filtered ? "No products match" : "Nothing is listed yet"}
            action={
              filtered && (
                <button type="button" className="btn btn-quiet" onClick={clear}>
                  Clear filters
                </button>
              )
            }
          >
            {filtered
              ? "Try a shorter search, or remove a filter."
              : "Products appear here as soon as an exporter lists one."}
          </EmptyState>
        ) : (
          <div
            className={`grid gap-x-6 gap-y-10 min-[30rem]:grid-cols-2 lg:grid-cols-4 ${loading && products ? "opacity-60" : ""}`}
          >
            {products
              ? products.map((product) => <ProductCard key={product._id} product={product} />)
              : Array.from({ length: 8 }, (_, i) => (
                  <div key={i}>
                    <div className="skeleton aspect-[4/3]" />
                    <div className="skeleton mt-3 h-5 w-3/4" />
                    <div className="skeleton mt-2 h-4 w-1/2" />
                  </div>
                ))}
          </div>
        )}
      </div>
      <Pagination pagination={pagination && { ...pagination, page }} onChange={setPage} />
    </main>
  );
}
