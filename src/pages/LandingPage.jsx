import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            TradeSense AI
          </h1>
          <p className="text-2xl text-gray-600 mb-4">
            Behavioral Analytics for Retail Investors
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            Unlike brokerage apps that show what you traded, TradeSense reveals
            how you trade — surfacing patterns, strategy performance, and
            personalized improvement insights.
          </p>

          {user ? (
            <Link to="/dashboard" className="btn-primary text-lg px-8 py-3">
              Go to Dashboard
            </Link>
          ) : (
            <div className="flex justify-center gap-4">
              <Link to="/signup" className="btn-primary text-lg px-8 py-3">
                Get Started
              </Link>
              <Link to="/login" className="btn-secondary text-lg px-8 py-3">
                Login
              </Link>
            </div>
          )}
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Trade Journal</h3>
            <p className="text-gray-600">
              Log trades with auto-calculated P&L and comprehensive tracking
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI Insights</h3>
            <p className="text-gray-600">
              Get personalized behavioral pattern analysis and actionable tips
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">Performance Analytics</h3>
            <p className="text-gray-600">
              Visualize strategy performance, win rates, and profit trends
            </p>
          </div>
        </div>

        <div className="mt-20 card bg-primary-50 border-2 border-primary-200">
          <h2 className="text-3xl font-bold text-center mb-8">
            The Problem We Solve
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-red-600 mb-2">
                Zerodha / Groww
              </h4>
              <p className="text-sm text-gray-600">
                Shows trades — no behavioral insight
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-red-600 mb-2">TradingView</h4>
              <p className="text-sm text-gray-600">
                Chart-focused, not strategy-focused
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-red-600 mb-2">
                Excel Journals
              </h4>
              <p className="text-sm text-gray-600">
                Manual, error-prone, no visualization
              </p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-lg font-semibold text-primary-700">
              TradeSense AI = Behavioral analytics + structured performance
              tracking
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
