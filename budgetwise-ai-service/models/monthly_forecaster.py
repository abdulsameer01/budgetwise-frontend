import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from datetime import datetime, timedelta
from decimal import Decimal


class MonthlyForecaster:
    """AI Model: Predicts future spending using linear regression"""

    def forecast_next_month(self, expenses_data):
        """
        Predicts next month spending using machine learning

        Args:
            expenses_data: List of expense dictionaries

        Returns:
            Dict with forecast and trend analysis
        """
        if not expenses_data or len(expenses_data) < 10:
            return {
                "message": "Need at least 10 transactions for accurate forecasting",
                "predicted_spending": 0
            }

        df = pd.DataFrame(expenses_data)

        # Convert Decimal to float
        df['amount'] = df['amount'].apply(lambda x: float(x) if isinstance(x, Decimal) else x)

        df['date'] = pd.to_datetime(df['date'])

        # Aggregate by month
        monthly = df.groupby(df['date'].dt.to_period('M'))['amount'].sum().reset_index()
        monthly['date'] = monthly['date'].dt.to_timestamp()
        monthly['month_num'] = range(len(monthly))

        if len(monthly) < 2:
            avg = float(monthly['amount'].mean())
            return {
                "predicted_spending": round(avg, 2),
                "confidence": "low",
                "message": "Need more monthly data for accurate prediction"
            }

        # Prepare data for ML model
        X = monthly['month_num'].values.reshape(-1, 1)
        y = monthly['amount'].values.astype(float)

        # Train Linear Regression model
        model = LinearRegression()
        model.fit(X, y)

        # Predict next month
        next_month_num = len(monthly)
        prediction = float(model.predict([[next_month_num]])[0])

        # Ensure prediction is not negative
        prediction = max(0, prediction)

        # Calculate statistics
        avg_monthly = float(monthly['amount'].mean())
        std_monthly = float(monthly['amount'].std())
        min_monthly = float(monthly['amount'].min())
        max_monthly = float(monthly['amount'].max())

        # Determine trend
        trend_coefficient = float(model.coef_[0])
        if trend_coefficient > 50:
            trend = "increasing"
            trend_emoji = "📈"
        elif trend_coefficient < -50:
            trend = "decreasing"
            trend_emoji = "📉"
        else:
            trend = "stable"
            trend_emoji = "→"

        # Calculate confidence score
        from sklearn.metrics import r2_score
        y_pred = model.predict(X)
        r2 = float(r2_score(y, y_pred))
        confidence = "high" if r2 > 0.7 else "medium" if r2 > 0.4 else "low"

        # Prepare historical data
        historical = []
        for _, row in monthly.iterrows():
            historical.append({
                "month": row['date'].strftime('%Y-%m'),
                "spending": round(float(row['amount']), 2)
            })

        # Generate insights
        insights = []
        if prediction > avg_monthly * 1.2:
            insights.append(f"⚠️ Predicted spending is 20% above your average")
        elif prediction < avg_monthly * 0.8:
            insights.append(f"✓ Predicted spending is 20% below your average")
        else:
            insights.append(f"→ Predicted spending is close to your average")

        return {
            "predicted_spending": round(prediction, 2),
            "average_monthly": round(avg_monthly, 2),
            "min_monthly": round(min_monthly, 2),
            "max_monthly": round(max_monthly, 2),
            "trend": trend,
            "trend_emoji": trend_emoji,
            "trend_rate": round(trend_coefficient, 2),
            "confidence": confidence,
            "confidence_score": round(r2, 2),
            "historical_data": historical,
            "insights": insights,
            "analysis_date": datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }
