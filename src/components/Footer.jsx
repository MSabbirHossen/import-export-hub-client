import { Link } from "react-router";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-muted">
            Listings come straight from the exporters who hold the stock.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="link" to="/products">Products</Link>
          <Link className="link" to="/add-export">List a product</Link>
          <Link className="link" to="/privacy">Privacy</Link>
          <a
            className="link"
            href="https://github.com/MSabbirHossen/import-export-hub-client/issues"
            target="_blank"
            rel="noreferrer"
          >
            Report a problem
          </a>
        </nav>
      </div>
    </footer>
  );
}
