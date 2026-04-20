import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTrades } from "../hooks/useTrades";
import { useToast } from "../hooks/useToast";
import { STRATEGIES, TRADE_TYPES } from "../constants/strategies";

export default function AddTradePage() {
  const [formData, setFormData] = useState({
    stockName: "",
    entryPrice: "",
    exitPrice: "",
    quantity: "",
    strategy: STRATEGIES[0],
    tradeType: TRADE_TYPES[0],
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const { addTrade } = useTrades();
  const showToast = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = {
        ...formData,
        entryPrice: parseFloat(formData.entryPrice),
        exitPrice: parseFloat(formData.exitPrice),
        quantity: parseInt(formData.quantity),
      };

      console.log("Submitting trade:", data);
      await addTrade(data);
      showToast("Trade added successfully!");
      
      // Small delay to ensure Firestore has processed the write
      setTimeout(() => {
        navigate("/dashboard");
      }, 500);
    } catch (error) {
      console.error("Error adding trade:", error);
      showToast(error.message || "Failed to add trade", "error");
      setLoading(false); // Reset loading state on error
    }
  };

  const profitLoss =
    formData.entryPrice && formData.exitPrice && formData.quantity
      ? (parseFloat(formData.exitPrice) - parseFloat(formData.entryPrice)) *
        parseInt(formData.quantity)
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add Trade</h1>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stock Name *
                </label>
                <input
                  type="text"
                  name="stockName"
                  value={formData.stockName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., RELIANCE"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Strategy *
                </label>
                <select
                  name="strategy"
                  value={formData.strategy}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  {STRATEGIES.map((strategy) => (
                    <option key={strategy} value={strategy}>
                      {strategy}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trade Type *
                </label>
                <select
                  name="tradeType"
                  value={formData.tradeType}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  {TRADE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantity *
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="100"
                  min="1"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Entry Price (₹) *
                </label>
                <input
                  type="number"
                  name="entryPrice"
                  value={formData.entryPrice}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="2500.00"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Exit Price (₹) *
                </label>
                <input
                  type="number"
                  name="exitPrice"
                  value={formData.exitPrice}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="2550.00"
                  step="0.01"
                  min="0"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="input-field"
                rows="3"
                placeholder="Add any notes about this trade..."
              />
            </div>

            {profitLoss !== 0 && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">
                  Calculated P&L:
                </div>
                <div
                  className={`text-2xl font-bold ${
                    profitLoss >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ₹{profitLoss.toFixed(2)}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1"
              >
                {loading ? "Adding..." : "Add Trade"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
