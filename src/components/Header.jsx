import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { LuBell, LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { notificationAPI } from "../utils/api";
import { showError } from "../utils/helpers";
import { isExporter, isImporter } from "../utils/roles";
import Logo from "./Logo";

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center border-b-3 font-semibold ${
    isActive ? "border-brand" : "border-transparent hover:border-line"
  }`;

export default function Header() {
  const { user, loading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const menuButton = useRef(null);
  const [openAt, setOpenAt] = useState(null);
  const [unread, setUnread] = useState(0);

  // The menu belongs to the page it was opened on, so navigating closes it.
  const open = openAt === location.key;
  const uid = user?.uid;

  useEffect(() => {
    if (!uid) return undefined;
    let current = true;
    const load = () =>
      notificationAPI.unreadCount().then(
        ({ data }) => current && setUnread(data.unreadCount),
        () => {}, // a missing badge is not worth interrupting anyone for
      );
    load();
    window.addEventListener("focus", load);
    window.addEventListener("notifications-changed", load);
    return () => {
      current = false;
      window.removeEventListener("focus", load);
      window.removeEventListener("notifications-changed", load);
    };
  }, [uid, location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpenAt(null);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const signOut = async () => {
    try {
      await logout();
      navigate("/");
    } catch {
      showError("Couldn't sign out. Try again.");
    }
  };

  const links = [
    ["/products", "Products"],
    ...(isImporter(user) ? [["/my-imports", "My imports"]] : []),
    ...(isExporter(user) ? [["/my-exports", "My exports"], ["/orders", "Orders"]] : []),
  ];

  const account = user ? (
    <>
      <NavLink to="/my-profile" className={linkClass}>
        Profile
      </NavLink>
      <button type="button" className="btn btn-quiet" onClick={signOut}>
        Sign out
      </button>
    </>
  ) : (
    <>
      <Link to="/login" className="btn btn-quiet">
        Sign in
      </Link>
      <Link to="/register" className="btn btn-primary">
        Create account
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex min-h-16 items-center gap-2 lg:gap-8">
        <Logo />
        <nav aria-label="Main" className="hidden gap-6 lg:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center lg:gap-4">
          {user && (
            <Link
              to="/notifications"
              className="btn btn-icon relative hover:bg-sunken"
              aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
            >
              <LuBell size={20} />
              {unread > 0 && (
                <span className="absolute top-1 right-0.5 min-w-5 rounded-full bg-signal px-1 text-xs leading-5 font-bold text-on-signal">
                  {unread > 99 ? "99+" : unread}
                </span>
              )}
            </Link>
          )}
          <button
            type="button"
            className="btn btn-icon hover:bg-sunken"
            aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <LuSun size={20} /> : <LuMoon size={20} />}
          </button>
          <div className={`hidden items-center gap-4 lg:flex ${loading ? "invisible" : ""}`}>
            {account}
          </div>
          <button
            ref={menuButton}
            type="button"
            className="btn btn-icon hover:bg-sunken lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenAt(open ? null : location.key)}
          >
            {open ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="wrap max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line pt-2 pb-6 lg:hidden"
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <div className="mt-3 grid gap-3">{account}</div>
        </nav>
      )}
    </header>
  );
}
