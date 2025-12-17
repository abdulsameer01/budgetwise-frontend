import React, { useState, useEffect } from "react";
import { FiSearch, FiDownload, FiTrash2 } from "react-icons/fi";
import AddExpenseModal from "../components/AddExpenseModal";

const Expenses = () => {
  const stored = JSON.parse(localStorage.getItem("expenses")) || [];

  const [expenses, setExpenses] = useState(stored);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (exp) => {
    setExpenses([exp, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const filteredExpenses = expenses.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      categoryFilter === "All" || e.category === categoryFilter;

    const matchDate =
      dateFilter === "All" ||
      new Date(e.date).getMonth() ===
        new Date().getMonth() - Number(dateFilter);

    return matchSearch && matchCategory && matchDate;
  });

  const downloadCSV = () => {
    let csv = "Title,Category,Amount,Date\n";
    filteredExpenses.forEach((e) => {
      csv += `${e.title},${e.category},${e.amount},${e.date}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "expenses.csv";
    link.click();
  };

  return (
    <div className="p-6 text-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Expenses</h1>
        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-500 px-4 py-2 rounded-xl hover:bg-indigo-600 flex items-center gap-2"
        >
          + Add Expense
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* SEARCH */}
        <div className="flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-2 rounded-xl">
          <FiSearch className="text-sm" />
          <input
            type="text"
            className="bg-transparent outline-none text-sm"
            placeholder="Search title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY FILTER */}
        <select
          className="bg-white/10 border border-white/10 text-sm px-3 py-2 rounded-xl"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option>All</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Others</option>
          <option>Income</option>
        </select>

        {/* DATE FILTER */}
        <select
          className="bg-white/10 border border-white/10 text-sm px-3 py-2 rounded-xl"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        >
          <option value="All">All Time</option>
          <option value="0">This Month</option>
          <option value="1">Last Month</option>
          <option value="2">2 Months Ago</option>
        </select>

        {/* EXPORT CSV */}
        <button
          onClick={downloadCSV}
          className="text-sm flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600"
        >
          <FiDownload /> Export CSV
        </button>
      </div>

      {/* EXPENSES TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-slate-300 text-xs uppercase tracking-wide">
              <th className="pb-2 text-left">Title</th>
              <th className="pb-2">Category</th>
              <th className="pb-2 text-right">Amount</th>
              <th className="pb-2 text-right">Date</th>
              <th className="pb-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {filteredExpenses.map((e) => (
              <tr key={e.id} className="hover:bg-white/5 transition">
                <td className="py-2">{e.title}</td>
                <td className="py-2 text-center text-slate-300">
                  {e.category}
                </td>
                <td
                  className={`py-2 text-right ${
                    e.amount < 0 ? "text-rose-300" : "text-emerald-300"
                  }`}
                >
                  {e.amount < 0 ? "-" : "+"}₹{Math.abs(e.amount)}
                </td>
                <td className="py-2 text-right text-slate-300">{e.date}</td>
                <td className="py-2 text-right">
                  <FiTrash2
                    className="cursor-pointer text-rose-400 hover:text-rose-300"
                    onClick={() => deleteExpense(e.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredExpenses.length === 0 && (
          <p className="text-center text-sm py-5 text-slate-400">
            No expenses found...
          </p>
        )}
      </div>

      {/* Modal */}
      {openModal && (
        <AddExpenseModal
          close={() => setOpenModal(false)}
          addExpense={addExpense}
        />
      )}
    </div>
  );
};

export default Expenses;
