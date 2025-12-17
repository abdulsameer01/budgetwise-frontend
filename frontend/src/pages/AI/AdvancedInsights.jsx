import React from "react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

const AdvancedInsights = ({ budgetData, anomalyData, healthScore }) => {
  /* ================= SAFE DERIVED DATA ================= */

  const healthRadarData = healthScore?.breakdown
    ? [
        {
          category: "Consistency",
          value: healthScore.breakdown.consistency,
          fullMark: 30,
        },
        { category: "Trend", value: healthScore.breakdown.trend, fullMark: 25 },
        {
          category: "Diversity",
          value: healthScore.breakdown.diversity,
          fullMark: 20,
        },
        {
          category: "Budget",
          value: healthScore.breakdown.budget_adherence,
          fullMark: 25,
        },
      ]
    : [];

  const budgetChartData = Array.isArray(budgetData?.recommendations)
    ? budgetData.recommendations.map((rec) => ({
        category: rec.category,
        recommended: rec.recommended_budget,
        current: rec.current_spending,
      }))
    : [];

  /* ================= RENDER ================= */

  return (
    <div className="advanced-insights">
      {/* ================= HEALTH SCORE ================= */}
      {healthScore && (
        <div className="component-card health-score-card">
          <h2>💯 Financial Health Score</h2>

          <div className="score-display">
            <div className="score-circle">
              <span className="score-number">{healthScore.overall_score}</span>
              <span className="score-total">/100</span>
            </div>
            <div className="score-grade">
              <h3>{healthScore.grade || "N/A"}</h3>
            </div>
          </div>

          {healthRadarData.length > 0 && (
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={healthRadarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="#5B86E5"
                  fill="#5B86E5"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          )}

          {Array.isArray(healthScore.insights) && (
            <div className="insights-box">
              <h4>💡 Insights</h4>
              {healthScore.insights.map((insight, idx) => (
                <p key={idx} className="insight-item">
                  {insight}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= BUDGET ================= */}
      {Array.isArray(budgetData?.recommendations) && (
        <div className="component-card budget-recommendations">
          <h2>🎯 Smart Budget Recommendations</h2>

          <div className="budget-summary">
            <div className="budget-stat">
              <span>Recommended Total</span>
              <strong>
                ₹{budgetData.total_recommended_budget?.toFixed(2)}
              </strong>
            </div>
            <div className="budget-stat">
              <span>Current Spending</span>
              <strong>₹{budgetData.total_current_spending?.toFixed(2)}</strong>
            </div>
            <div className="budget-stat savings">
              <span>Total Savings</span>
              <strong>
                ₹
                {(
                  budgetData.total_recommended_budget -
                  budgetData.total_current_spending
                )?.toFixed(2)}
              </strong>
            </div>
          </div>

          {budgetChartData.length > 0 && (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="recommended" fill="#5B86E5" />
                <Bar dataKey="current" fill="#36D1DC" />
              </BarChart>
            </ResponsiveContainer>
          )}

          <div className="budget-list">
            {budgetData.recommendations.map((rec, idx) => (
              <div key={idx} className={`budget-item ${rec.status}`}>
                <strong>{rec.category}</strong> — ₹{rec.current_spending}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= ANOMALIES ================= */}
      {Array.isArray(anomalyData?.anomalies) &&
        anomalyData.anomalies.length > 0 && (
          <div className="component-card anomaly-detection">
            <h2>🚨 Unusual Transactions</h2>

            <p>{anomalyData.insight}</p>

            {anomalyData.anomalies.map((a, idx) => (
              <div key={idx} className={`anomaly-item ${a.severity}`}>
                <strong>{a.category}</strong> — ₹{a.amount}
                <p>{a.description}</p>
              </div>
            ))}
          </div>
        )}
    </div>
  );
};

export default AdvancedInsights;
