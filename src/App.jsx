import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router";
import { ToastContainer } from "react-toastify";
import ErrorBoundary from "./components/ErrorBoundary";
import { Spinner } from "./components/Feedback";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import VerifyBanner from "./components/VerifyBanner";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import HomePage from "./pages/HomePage";

const AllProductsPage = lazy(() => import("./pages/AllProductsPage"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage"));
const MyExportsPage = lazy(() => import("./pages/MyExportsPage"));
const MyImportsPage = lazy(() => import("./pages/MyImportsPage"));
const OrdersPage = lazy(() => import("./pages/OrdersPage"));
const NotificationsPage = lazy(() => import("./pages/NotificationsPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const AddProductPage = lazy(() =>
  import("./pages/ProductEditorPage").then((m) => ({ default: m.AddProductPage })),
);
const EditProductPage = lazy(() =>
  import("./pages/ProductEditorPage").then((m) => ({ default: m.EditProductPage })),
);

const importer = (page) => <ProtectedRoute allowedRoles={["importer"]}>{page}</ProtectedRoute>;
const exporter = (page) => <ProtectedRoute allowedRoles={["exporter"]}>{page}</ProtectedRoute>;
const signedIn = (page) => <ProtectedRoute>{page}</ProtectedRoute>;

function NotFound() {
  return (
    <main className="wrap page">
      <title>Page not found | ImportHub</title>
      <h1 className="title">There&apos;s no page here</h1>
      <p className="mt-3 text-muted">The link may be old, or mistyped.</p>
      <Link to="/products" className="btn btn-primary mt-6">See products</Link>
    </main>
  );
}

function Shell() {
  const { pathname } = useLocation();
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="btn btn-primary absolute top-2 left-2 z-50 -translate-y-20 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <VerifyBanner />
      <div id="content" tabIndex={-1} className="grow outline-none">
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<AllProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/my-imports" element={importer(<MyImportsPage />)} />
              <Route path="/my-exports" element={exporter(<MyExportsPage />)} />
              <Route path="/my-exports/:id/edit" element={exporter(<EditProductPage />)} />
              <Route path="/add-export" element={exporter(<AddProductPage />)} />
              <Route path="/orders" element={exporter(<OrdersPage />)} />
              <Route path="/notifications" element={signedIn(<NotificationsPage />)} />
              <Route path="/my-profile" element={signedIn(<ProfilePage />)} />
              <Route path="/update-profile" element={<Navigate to="/my-profile" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={4000} hideProgressBar theme={theme} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
