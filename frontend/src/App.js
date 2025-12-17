import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

import AiDashboard from "./pages/AI/Dashboard";
import CategoryTrends from "./pages/AI/CategoryTrends";
import MonthlyForecast from "./pages/AI/MonthlyForecast";
import PeakDays from "./pages/AI/PeakDays";
import AdvancedInsights from "./pages/AI/AdvancedInsights";

import Expenses from "./pages/Expenses";
import Budgets from "./pages/Budgets";
import Goals from "./pages/Goals";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Home */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Core */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/expenses"
          element={
            <ProtectedRoute>
              <Expenses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/budgets"
          element={
            <ProtectedRoute>
              <Budgets />
            </ProtectedRoute>
          }
        />
        <Route
          path="/goals"
          element={
            <ProtectedRoute>
              <Goals />
            </ProtectedRoute>
          }
        />

        {/* AI */}
        <Route
          path="/ai-insights"
          element={
            <ProtectedRoute>
              <AiDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-category"
          element={
            <ProtectedRoute>
              <CategoryTrends />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-forecast"
          element={
            <ProtectedRoute>
              <MonthlyForecast />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-peaks"
          element={
            <ProtectedRoute>
              <PeakDays />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-advanced"
          element={
            <ProtectedRoute>
              <AdvancedInsights />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
