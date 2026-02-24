function EducatorDashboard() {
  return (
    <div>
      <h2 style={{ marginBottom: "30px" }}>Educator Dashboard</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        
        <div style={cardStyle}>
          Upload Educational Content
        </div>

        <div style={cardStyle}>
          Conduct Interactive Sessions
        </div>

        <div style={cardStyle}>
          Manage Lessons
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

export default EducatorDashboard;