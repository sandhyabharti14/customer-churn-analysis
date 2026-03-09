# 📊 Customer Churn Analysis & Retention Dashboard

![Dashboard Preview](dashboard_preview.png)

🔴 **Live Dashboard:** [telecom-churn-dashboard.netlify.app](https://telecom-churn-dashboard.netlify.app)

## 📌 Project Overview

Customer churn is one of the most critical challenges in the telecom industry. Acquiring a new customer costs 5-7x more than retaining an existing one. This project analyzes **7,043 real telecom customers** to identify churn patterns, predict at-risk customers, and provide actionable retention strategies.

**Business Question:** *Which customers are most likely to churn, why are they leaving, and what can the business do to retain them?*

---

## 🎯 Project Objectives

- Identify key factors driving customer churn
- Perform SQL-based cohort analysis on customer segments
- Build a machine learning model to predict churn probability
- Deploy an interactive web dashboard for business stakeholders

---

## 📊 Dataset

| Property | Detail |
|----------|--------|
| Source | IBM Telco Customer Churn Dataset (Kaggle) |
| Total Records | 7,043 customers |
| Features | 21 customer attributes |
| Target Variable | Churn Label (Yes/No) |
| Churn Rate | 26.54% |

**Dataset Link:** [IBM Telco Customer Churn — Kaggle](https://www.kaggle.com/datasets/blastchar/telco-customer-churn)

---

## 🛠️ Tools & Technologies

| Category | Tools |
|----------|-------|
| Language | Python 3, JavaScript |
| Data Analysis | Pandas, NumPy |
| Visualization | Matplotlib, Seaborn |
| Database | SQL, SQLite |
| Machine Learning | Scikit-learn (Logistic Regression) |
| Frontend | React, Chart.js, Tailwind CSS |
| Build Tool | Vite |
| Deployment | Netlify |

---

## 📁 Project Structure

```
customer-churn-analysis/
│
├── analysis/
│   ├── churn_analysis.py          # ML model training & evaluation
│   ├── 02_eda_charts.py           # Professional EDA visualizations
│   ├── 03_sql_analysis.py         # SQL business queries
│   ├── Telco_customer_churn.xlsx  # Raw dataset
│   └── charts/                   # Generated EDA charts
│       ├── 01_churn_distribution.png
│       ├── 02_churn_by_contract.png
│       ├── 03_churn_by_internet.png
│       ├── 04_monthly_charges.png
│       ├── 05_churn_by_tenure.png
│       └── 06_churn_by_payment.png
│
├── dashboard/                     # React web dashboard
│   ├── src/
│   │   ├── components/
│   │   │   ├── KPIcard.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── ChurnByContractChart.jsx
│   │   │   ├── ChurnByPaymentChart.jsx
│   │   │   ├── TenureChurnLine.jsx
│   │   │   └── ContractDistributionPie.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── data/
│   ├── customer_churn.csv
│   └── churn_dashboard_data.csv   # Model output with predictions
│
└── README.md
```

---

## 🔄 Project Workflow

```
Raw Data (7,043 records)
        ↓
Data Cleaning & Preprocessing
        ↓
Exploratory Data Analysis
(6 professional charts)
        ↓
SQL Business Analysis
(6 business queries on SQLite)
        ↓
Machine Learning Model
(Logistic Regression — 78% accuracy)
        ↓
React Web Dashboard
(Deployed live on Netlify)
```

---

## 📈 Exploratory Data Analysis

### Key Charts

**1. Customer Churn Distribution**

![Churn Distribution](analysis/charts/01_churn_distribution.png)

- 5,174 customers retained (73.46%)
- 1,869 customers churned (26.54%)

---

**2. Churn Rate by Contract Type**

![Contract](analysis/charts/02_churn_by_contract.png)

- Month-to-month: **42.7% churn** — highest risk
- One year: 11.3% churn
- Two year: **2.8% churn** — most loyal customers

---

**3. Churn Rate by Internet Service**

![Internet](analysis/charts/03_churn_by_internet.png)

- Fiber optic customers churn at **41.9%** despite paying premium prices
- Suggests service quality issues with fiber optic

---

**4. Monthly Charges vs Churn**

![Charges](analysis/charts/04_monthly_charges.png)

- Churned customers pay **$74.44/month** on average
- Retained customers pay **$61.27/month** on average
- Higher charges = higher churn risk

---

**5. Churn Rate by Tenure**

![Tenure](analysis/charts/05_churn_by_tenure.png)

- **47.4%** of customers in first 12 months churn
- Risk decreases significantly after 2 years

---

**6. Churn by Payment Method**

![Payment](analysis/charts/06_churn_by_payment.png)

- Electronic check: **45.3% churn** — highest risk
- Automatic payments: 15-17% churn — most stable

---

## 🗄️ SQL Analysis

All analysis performed on SQLite database with 7,043 customer records.

### Key Queries & Findings

**Query 1 — Overall Churn Summary**
```sql
SELECT 
    `Churn Label` as churn_status,
    COUNT(*) as total_customers,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 2) as percentage
FROM customers
GROUP BY `Churn Label`
```
→ 26.54% overall churn rate

**Query 4 — Churned vs Retained Customer Profile**

| Customer Group | Avg Monthly Charges | Avg Tenure (Months) | Avg Total Charges |
|----------------|--------------------|--------------------|-------------------|
| Retained | $61.27 | 37.57 | $2,555.34 |
| Churned | $74.44 | 17.98 | $1,531.80 |

→ Churned customers pay more but leave sooner — indicating value perception issues

**Query 5 — Monthly Revenue at Risk**

| Contract | Revenue at Risk | Churned Customers |
|----------|----------------|-------------------|
| Month-to-month | $120,847 | 1,655 |
| One year | $14,118 | 166 |
| Two year | $4,165 | 48 |

→ **$139K+ monthly revenue at risk** — primarily from month-to-month contracts

---

## 🤖 Machine Learning Model

### Model: Logistic Regression

| Parameter | Value |
|-----------|-------|
| Algorithm | Logistic Regression |
| Train/Test Split | 80/20 |
| Max Iterations | 1000 |

### Performance

| Metric | Score |
|--------|-------|
| Accuracy | 78% |
| Features Used | 18 encoded features |

### Model Output
- `Churn_Predicted` — binary prediction (0/1)
- `Churn_Probability` — probability score (0.0 to 1.0)

---

## 🌐 Live Dashboard

**URL:** [https://telecom-churn-dashboard.netlify.app](https://telecom-churn-dashboard.netlify.app)

Built with React + Chart.js, featuring:
- **5 KPI Cards** — Total Customers, Churned, Retained, Churn Rate, Revenue at Risk
- **4 Interactive Charts** — Contract type, Payment method, Tenure, Distribution
- **3 Filters** — Contract type, Gender, Tenure period
- **6 Business Insights** — Actionable retention recommendations
- **Dark Professional Theme** — Enterprise-grade UI

![Dashboard](dashboard_preview.png)

---

## 💡 Business Recommendations

1. **Convert month-to-month customers to annual contracts** — offer 1-2 month free incentive. This alone could reduce churn from 42.7% to ~11%

2. **Investigate fiber optic service quality** — 41.9% churn despite premium pricing indicates service delivery issues, not price sensitivity

3. **Implement 90-day onboarding program** — 47.4% of customers churn in first year. Early engagement is the highest ROI retention strategy

4. **Incentivize automatic payment enrollment** — electronic check users churn at 45.3% vs 15-17% for automatic payments. Offer bill credit for switching

5. **Review pricing for high-charge segments** — churned customers pay $13/month more than retained ones. Consider loyalty discounts for long-tenure customers

6. **Target $120K monthly revenue at risk** — prioritize retention campaigns for month-to-month fiber optic customers paying above $70/month

---

## 🚀 How to Run This Project

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/customer-churn-analysis.git

# 2. Install Python dependencies
pip install pandas numpy matplotlib seaborn scikit-learn openpyxl

# 3. Run analysis scripts
python analysis/churn_analysis.py
python analysis/02_eda_charts.py
python analysis/03_sql_analysis.py

# 4. Run web dashboard locally
cd dashboard
npm install
npm run dev

# 5. Open http://localhost:5173
```

---

## 📚 References

- IBM Telco Customer Churn Dataset — Kaggle
- Scikit-learn Documentation — Logistic Regression
- React + Chart.js Documentation

---

## 👩‍💻 Author

**Sandhya Bharti**
B.E. Computer Science — Chandigarh University

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue)](www.linkedin.com/in/sandhyabharti7)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-black)](https://github.com/sandhyabharti14)
[![Live Dashboard](https://img.shields.io/badge/Live%20Dashboard-Visit-green)](https://telecom-churn-dashboard.netlify.app)

---

*This project was built as part of a Data Analyst portfolio targeting telecom and retail analytics domains.*
