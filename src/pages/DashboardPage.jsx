import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTrades } from "../hooks/useTrades";
import { calculateTradeStats } from "../utils/tradeStats";
import { generateInsights } from "../utils/aiInsights";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function DashboardPage() {
  const { trades, loading } = useTrades();

  const stats = useMemo(() => calculateTradeStats(trades), [trades]);
  const insights = useMemo(() => generateInsights(trades), [trades]);

  const strategyData = useMemo(() => {
    return Object.entries(stats.strategyBreakdown).map(([name, data]) => ({
      name,
      profit: data.profit,
      winRate: ((data.wins / data.count) * 100).toFixed(1),
    }));
  }, [stats]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <Link to="/add-trade" className="btn-primary">
            + Add Trade
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Total Trades</div>
            <div className="text-3xl font-bold">{stats.totalTrades}</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Win Rate</div>
            <div className="text-3xl font-bold text-green-600">
              {stats.winRate.toFixed(1)}%
            </div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Total P&L</div>
            <div
              className={`text-3xl font-bold ${
                stats.totalProfit >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              ₹{stats.totalProfit.toFixed(2)}
            </div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Avg P&L</div>
            <div
              className={`text-3xl font-bold ${
                stats.avgProfit >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              ₹{stats.avgProfit.toFixed(2)}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>🤖</span> AI Insights
          </h2>
          <div className="space-y-3">
            {insights.map((insight, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg ${
                  insight.type === "success"
                    ? "bg-green-50 border border-green-200"
                    : insight.type === "warning"
                    ? "bg-yellow-50 border border-yellow-200"
                    : "bg-blue-50 border border-blue-200"
                }`}
              >
                <p className="text-sm text-gray-800">{insight.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Charts */}
        {strategyData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">
                Strategy Performance
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={strategyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="profit" fill="#0ea5e9" name="Profit (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Win/Loss Ratio</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "Wins", value: stats.winningTrades },
                      { name: "Losses", value: stats.losingTrades },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill="#10b981" />
                    <Cell fill="#ef4444" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Recent Trades */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Trades</h2>
          {trades.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No trades yet. Start by adding your first trade!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Stock
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Strategy
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Entry
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      Exit
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      P&L
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {trades.slice(0, 10).map((trade) => (
                    <tr key={trade.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium">
                        {trade.stockName}
                      </td>
                      <td className="px-4 py-3 text-sm">{trade.strategy}</td>
                      <td className="px-4 py-3 text-sm">{trade.tradeType}</td>
                      <td className="px-4 py-3 text-sm">₹{trade.entryPrice}</td>
                      <td className="px-4 py-3 text-sm">₹{trade.exitPrice}</td>
                      <td
                        className={`px-4 py-3 text-sm font-semibold ${
                          trade.profitLoss >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        ₹{trade.profitLoss.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
