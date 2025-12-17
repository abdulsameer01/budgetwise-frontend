import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import AddExpenseModal from "../components/AddExpenseModal";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  FiHome,
  FiPieChart,
  FiDollarSign,
  FiTarget,
  FiCpu,
  FiSettings,
  FiLogOut,
  FiBell,
  FiAlertTriangle,
  FiPlusCircle,
} from "react-icons/fi";

/* ================= DUMMY DATA ================= */

const defaultExpenses = [
  {
    id: 1,
    title: "Zomato Order",
    category: "Food",
    amount: -450,
    date: "Today",
  },
  {
    id: 2,
    title: "Uber Ride",
    category: "Transport",
    amount: -220,
    date: "Today",
  },
  {
    id: 3,
    title: "Salary Credit",
    category: "Income",
    amount: 55000,
    date: "Yesterday",
  },
];

const spendTrendData = [
  { month: "Jul", spent: 28000, budget: 30000 },
  { month: "Aug", spent: 31000, budget: 32000 },
  { month: "Sep", spent: 29000, budget: 32000 },
  { month: "Oct", spent: 34000, budget: 35000 },
  { month: "Nov", spent: 33200, budget: 35000 },
  { month: "Dec", spent: 45200, budget: 38000 },
];

const categoryData = [
  { name: "Food", value: 14500 },
  { name: "Transport", value: 6200 },
  { name: "Shopping", value: 8800 },
  { name: "Bills", value: 10200 },
  { name: "Others", value: 5500 },
];

const COLORS = ["#4F46E5", "#6366F1", "#A855F7", "#22C55E", "#F97316"];

/* ================= DASHBOARD ================= */

const Dashboard = () => {
  const navigate = useNavigate();

  // ✅ Firebase-safe username
  const userName = auth.currentUser?.displayName || "User";

  const [expenses, setExpenses] = useState(defaultExpenses);
  const [openModal, setOpenModal] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  /* ✅ THEME FIX (NO SHAKE) */
  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* ✅ ADD EXPENSE */
  const handleAddExpense = (exp) => {
    setExpenses((prev) => [exp, ...prev].slice(0, 5));
  };

  /* ✅ LOGOUT FIX (NO localStorage.clear) */
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-white text-black dark:bg-slate-900 dark:text-white">
      {/* ================= SIDEBAR ================= */}
      <aside className="hidden md:flex w-64 flex-col bg-gray-100 dark:bg-white/5 border-r border-gray-200 dark:border-white/10">
        <div className="px-6 py-6 border-b border-gray-200 dark:border-white/10 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center">
            B
          </div>
          <div>
            <p className="font-semibold">BudgetWise</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              AI Expense Tracker
            </p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 text-sm">
          <SidebarItem icon={<FiHome />} label="Dashboard" active />
          <Link to="/expenses">
            <SidebarItem icon={<FiPieChart />} label="Expenses" />
          </Link>
          <Link to="/budgets">
            <SidebarItem icon={<FiDollarSign />} label="Budgets" />
          </Link>
          <Link to="/goals">
            <SidebarItem icon={<FiTarget />} label="Goals" />
          </Link>
          <Link to="/ai-insights">
            <SidebarItem icon={<FiCpu />} label="AI Insights" />
          </Link>
          <Link to="/settings">
            <SidebarItem icon={<FiSettings />} label="Settings" />
          </Link>
        </nav>

        <div className="px-4 pb-6 border-t border-gray-200 dark:border-white/10">
          <button
            onClick={handleLogout}
            className="w-full py-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-600/20 transition flex items-center justify-center gap-2"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 flex flex-col overflow-x-hidden">
        <header className="px-6 py-5 border-b border-gray-200 dark:border-white/10 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-300">
              Welcome back,
            </p>
            <h1 className="text-xl font-semibold">{userName} 👋</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center"
            >
              {theme === "dark" ? "🌞" : "🌙"}
            </button>
            <button className="h-9 w-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center">
              <FiBell />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <KpiCard
              label="Monthly Spend"
              value="₹45,200"
              sub="vs ₹38,000 budget"
              negative
            />
            <KpiCard
              label="Budget Remaining"
              value="₹12,800"
              sub="32% of budget"
            />
            <KpiCard label="Savings Rate" value="18%" sub="Up 4%" />
            <AlertCard />
          </section>

          <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <CategoryChart />
            <TrendChart />
          </section>

          <RecentTransactions expenses={expenses} />
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="fixed bottom-6 right-6 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition flex items-center gap-2 shadow-xl text-white"
        >
          <FiPlusCircle /> Add Expense
        </button>

        {openModal && (
          <AddExpenseModal
            close={() => setOpenModal(false)}
            addExpense={handleAddExpense}
          />
        )}
      </main>
    </div>
  );
};

/* ================= UI COMPONENTS ================= */

const SidebarItem = ({ icon, label, active }) => (
  <div
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition
    ${
      active
        ? "bg-indigo-500 text-white"
        : "text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-white/5"
    }`}
  >
    {icon} {label}
  </div>
);

const KpiCard = ({ label, value, sub }) => (
  <div className="rounded-3xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-4">
    <p className="text-xs uppercase text-gray-500 dark:text-slate-300">
      {label}
    </p>
    <h2 className="text-xl font-semibold">{value}</h2>
    <p className="text-xs text-gray-600 dark:text-slate-400">{sub}</p>
  </div>
);

const AlertCard = () => (
  <div className="rounded-3xl bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-400/40 p-4">
    <p className="text-xs uppercase">Alerts</p>
    <div className="flex gap-2 mt-1">
      <FiAlertTriangle />
      <span className="text-xs">Over budget warning</span>
    </div>
  </div>
);

const CategoryChart = () => (
  <div className="rounded-3xl bg-gray-100 dark:bg-white/5 border p-4">
    <h3 className="font-semibold text-sm mb-3">Spending by Category</h3>
    <div className="h-64">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value"
            innerRadius={50}
            outerRadius={80}
          >
            {categoryData.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const TrendChart = () => (
  <div className="rounded-3xl bg-gray-100 dark:bg-white/5 border p-4">
    <h3 className="font-semibold text-sm mb-3">6-Month Spending Trend</h3>
    <div className="h-64">
      <ResponsiveContainer>
        <LineChart data={spendTrendData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line dataKey="spent" stroke="#6366F1" strokeWidth={2} />
          <Line dataKey="budget" stroke="#22C55E" strokeDasharray="4 4" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const RecentTransactions = ({ expenses }) => (
  <div className="rounded-3xl bg-gray-100 dark:bg-white/5 border p-4">
    <h3 className="font-semibold text-sm mb-3">Recent Transactions</h3>
    <table className="w-full text-xs">
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id}>
            <td className="py-2">{e.title}</td>
            <td className="py-2">{e.category}</td>
            <td
              className={`py-2 text-right ${
                e.amount < 0 ? "text-red-500" : "text-green-500"
              }`}
            >
              ₹{Math.abs(e.amount)}
            </td>
            <td className="py-2 text-right">{e.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Dashboard;
