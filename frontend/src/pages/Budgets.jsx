import React, { useState, useEffect } from "react";
import { FiPlusCircle, FiEdit, FiTrash2 } from "react-icons/fi";

/* ---------------------------------------------------------
   MAIN COMPONENT
--------------------------------------------------------- */
const Budgets = () => {
  const storedBudgets = JSON.parse(localStorage.getItem("budgets")) || [];

  const [budgets, setBudgets] = useState(storedBudgets);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [editingBudget, setEditingBudget] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "Food",
    limit: "",
    spent: "",
  });

  /* Save to localStorage */
  useEffect(() => {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }, [budgets]);

  /* Reset form */
  const resetForm = () => {
    setForm({
      title: "",
      category: "Food",
      limit: "",
      spent: "",
    });
    setEditingBudget(null);
  };

  /* Save budget (Add or Edit) */
  const handleSave = (e) => {
    e.preventDefault();

    if (!form.title || !form.limit) return;

    if (editingBudget) {
      setBudgets(
        budgets.map((b) =>
          b.id === editingBudget.id ? { ...form, id: b.id } : b
        )
      );
    } else {
      setBudgets([{ ...form, id: Date.now() }, ...budgets]);
    }

    resetForm();
    setShowForm(false);
  };

  /* Edit handler */
  const handleEdit = (b) => {
    setEditingBudget(b);
    setForm(b);
    setShowForm(true);
  };

  /* Delete handler */
  const handleDelete = () => {
    setBudgets(budgets.filter((b) => b.id !== confirmDelete));
    setConfirmDelete(null);
  };

  /* ---------------------------------------------------------
     UI
  --------------------------------------------------------- */
  return (
    <div className="p-6 text-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Budgets</h1>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-indigo-500 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-600 shadow"
        >
          <FiPlusCircle /> New Budget
        </button>
      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white/5 border border-white/10 p-5 rounded-xl mb-6 space-y-4 animate-fadeIn"
        >
          <h2 className="font-semibold text-lg">
            {editingBudget ? "Edit Budget" : "Add New Budget"}
          </h2>

          {/* Title */}
          <div>
            <label className="text-xs text-slate-300">Title</label>
            <input
              required
              type="text"
              className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-xs text-slate-300">Category</label>
            <select
              className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Food</option>
              <option>Transport</option>
              <option>Shopping</option>
              <option>Bills</option>
              <option>Others</option>
              <option>Income</option>
            </select>
          </div>

          {/* Budget + Spent */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-300">Limit (₹)</label>
              <input
                required
                type="number"
                className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
                value={form.limit}
                onChange={(e) => setForm({ ...form, limit: e.target.value })}
              />
            </div>

            <div>
              <label className="text-xs text-slate-300">Spent (₹)</label>
              <input
                required
                type="number"
                className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
                value={form.spent}
                onChange={(e) => setForm({ ...form, spent: e.target.value })}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-3">
            <button
              type="submit"
              className="bg-emerald-500 px-4 py-2 rounded-lg text-sm hover:bg-emerald-600"
            >
              {editingBudget ? "Update" : "Save"}
            </button>

            <button
              type="button"
              className="bg-rose-500 px-4 py-2 rounded-lg text-sm hover:bg-rose-600"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* BUDGET CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {budgets.map((b) => {
          const spent = Number(b.spent);
          const limit = Number(b.limit);
          const percent = Math.min(Math.round((spent / limit) * 100), 100);
          const overBudget = spent > limit;

          return (
            <div
              key={b.id}
              className="p-4 rounded-xl bg-white/5 border border-white/10 shadow-md"
            >
              {/* Title + Actions */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{b.title}</h3>

                <div className="flex gap-3 text-lg">
                  <FiEdit
                    className="cursor-pointer hover:text-indigo-400"
                    onClick={() => handleEdit(b)}
                  />
                  <FiTrash2
                    className="cursor-pointer hover:text-rose-400"
                    onClick={() => setConfirmDelete(b.id)}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-300 mb-3">{b.category}</p>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    overBudget
                      ? "bg-rose-500"
                      : percent > 80
                      ? "bg-yellow-400"
                      : "bg-gradient-to-r from-indigo-500 to-emerald-400"
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              {/* Values */}
              <div className="flex justify-between text-xs mt-2">
                <span>Spent: ₹{spent.toLocaleString("en-IN")}</span>
                <span>Limit: ₹{limit.toLocaleString("en-IN")}</span>
              </div>

              <p
                className={`mt-2 text-xs font-medium ${
                  overBudget
                    ? "text-rose-400"
                    : percent > 80
                    ? "text-yellow-400"
                    : "text-emerald-400"
                }`}
              >
                {overBudget
                  ? "⚠ Over budget!"
                  : percent > 80
                  ? "Warning: Almost over limit"
                  : `${percent}% used`}
              </p>
            </div>
          );
        })}
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white/10 p-6 rounded-xl border border-white/20 backdrop-blur-xl text-center w-[300px]">
            <h3 className="text-lg font-semibold mb-3">Delete Budget?</h3>
            <p className="text-sm mb-4 text-slate-300">
              Are you sure you want to delete this budget?
            </p>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 bg-slate-600 rounded-lg hover:bg-slate-500"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-rose-500 rounded-lg hover:bg-rose-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Budgets;
