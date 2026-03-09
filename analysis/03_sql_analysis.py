import pandas as pd
import sqlite3

df = pd.read_excel("analysis/Telco_customer_churn.xlsx")
df.columns = df.columns.str.strip()
df["Total Charges"] = pd.to_numeric(df["Total Charges"], errors="coerce")
df["Churn Label"] = df["Churn Label"].str.strip()

# Create SQLite database
conn = sqlite3.connect("analysis/churn.db")
df.to_sql("customers", conn, if_exists="replace", index=False)
print("Database created ✓")
print(f"Total records: {len(df):,}\n")

# Query 1: Overall Churn Summary
q1 = """
SELECT 
    `Churn Label` as churn_status,
    COUNT(*) as total_customers,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 2) as percentage
FROM customers
GROUP BY `Churn Label`
ORDER BY total_customers DESC
"""
print("="*55)
print("QUERY 1: Overall Churn Summary")
print("="*55)
print(pd.read_sql(q1, conn).to_string(index=False))

# Query 2: Churn Rate by Contract Type
q2 = """
SELECT 
    Contract,
    COUNT(*) as total_customers,
    SUM(CASE WHEN `Churn Label` = 'Yes' THEN 1 ELSE 0 END) as churned,
    ROUND(SUM(CASE WHEN `Churn Label` = 'Yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as churn_rate_pct
FROM customers
GROUP BY Contract
ORDER BY churn_rate_pct DESC
"""
print("\n" + "="*55)
print("QUERY 2: Churn Rate by Contract Type")
print("="*55)
print(pd.read_sql(q2, conn).to_string(index=False))

# Query 3: Churn Rate by Internet Service
q3 = """
SELECT 
    `Internet Service`,
    COUNT(*) as total_customers,
    SUM(CASE WHEN `Churn Label` = 'Yes' THEN 1 ELSE 0 END) as churned,
    ROUND(SUM(CASE WHEN `Churn Label` = 'Yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as churn_rate_pct
FROM customers
GROUP BY `Internet Service`
ORDER BY churn_rate_pct DESC
"""
print("\n" + "="*55)
print("QUERY 3: Churn Rate by Internet Service")
print("="*55)
print(pd.read_sql(q3, conn).to_string(index=False))

# Query 4: High Risk Customer Profile
q4 = """
SELECT 
    CASE WHEN `Churn Label` = 'Yes' THEN 'Churned' ELSE 'Retained' END as customer_group,
    COUNT(*) as total_customers,
    ROUND(AVG(`Monthly Charges`), 2) as avg_monthly_charges,
    ROUND(AVG(`Tenure Months`), 2) as avg_tenure_months,
    ROUND(AVG(`Total Charges`), 2) as avg_total_charges
FROM customers
GROUP BY `Churn Label`
"""
print("\n" + "="*55)
print("QUERY 4: Churned vs Retained Customer Profile")
print("="*55)
print(pd.read_sql(q4, conn).to_string(index=False))

# Query 5: Revenue at Risk by Contract
q5 = """
SELECT 
    Contract,
    SUM(CASE WHEN `Churn Label` = 'Yes' THEN `Monthly Charges` ELSE 0 END) as monthly_revenue_at_risk,
    COUNT(CASE WHEN `Churn Label` = 'Yes' THEN 1 END) as churned_customers
FROM customers
GROUP BY Contract
ORDER BY monthly_revenue_at_risk DESC
"""
print("\n" + "="*55)
print("QUERY 5: Monthly Revenue at Risk by Contract")
print("="*55)
print(pd.read_sql(q5, conn).to_string(index=False))

# Query 6: Churn by Payment Method
q6 = """
SELECT 
    `Payment Method`,
    COUNT(*) as total_customers,
    SUM(CASE WHEN `Churn Label` = 'Yes' THEN 1 ELSE 0 END) as churned,
    ROUND(SUM(CASE WHEN `Churn Label` = 'Yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as churn_rate_pct
FROM customers
GROUP BY `Payment Method`
ORDER BY churn_rate_pct DESC
"""
print("\n" + "="*55)
print("QUERY 6: Churn Rate by Payment Method")
print("="*55)
print(pd.read_sql(q6, conn).to_string(index=False))

conn.close()
print("\nAll queries executed successfully ✓")
print("Database saved as analysis/churn.db ✓")
