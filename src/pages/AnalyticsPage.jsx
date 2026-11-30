import { useMemo } from "react";
import { useTrades } from "../hooks/useTrades";
import { getMonthlyData } from "../utils/tradeStats";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsPage() {
  const { trades, loading } = useTrades();

  const monthlyData = useMemo(() => getMonthlyData(trades), [trades]);

  const cumulativeData = useMemo(() => {
    return monthlyData.reduce((acc, item, index) => {
      const cumulative = index === 0 ? item.profit : acc[index - 1].cumulative + item.profit;
      acc.push({
        ...item,
        cumulative,
      });
      return acc;
    }, []);
  }, [monthlyData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading analytics...</div>
      </div>
    );
  }

  if (trades.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Performance Analytics
          </h1>
          <div className="card text-center py-12">
            <p className="text-gray-500 text-lg">
              No trade data available yet. Start logging trades to see your
              performance analytics!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Performance Analytics
        </h1>

        {/* Monthly Profit Trend */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">Monthly Profit Trend</h2>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) => `₹${value.toFixed(2)}`}
                labelFormatter={(label) => `Month: ${label}`}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#0ea5e9"
                fill="#0ea5e9"
                fillOpacity={0.3}
                name="Monthly Profit (₹)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cumulative P&L */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">Cumulative P&L</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={cumulativeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) => `₹${value.toFixed(2)}`}
                labelFormatter={(label) => `Month: ${label}`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="cumulative"
                stroke="#10b981"
                strokeWidth={2}
                name="Cumulative P&L (₹)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Stats Table */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Monthly Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Month
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Trades
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Profit/Loss
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Avg per Trade
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {monthlyData.map((item) => (
                  <tr key={item.month} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">
                      {item.month}
                    </td>
                    <td className="px-4 py-3 text-sm">{item.trades}</td>
                    <td
                      className={`px-4 py-3 text-sm font-semibold ${
                        item.profit >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      ₹{item.profit.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      ₹{(item.profit / item.trades).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
