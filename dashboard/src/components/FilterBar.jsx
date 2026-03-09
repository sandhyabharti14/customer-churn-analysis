export default function FilterBar({ filters, setFilters }) {
  const selectStyle = {
    background: "#0A0E27",
    border: "1px solid #1E2454",
    borderRadius: "8px",
    color: "#CCD6F6",
    padding: "10px 14px",
    width: "100%",
    fontSize: "13px",
    outline: "none",
    cursor: "pointer",
  };

  const labelStyle = {
    color: "#8892B0",
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    marginBottom: "8px",
    display: "block",
  };

  return (
    <div style={{
      background: "#141836",
      border: "1px solid #1E2454",
      borderRadius: "12px",
      padding: "20px 24px",
      display: "grid",
      gridTemplateColumns: "auto 1fr 1fr 1fr",
      gap: "20px",
      alignItems: "end",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        paddingBottom: "2px",
      }}>
        <span style={{ fontSize: "16px" }}>🔽</span>
        <span style={{
          color: "#00E5FF",
          fontSize: "13px",
          fontWeight: "600",
          letterSpacing: "0.5px",
        }}>
          FILTERS
        </span>
      </div>

      <div>
        <label style={labelStyle}>Contract Type</label>
        <select
          style={selectStyle}
          value={filters.contract}
          onChange={(e) => setFilters({ ...filters, contract: e.target.value })}
        >
          <option value="All">All Contracts</option>
          <option value="Month-to-month">Month-to-month</option>
          <option value="One year">One year</option>
          <option value="Two year">Two year</option>
        </select>
      </div>

      <div>
        <label style={labelStyle}>Gender</label>
        <select
          style={selectStyle}
          value={filters.gender}
          onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
        >
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <div>
        <label style={labelStyle}>Tenure Period</label>
        <select
          style={selectStyle}
          value={filters.tenure}
          onChange={(e) => setFilters({ ...filters, tenure: e.target.value })}
        >
          <option value="All">All Tenure</option>
          <option value="0-6">0–6 months</option>
          <option value="6-12">6–12 months</option>
          <option value="12+">12+ months</option>
        </select>
      </div>
    </div>
  );
}