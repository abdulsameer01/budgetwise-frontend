import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

from utils.db_connector import DatabaseConnector
from models.category_analyzer import CategoryAnalyzer
from models.day_analyzer import DayAnalyzer
from models.monthly_forecaster import MonthlyForecaster
from models.budget_recommender import BudgetRecommender
from models.anomaly_detector import AnomalyDetector
from models.financial_health_scorer import FinancialHealthScorer
from config import Config

# -------------------------------------------------
# APP SETUP
# -------------------------------------------------
app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

# -------------------------------------------------
# INITIALIZE SERVICES
# -------------------------------------------------
db = DatabaseConnector()
category_analyzer = CategoryAnalyzer()
day_analyzer = DayAnalyzer()
monthly_forecaster = MonthlyForecaster()
budget_recommender = BudgetRecommender()
anomaly_detector = AnomalyDetector()
health_scorer = FinancialHealthScorer()

# -------------------------------------------------
# BASIC ROUTES
# -------------------------------------------------
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "service": "BudgetWise AI Service",
        "version": "2.0.0",
        "status": "running"
    })


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "healthy",
        "database": "connected" if db.test_connection() else "disconnected",
        "timestamp": pd.Timestamp.now().strftime("%Y-%m-%d %H:%M:%S")
    })


# -------------------------------------------------
# USER REGISTRATION (FIREBASE → MYSQL)
# -------------------------------------------------
@app.route("/api/users/register", methods=["POST"])
def register_user():
    try:
        data = request.json
        firebase_uid = data.get("firebase_uid")
        email = data.get("email")

        if not firebase_uid or not email:
            return jsonify({
                "success": False,
                "message": "firebase_uid and email are required"
            }), 400

        user_id = db.get_or_create_user(firebase_uid, email)

        return jsonify({
            "success": True,
            "user_id": user_id
        })

    except Exception as e:
        print("❌ Register Error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# -------------------------------------------------
# AI: FULL INSIGHTS
# -------------------------------------------------
@app.route("/api/analyze/full-insights", methods=["POST"])
def full_insights():
    try:
        data = request.json

        user_id = db.get_or_create_user(
            data["firebase_uid"],
            data["email"]
        )

        expenses = db.get_user_expenses(user_id, data.get("months", 6))

        if not expenses:
            return jsonify({
                "success": True,
                "data": {
                    "total_expenses": 0,
                    "total_spending": 0,
                    "category_trends": [],
                    "peak_days": [],
                    "monthly_forecast": {}
                }
            })

        return jsonify({
            "success": True,
            "data": {
                "total_expenses": len(expenses),
                "total_spending": sum(float(e["amount"]) for e in expenses),
                "category_trends": category_analyzer.analyze_trends(expenses),
                "peak_days": day_analyzer.find_peak_days(expenses),
                "monthly_forecast": monthly_forecaster.forecast_next_month(expenses),
            }
        })

    except Exception as e:
        print("❌ Full Insights Error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# -------------------------------------------------
# CREATE EXPENSE (FIREBASE USER → MYSQL)
# -------------------------------------------------
@app.route("/api/expenses", methods=["POST"])
def add_expense():
    try:
        data = request.json

        user_id = db.get_or_create_user(
            data["firebase_uid"],
            data["email"]
        )

        db.insert_expense(
            user_id=user_id,
            title=data["title"],
            category=data["category"],
            amount=data["amount"],
            expense_date=data["date"]
        )

        return jsonify({"success": True})

    except Exception as e:
        print("❌ Add Expense Error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# -------------------------------------------------
# AI: ANOMALIES
# -------------------------------------------------
@app.route("/api/analyze/anomalies", methods=["POST"])
def anomalies():
    try:
        data = request.json
        user_id = db.get_or_create_user(data["firebase_uid"], data["email"])
        expenses = db.get_user_expenses(user_id, data.get("months", 6))

        if not expenses:
            return jsonify({
                "success": True,
                "data": {
                    "anomalies": [],
                    "total_anomalies": 0,
                    "insight": "No anomalies detected"
                }
            })

        return jsonify({
            "success": True,
            "data": anomaly_detector.detect_anomalies(expenses)
        })

    except Exception as e:
        print("❌ Anomaly Error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# -------------------------------------------------
# AI: HEALTH SCORE
# -------------------------------------------------
@app.route("/api/analyze/health-score", methods=["POST"])
def health_score():
    try:
        data = request.json
        user_id = db.get_or_create_user(data["firebase_uid"], data["email"])
        expenses = db.get_user_expenses(user_id, data.get("months", 6))

        score = health_scorer.calculate_score(
            expenses,
            data.get("income", 0)
        )

        return jsonify({
            "success": True,
            "data": score
        })

    except Exception as e:
        print("❌ Health Score Error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# -------------------------------------------------
# START SERVER
# -------------------------------------------------
if __name__ == "__main__":
    print("=" * 60)
    print("🚀 BudgetWise AI Service Started")
    print("=" * 60)

    if db.test_connection():
        print("✓ Database connected successfully!")
    else:
        print("✗ Database connection failed")

    print("🌐 Running on http://localhost:5001")
    app.run(debug=True, host="0.0.0.0", port=5001)
