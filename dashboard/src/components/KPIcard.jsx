export default function KPIcard({ title, value, subtitle, icon, color = "#00E5FF", highlight }) {
  return (
    <div style={{
      background: "#141836",
      border: `1px solid ${highlight ? "#E74C3C44" : "#1E2454"}`,
      borderLeft: `4px solid ${color}`,
      borderRadius: "12px",
      padding: "18px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: highlight ? `0 0 20px ${color}22` : "none",
    }}>
      <div>
        <p style={{
          color: "#8892B0",
          fontSize: "11px",
          fontWeight: "600",
          letterSpacing: "0.8px",
          textTransform: "uppercase",
          margin: "0 0 8px 0",
        }}>
          {title}
        </p>
        <h2 style={{
          color: color,
          fontSize: "26px",
          fontWeight: "700",
          margin: "0 0 4px 0",
          lineHeight: "1",
        }}>
          {value}
        </h2>
        {subtitle && (
          <p style={{
            color: "#8892B0",
            fontSize: "11px",
            margin: "0",
          }}>
            {subtitle}
          </p>
        )}
      </div>
      {icon && (
        <div style={{ fontSize: "28px", opacity: "0.8" }}>
          {icon}
        </div>
      )}
    </div>
  );
}