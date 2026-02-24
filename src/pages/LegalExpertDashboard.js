function LegalExpertDashboard() {
  return (
    <div>
      <h2 style={{ marginBottom: "30px" }}>Legal Expert Dashboard</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        
        <div style={cardStyle}>
          Post Legal Insights
        </div>

        <div style={cardStyle}>
          Update Amendments
        </div>

        <div style={cardStyle}>
          Answer Queries
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "#ffffff",
  padding: "20px",
  borderRadius: "10px",
  width: "220px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
};

export default LegalExpertDashboard;