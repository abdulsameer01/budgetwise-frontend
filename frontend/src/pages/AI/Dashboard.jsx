import React, { useState, useEffect } from "react";
import { auth } from "../../services/firebase";
import apiService from "../../services/apiService";

import CategoryTrends from "./CategoryTrends";
import MonthlyForecast from "./MonthlyForecast";
import PeakDays from "./PeakDays";
import AdvancedInsights from "./AdvancedInsights";
import "./AiDashboard.css";

const AiDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [insights, setInsights] = useState(null);
  const [budgetData, setBudgetData] = useState(null);
  const [anomalyData, setAnomalyData] = useState(null);
  const [healthScore, setHealthScore] = useState(null);

  const userIncome = 50000;

  useEffect(() => {
    if (!auth.currentUser) {
      setError("User not authenticated");
      setLoading(false);
      return;
    }

    fetchAllInsights();
  }, []);

  const fetchAllInsights = async () => {
    try {
      setLoading(true);
      setError(null);

      const firebase_uid = auth.currentUser.uid;
      const email = auth.currentUser.email;

      const insightsRes = await apiService.getFullInsights(firebase_uid, email);
      const budgetRes = await apiService.getBudgetRecommendations(
        firebase_uid,
        email
      );
      const anomalyRes = await apiService.getAnomalies(firebase_uid, email);
      const healthRes = await apiService.getHealthScore(
        firebase_uid,
        email,
        userIncome
      );

      if (insightsRes.success) setInsights(insightsRes.data);
      if (budgetRes.success) setBudgetData(budgetRes.data);
      if (anomalyRes.success) setAnomalyData(anomalyRes.data);
      if (healthRes.success) setHealthScore(healthRes.data);
    } catch (err) {
      console.error(err);
      setError("⚠️ Cannot connect to AI backend");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading AI Insights...</p>;

  if (error)
    return (
      <div>
        <p>{error}</p>
        <button onClick={fetchAllInsights}>Retry</button>
      </div>
    );

  return (
    <div className="ai-dashboard">
      <h1>🤖 AI Insights Dashboard</h1>

      {insights && (
        <div className="summary-grid">
          <div className="summary-card">
            <p>Total Expenses</p>
            <h2>{insights.total_expenses}</h2>
          </div>

          <div className="summary-card">
            <p>Total Spending</p>
            <h2>₹{insights.total_spending}</h2>
          </div>

          {healthScore && (
            <div className="summary-card">
              <p>Health Score</p>
              <h2>{healthScore.overall_score}/100</h2>
            </div>
          )}
        </div>
      )}

      <AdvancedInsights
        budgetData={budgetData}
        anomalyData={anomalyData}
        healthScore={healthScore}
      />

      {insights && (
        <div className="insight-grid">
          <CategoryTrends data={insights.category_trends} />
          <PeakDays data={insights.peak_days} />
          <MonthlyForecast data={insights.monthly_forecast} />
        </div>
      )}
    </div>
  );
};

export default AiDashboard;
