import { useState } from "react";
import { useWatchlist } from "../hooks/useWatchlist";
import { useToast } from "../hooks/useToast";
import { PRIORITIES } from "../constants/strategies";

export default function WatchlistPage() {
  const { watchlist, loading, addStock, updateStock, removeStock } =
    useWatchlist();
  const showToast = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    stockName: "",
    priority: "Medium",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateStock(editingId, formData);
        showToast("Stock updated successfully!");
      } else {
        await addStock(formData);
        showToast("Stock added to watchlist!");
      }
      resetForm();
    } catch (error) {
      showToast(error.message || "Operation failed", "error");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      stockName: item.stockName,
      priority: item.priority,
      notes: item.notes || "",
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this stock from watchlist?")) return;

    try {
      await removeStock(id);
      showToast("Stock removed from watchlist");
    } catch (error) {
      showToast(error.message || "Failed to remove stock", "error");
    }
  };

  const resetForm = () => {
    setFormData({ stockName: "", priority: "Medium", notes: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "badge-danger";
      case "Medium":
        return "badge-warning";
      case "Low":
        return "badge-success";
      default:
        return "badge-warning";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading watchlist...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Watchlist</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? "Cancel" : "+ Add Stock"}
          </button>
        </div>

        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? "Edit Stock" : "Add Stock"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    placeholder="e.g., TCS"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority *
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    {PRIORITIES.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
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
                  rows="2"
                  placeholder="Why are you watching this stock?"
                />
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary">
                  {editingId ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Your Watchlist</h2>
          {watchlist.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No stocks in your watchlist. Add one to get started!
            </div>
          ) : (
            <div className="space-y-4">
              {watchlist.map((item) => (
                <div
                  key={item.id}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">
                          {item.stockName}
                        </h3>
                        <span className={getPriorityColor(item.priority)}>
                          {item.priority}
                        </span>
                      </div>
                      {item.notes && (
                        <p className="text-sm text-gray-600">{item.notes}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
