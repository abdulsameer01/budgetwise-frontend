import pymysql
from config import Config


class DatabaseConnector:
    def __init__(self):
        self.connection = pymysql.connect(
            host=Config.MYSQL_HOST,
            user=Config.MYSQL_USER,
            password=Config.MYSQL_PASSWORD,
            database=Config.MYSQL_DB,
            port=Config.MYSQL_PORT,
            cursorclass=pymysql.cursors.DictCursor,
            autocommit=True
        )

    # -------------------------------------------------
    # TEST CONNECTION
    # -------------------------------------------------
    def test_connection(self):
        try:
            with self.connection.cursor() as cursor:
                cursor.execute("SELECT 1")
            return True
        except Exception:
            return False

    # -------------------------------------------------
    # USER (FIREBASE → MYSQL)
    # -------------------------------------------------
    def get_or_create_user(self, firebase_uid, email):
        with self.connection.cursor() as cursor:
            cursor.execute(
                "SELECT id FROM users WHERE firebase_uid=%s",
                (firebase_uid,)
            )
            user = cursor.fetchone()

            if user:
                return user["id"]

            cursor.execute(
                """
                INSERT INTO users (firebase_uid, email)
                VALUES (%s, %s)
                """,
                (firebase_uid, email)
            )
            return cursor.lastrowid

    # -------------------------------------------------
    # INSERT EXPENSE
    # -------------------------------------------------
    def insert_expense(self, user_id, title, category, amount, expense_date):
        conn = self.connect()
        try:
            with conn.cursor() as cursor:
                cursor.execute("""
                    INSERT INTO expenses (user_id, title, category, amount, expense_date)
                    VALUES (%s, %s, %s, %s, %s)
                """, (user_id, title, category, amount, expense_date))
                conn.commit()
        finally:
           conn.close()

    # -------------------------------------------------
    # FETCH USER EXPENSES
    # -------------------------------------------------
    def get_user_expenses(self, user_id, months):
        with self.connection.cursor() as cursor:
            cursor.execute(
                """
                SELECT title, category, amount, expense_date
                FROM expenses
                WHERE user_id = %s
                ORDER BY expense_date DESC
                """,
                (user_id,)
            )
            return cursor.fetchall()
def add_expense(self, user_id, title, category, amount, expense_date):
    with self.connection.cursor() as cursor:
        cursor.execute(
            """
            INSERT INTO expenses (user_id, title, category, amount, expense_date)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (user_id, title, category, amount, expense_date)
        )
        self.connection.commit()
