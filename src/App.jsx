import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ErrorBoundary from "./components/common/ErrorBoundary";
import Navbar from "./components/common/Navbar";
import { AuthProvider } from "./contexts/AuthContext";
import { TradesProvider } from "./contexts/TradesContext";
import { WatchlistProvider } from "./contexts/WatchlistContext";
import { ToastProvider } from "./contexts/ToastContext";
import ProtectedRoute from "./routes/ProtectedRoute";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const AddTradePage = lazy(() => import("./pages/AddTradePage"));
const WatchlistPage = lazy(() => import("./pages/WatchlistPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <TradesProvider>
          <WatchlistProvider>
            <ToastProvider>
              <Navbar />
              <Suspense fallback={
                <div className="flex items-center justify-center min-h-screen">
                  <div className="text-lg text-gray-600">Loading...</div>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/add-trade"
                    element={
                      <ProtectedRoute>
                        <AddTradePage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/watchlist"
                    element={
                      <ProtectedRoute>
                        <WatchlistPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/analytics"
                    element={
                      <ProtectedRoute>
                        <AnalyticsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </ToastProvider>
          </WatchlistProvider>
        </TradesProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
