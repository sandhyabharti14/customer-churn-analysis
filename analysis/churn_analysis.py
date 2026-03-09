import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

# 1. Load dataset FIRST
df = pd.read_excel("Telco_customer_churn.xlsx")

# 2. Clean column names (remove extra spaces)
df.columns = df.columns.str.strip()

# 3. Print column names (debug step)
print("Column names are:")
for col in df.columns:
    print(f"'{col}'")

# 4. Check churn distribution
# Churn distribution
print("\n--- Churn Label Value Counts ---")
print(df["Churn Label"].value_counts())

print("\n--- Churn Percentage ---")
print(df["Churn Label"].value_counts(normalize=True) * 100)

# Visualization
sns.countplot(x="Churn Label", data=df)
plt.title("Customer Churn Distribution")
plt.show()

# Convert Total Charges to numeric
df["Total Charges"] = pd.to_numeric(df["Total Charges"], errors="coerce")

# Fill missing values with median
df["Total Charges"].fillna(df["Total Charges"].median(), inplace=True)

# Target variable
y = df["Churn Value"]

# Drop columns not useful for ML
X = df.drop([
    "CustomerID",
    "Churn Label",
    "Churn Reason",
    "Churn Score",
    "CLTV",
    "Churn Value"
], axis=1)

# Convert categorical variables to dummy variables
X = pd.get_dummies(X, drop_first=True)

from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

from sklearn.linear_model import LogisticRegression

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

y_pred = model.predict(X_test)

print("\nAccuracy:", accuracy_score(y_test, y_pred))
print("\nConfusion Matrix:\n", confusion_matrix(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))

# Feature importance (logistic regression coefficients)
feature_importance = pd.DataFrame({
    "Feature": X.columns,
    "Coefficient": model.coef_[0]
}).sort_values(by="Coefficient", ascending=False)

print("\nTop 10 factors increasing churn:")
print(feature_importance.head(10))

print("\nTop 10 factors reducing churn:")
print(feature_importance.tail(10))

# Add predictions to original data
df["Churn_Predicted"] = model.predict(X)

# Probability of churn (very important for business)
df["Churn_Probability"] = model.predict_proba(X)[:, 1]

# Export for Power BI
df.to_csv("churn_dashboard_data.csv", index=False)

print("Dashboard data exported successfully")
