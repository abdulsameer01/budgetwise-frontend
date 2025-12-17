import axios from "axios";

const BASE = "http://localhost:5001/api";

const apiService = {
  getFullInsights: (firebase_uid, email) =>
    axios
      .post(`${BASE}/analyze/full-insights`, {
        firebase_uid,
        email,
      })
      .then((res) => res.data),

  getBudgetRecommendations: (firebase_uid, email) =>
    axios
      .post(`${BASE}/analyze/budget-recommendations`, {
        firebase_uid,
        email,
      })
      .then((res) => res.data),

  getAnomalies: (firebase_uid, email) =>
    axios
      .post(`${BASE}/analyze/anomalies`, {
        firebase_uid,
        email,
      })
      .then((res) => res.data),

  getHealthScore: (firebase_uid, email, income) =>
    axios
      .post(`${BASE}/analyze/health-score`, {
        firebase_uid,
        email,
        income,
      })
      .then((res) => res.data),
};

export default apiService;
