import pandas as pd
import numpy as np
from decimal import Decimal
from datetime import datetime


class AnomalyDetector:
    """AI Model: Detects unusual spending patterns using statistical methods"""

    def detect_anomalies(self, expenses_data):
        """
        Uses Z-score method to identify anomalous transactions
        Z-score = (x - mean) / std_dev
        Anomaly if |Z-score| > 2 (2 standard deviations from mean)
        """
        if not expenses_data or len(expenses_data) < 15:
            return {
                "message": "Need at least 15 transactions for anomaly detection",
                "anomalies": []
            }

        df = pd.DataFrame(expenses_data)
        df['amount'] = df['amount'].apply(lambda x: float(x) if isinstance(x, Decimal) else x)
        df['date'] = pd.to_datetime(df['date'])

        anomalies = []

        # Detect anomalies per category
        for category in df['category'].unique():
            cat_df = df[df['category'] == category].copy()

            if len(cat_df) >= 5:
                mean = cat_df['amount'].mean()
                std = cat_df['amount'].std()

                if std > 0:
                    # Calculate Z-scores
                    cat_df['z_score'] = (cat_df['amount'] - mean) / std

                    # Flag anomalies (|Z-score| > 2)
                    unusual = cat_df[abs(cat_df['z_score']) > 2]

                    for _, row in unusual.iterrows():
                        anomalies.append({
                            "expense_id": int(row['expense_id']),
                            "category": category,
                            "amount": round(float(row['amount']), 2),
                            "date": row['date'].strftime('%Y-%m-%d'),
                            "description": row.get('description', ''),
                            "expected_range": f"₹{round(mean - 2 * std, 2)} - ₹{round(mean + 2 * std, 2)}",
                            "deviation": round(float(row['z_score']), 2),
                            "severity": "high" if abs(row['z_score']) > 3 else "medium"
                        })

        # Sort by deviation (most unusual first)
        anomalies.sort(key=lambda x: abs(x['deviation']), reverse=True)

        return {
            "anomalies": anomalies,
            "total_anomalies": len(anomalies),
            "insight": self._generate_anomaly_insight(anomalies)
        }

    def _generate_anomaly_insight(self, anomalies):
        """Generate human-readable insight"""
        if not anomalies:
            return "No unusual spending detected. Your spending is consistent!"

        high_severity = [a for a in anomalies if a['severity'] == 'high']

        if high_severity:
            return f"⚠️ {len(high_severity)} highly unusual transaction(s) detected. Review these carefully."
        else:
            return f"ℹ️ {len(anomalies)} slightly unusual transaction(s) detected."
