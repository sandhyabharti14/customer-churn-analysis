import KPIcard from "./components/KPIcard";
import FilterBar from "./components/FilterBar";
import TenureChurnLine from "./components/TenureChurnLine";
import ChurnByContractChart from "./components/ChurnByContractChart";
import ChurnByPaymentChart from "./components/ChurnByPaymentChart";
import ContractDistributionPie from "./components/ContractDistributionPie";
import { useEffect, useState } from "react";
import { loadChurnData } from "./data/loadData";

export default function App() {
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({
    contract: "All",
    gender: "All",
    tenure: "All",
  });

  const filteredData = data.filter((row) => {
    const contractMatch =
      filters.contract === "All" || row["Contract"] === filters.contract;
    const genderMatch =
      filters.gender === "All" || row["Gender"] === filters.gender;
    const tenure = Number(row["Tenure Months"]);
    let tenureMatch = true;
    if (filters.tenure === "0-6") tenureMatch = tenure <= 6;
    else if (filters.tenure === "6-12") tenureMatch = tenure > 6 && tenure <= 12;
    else if (filters.tenure === "12+") tenureMatch = tenure > 12;
    return contractMatch && genderMatch && tenureMatch;
  });

  useEffect(() => {
    loadChurnData((rows) => setData(rows));
  }, []);

  if (data.length === 0) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#0A0E27",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#00E5FF",
        fontSize: "18px",
        fontFamily: "Inter, sans-serif"
      }}>
        Loading dashboard data...
      </div>
    );
  }

  const totalCustomers = filteredData.length;
  const churnedCustomers = filteredData.filter(
    (row) => row["Churn Label"]?.trim().toLowerCase() === "yes"
  ).length;
  const retainedCustomers = totalCustomers - churnedCustomers;
  const churnRate = ((churnedCustomers / totalCustomers) * 100).toFixed(2);
  const revenueAtRisk = filteredData
    .filter((row) => row["Churn Label"] === "Yes")
    .reduce((sum, row) => sum + Number(row["Monthly Charges"] || 0), 0);

  // Contract stats
  const contractStats = {};
  filteredData.forEach((row) => {
    const contract = row["Contract"];
    if (!contract) return;
    if (!contractStats[contract]) contractStats[contract] = { churned: 0, retained: 0 };
    if (row["Churn Label"] === "Yes") contractStats[contract].churned += 1;
    else contractStats[contract].retained += 1;
  });
  const contractLabels = Object.keys(contractStats);
  const churnedValues = contractLabels.map((c) => contractStats[c].churned);
  const retainedValues = contractLabels.map((c) => contractStats[c].retained);
  const totalContractCustomers = contractLabels.map(
    (c) => contractStats[c].churned + contractStats[c].retained
  );

  // Payment stats
  const paymentStats = {};
  filteredData.forEach((row) => {
    if (row["Churn Label"] === "Yes") {
      const method = row["Payment Method"];
      paymentStats[method] = (paymentStats[method] || 0) + 1;
    }
  });
  const paymentLabels = Object.keys(paymentStats);
  const paymentValues = Object.values(paymentStats);

  // Tenure buckets
  const tenureBuckets = {
    "0–6 months": 0,
    "6–12 months": 0,
    "12–24 months": 0,
    "24+ months": 0,
  };
  filteredData.forEach((row) => {
    const tenure = Number(row["Tenure Months"]);
    const churned = row["Churn Label"]?.trim().toLowerCase() === "yes";
    if (churned) {
      if (tenure <= 6) tenureBuckets["0–6 months"]++;
      else if (tenure <= 12) tenureBuckets["6–12 months"]++;
      else if (tenure <= 24) tenureBuckets["12–24 months"]++;
      else tenureBuckets["24+ months"]++;
    }
  });
  const tenureLabels = Object.keys(tenureBuckets);
  const tenureValues = Object.values(tenureBuckets);

  // Styles
  const styles = {
    app: {
      minHeight: "100vh",
      background: "#0A0E27",
      padding: "0",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    header: {
      background: "#0D1130",
      borderBottom: "1px solid #1E2454",
      padding: "16px 32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    headerLeft: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    headerAccent: {
      width: "6px",
      height: "40px",
      background: "#E74C3C",
      borderRadius: "3px",
    },
    headerTitle: {
      color: "#FFFFFF",
      fontSize: "20px",
      fontWeight: "700",
      margin: "0",
    },
    headerSubtitle: {
      color: "#8892B0",
      fontSize: "13px",
      margin: "2px 0 0 0",
    },
    headerBadge: {
      background: "#E74C3C",
      color: "#FFFFFF",
      padding: "6px 14px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "600",
    },
    body: {
      padding: "24px 32px",
    },
    kpiGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "16px",
      marginBottom: "24px",
    },
    filterSection: {
      marginBottom: "24px",
    },
    sectionTitle: {
      color: "#FFFFFF",
      fontSize: "16px",
      fontWeight: "600",
      marginBottom: "16px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    sectionAccent: {
      width: "4px",
      height: "18px",
      background: "#00E5FF",
      borderRadius: "2px",
      display: "inline-block",
    },
    chartsGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
      marginBottom: "20px",
    },
    chartCard: {
      background: "#141836",
      border: "1px solid #1E2454",
      borderRadius: "12px",
      padding: "20px",
    },
    chartTitle: {
      color: "#FFFFFF",
      fontSize: "13px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginBottom: "16px",
      paddingBottom: "10px",
      borderBottom: "1px solid #1E2454",
    },
    insightsCard: {
      background: "#141836",
      border: "1px solid #1E2454",
      borderRadius: "12px",
      padding: "24px",
      marginBottom: "20px",
    },
    insightsTitle: {
      color: "#FFFFFF",
      fontSize: "15px",
      fontWeight: "600",
      marginBottom: "16px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    insightDot: {
      width: "8px",
      height: "8px",
      background: "#E74C3C",
      borderRadius: "50%",
      display: "inline-block",
    },
    insightsList: {
      listStyle: "none",
      padding: "0",
      margin: "0",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
    },
    insightItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "10px",
      color: "#CCD6F6",
      fontSize: "13px",
      lineHeight: "1.5",
    },
    insightArrow: {
      color: "#00E5FF",
      fontWeight: "700",
      marginTop: "1px",
      flexShrink: "0",
    },
    footer: {
      background: "#0D1130",
      borderTop: "1px solid #1E2454",
      padding: "12px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    footerText: {
      color: "#8892B0",
      fontSize: "11px",
    },
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.headerAccent}></div>
          <div>
            <p style={styles.headerTitle}>📊 Customer Churn Analytics Dashboard</p>
            <p style={styles.headerSubtitle}>
              Telecom Churn Analysis & Retention Intelligence
            </p>
          </div>
        </div>
        <div style={styles.headerBadge}>⚠ CHURN RISK MONITOR</div>
      </div>

      {/* Body */}
      <div style={styles.body}>

        {/* KPI Cards */}
        <div style={styles.kpiGrid}>
          <KPIcard
            title="TOTAL CUSTOMERS"
            value={totalCustomers.toLocaleString()}
            subtitle="Active customer base"
            icon="👥"
            color="#00E5FF"
          />
          <KPIcard
            title="CHURNED CUSTOMERS"
            value={churnedCustomers.toLocaleString()}
            subtitle="Customers who left"
            icon="📉"
            color="#E74C3C"
            highlight
          />
          <KPIcard
            title="RETAINED CUSTOMERS"
            value={retainedCustomers.toLocaleString()}
            subtitle="Still active"
            icon="✅"
            color="#27AE60"
          />
          <KPIcard
            title="CHURN RATE"
            value={`${churnRate}%`}
            subtitle="Overall churn"
            icon="⚠️"
            color="#E74C3C"
            highlight
          />
          <KPIcard
            title="REVENUE AT RISK"
            value={`$${(revenueAtRisk / 1000).toFixed(1)}K`}
            subtitle="Monthly impact"
            icon="💰"
            color="#E67E22"
          />
        </div>

        {/* Filter Bar */}
        <div style={styles.filterSection}>
          <FilterBar filters={filters} setFilters={setFilters} />
        </div>

        {/* Section Title */}
        <div style={styles.sectionTitle}>
          <span style={styles.sectionAccent}></span>
          Churn Analysis by Key Segments
        </div>

        {/* Charts Grid */}
        <div style={styles.chartsGrid}>
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>Churn by Contract Type</div>
            <ChurnByContractChart
              labels={contractLabels}
              churned={churnedValues}
              retained={retainedValues}
            />
          </div>
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>Churn by Payment Method</div>
            <ChurnByPaymentChart
              labels={paymentLabels}
              churned={paymentValues}
            />
          </div>
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>Churn by Customer Tenure</div>
            <TenureChurnLine labels={tenureLabels} values={tenureValues} />
          </div>
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>Customer Distribution by Contract</div>
            <ContractDistributionPie
              labels={contractLabels}
              values={totalContractCustomers}
            />
          </div>
        </div>

        {/* Key Insights */}
        <div style={styles.insightsCard}>
          <div style={styles.insightsTitle}>
            <span style={styles.insightDot}></span>
            Key Business Insights
          </div>
          <ul style={styles.insightsList}>
            {[
              "Month-to-month customers churn at 42.7% — 15x higher than two-year contract customers (2.8%)",
              "Fiber optic customers churn at 41.9% despite paying premium prices — indicates service quality issues",
              "47.4% of new customers (0-12 months) churn — onboarding is the most critical retention phase",
              "Electronic check users churn at 45.3% — 3x higher than automatic payment method users",
              "Churned customers pay $13 more/month on average ($74 vs $61) but stay only 18 months vs 37",
              "Month-to-month contracts represent $120K+ monthly revenue at risk — highest priority segment",
            ].map((insight, i) => (
              <li key={i} style={styles.insightItem}>
                <span style={styles.insightArrow}>▶</span>
                {insight}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <span style={styles.footerText}>
          Data Source: IBM Telco Customer Churn Dataset | 7,043 Records
        </span>
        <span style={styles.footerText}>
          Sandhya Bharti | Customer Churn Analytics Project
        </span>
      </div>
    </div>
  );
}