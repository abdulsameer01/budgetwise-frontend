import React, { useState, useEffect } from "react";
import { FiPlusCircle, FiEdit, FiTrash2, FiTrendingUp } from "react-icons/fi";

const Goals = () => {
  const stored = JSON.parse(localStorage.getItem("goals")) || [];

  const [goals, setGoals] = useState(stored);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const [form, setForm] = useState({
    title: "",
    target: "",
    saved: "",
  });

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const resetForm = () => {
    setForm({ title: "", target: "", saved: "" });
    setEditingGoal(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingGoal) {
      const updated = goals.map((g) =>
        g.id === editingGoal.id ? { ...form, id: g.id } : g
      );
      setGoals(updated);
    } else {
      setGoals([{ ...form, id: Date.now() }, ...goals]);
    }
    resetForm();
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  const handleEdit = (g) => {
    setEditingGoal(g);
    setForm(g);
    setShowForm(true);
  };

  return (
    <div className="p-6 text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Savings Goals</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-indigo-500 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-600 shadow"
        >
          <FiPlusCircle /> New Goal
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white/5 border border-white/10 p-5 rounded-xl mb-6 space-y-4"
        >
          <div>
            <label className="text-xs text-slate-300">Goal Title</label>
            <input
              required
              type="text"
              className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-300">Target (₹)</label>
              <input
                required
                type="number"
                className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
                value={form.target}
                onChange={(e) => setForm({ ...form, target: e.target.value })}
              />
            </div>

            <div>
              <label className="text-xs text-slate-300">Saved (₹)</label>
              <input
                required
                type="number"
                className="w-full bg-white/10 px-3 py-2 mt-1 rounded-lg outline-none"
                value={form.saved}
                onChange={(e) => setForm({ ...form, saved: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-3">
            <button
              type="submit"
              className="bg-emerald-500 px-4 py-2 rounded-lg text-sm hover:bg-emerald-600"
            >
              {editingGoal ? "Update Goal" : "Save Goal"}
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

      {/* Goals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {goals.map((g) => {
          const percent = Math.min(Math.round((g.saved / g.target) * 100), 100);
          const moneyLeft = g.target - g.saved;

          return (
            <div
              key={g.id}
              className="p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">{g.title}</h3>
                <div className="flex gap-3 text-lg">
                  <FiEdit
                    className="cursor-pointer hover:text-indigo-400"
                    onClick={() => handleEdit(g)}
                  />
                  <FiTrash2
                    className="cursor-pointer hover:text-rose-400"
                    onClick={() => handleDelete(g.id)}
                  />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="flex justify-between mt-2 text-xs">
                <span>Saved: ₹{Number(g.saved).toLocaleString("en-IN")}</span>
                <span>Target: ₹{Number(g.target).toLocaleString("en-IN")}</span>
              </div>

              <p className="mt-2 text-xs text-slate-300">
                {moneyLeft > 0
                  ? `₹${moneyLeft.toLocaleString(
                      "en-IN"
                    )} more needed to reach your goal`
                  : "🎯 Goal reached!"}
              </p>

              <div className="mt-2 text-emerald-400 text-xs font-semibold flex items-center gap-1">
                <FiTrendingUp /> {percent}% completed
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;
