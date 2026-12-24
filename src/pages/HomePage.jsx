import { useState } from "react";
import { Link, useNavigate } from "react-router";
import ContainerTile from "../components/ContainerTile";
import { ErrorNote } from "../components/Feedback";
import { useFetch } from "../hooks/useFetch";
import { productAPI } from "../utils/api";
import { formatNumber, tidyCase } from "../utils/helpers";

const STEPS = [
  ["Request", "Choose a quantity. That stock is held for you straight away."],
  ["Confirmed", "The exporter accepts and contacts you about payment and delivery."],
  ["Shipped", "You get a notification when it leaves."],
  ["Delivered", "Mark it as received to close the import."],
];

const latest = () => productAPI.latest(6);

function Yard() {
  const { data: products, loading, error, reload } = useFetch(latest);

  if (error) return <ErrorNote error={error} onRetry={reload} />;

  return (
    <section aria-label="Newest listings">
      <div className="grid auto-rows-fr gap-[3px] sm:grid-cols-2 lg:grid-cols-3">
        {loading &&
          Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton min-h-40 max-sm:nth-[n+5]:hidden" />
          ))}
        {products?.map((product, index) => (
          <ContainerTile
            key={product._id}
            product={product}
            // The bottom row lands first, as it would in a real yard.
            index={products.length - 1 - index}
            className="max-sm:nth-[n+5]:hidden"
          />
        ))}
        {products?.length === 0 && (
          <Link
            to="/add-export"
            className="container-box paint-green flex min-h-40 items-center justify-center p-8 text-center text-lg font-bold underline sm:col-span-2 lg:col-span-3"
          >
            Nothing is listed yet. List the first product
          </Link>
        )}
      </div>
      <div className="h-3 bg-ground" />
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { data: filters } = useFetch(productAPI.filters);

  const search = (event) => {
    event.preventDefault();
    const text = query.trim();
    navigate(text ? `/products?search=${encodeURIComponent(text)}` : "/products");
  };

  return (
    <main>
      <title>ImportHub: buy stock directly from exporters</title>

      <div className="wrap pt-10 sm:pt-14">
        <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <h1 className="text-[clamp(2.1rem,1.2rem+3.6vw,3.75rem)] leading-[1.04]">
            See what exporters have in stock, and import it directly
          </h1>
          <form role="search" onSubmit={search} className="flex">
            <label htmlFor="home-search" className="sr-only">
              Search products
            </label>
            <input
              id="home-search"
              type="search"
              className="input min-h-12 rounded-r-none border-r-0"
              placeholder="Tea, keyboards, Italy"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" className="btn btn-primary min-h-12 rounded-l-none">
              Search
            </button>
          </form>
        </div>
        <div className="mt-10 sm:mt-12">
          <Yard />
        </div>
      </div>

      {filters?.categories.length > 0 && (
        <section className="wrap mt-16 sm:mt-24">
          <h2 className="text-2xl">Browse by category</h2>
          <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
            {filters.categories.slice(0, 9).map(({ value, count }) => (
              <li key={value} className="border-b border-line">
                <Link
                  to={`/products?category=${encodeURIComponent(value)}`}
                  className="flex min-h-14 items-center justify-between gap-4 text-lg font-semibold underline-offset-4 hover:underline"
                >
                  {tidyCase(value)}
                  <span className="text-base font-normal text-muted">{formatNumber(count)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap mt-16 sm:mt-24">
        <h2 className="text-2xl">How an import moves</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-1">
          {STEPS.map(([name, text]) => (
            <li key={name}>
              <div className="h-2 bg-brand" />
              <h3 className="mt-4 text-lg">{name}</h3>
              <p className="mt-1 max-w-xs text-muted lg:pr-6">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap my-16 sm:my-24">
        <div className="flex flex-col gap-6 bg-signal p-6 text-on-signal sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl">Have stock to export?</h2>
            <p className="mt-2 max-w-prose">
              List it with a price and quantity. Stock counts down as orders come in, and you
              confirm each one.
            </p>
          </div>
          <Link
            to="/add-export"
            className="btn shrink-0 bg-on-signal text-signal hover:underline focus-visible:outline-on-signal"
          >
            List a product
          </Link>
        </div>
      </section>
    </main>
  );
}
