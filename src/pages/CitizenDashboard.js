function CitizenDashboard() {
  return (
    <div>
      <h2 style={{ marginBottom: "30px" }}>Citizen Dashboard</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        
        <div style={{
          backgroundColor: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          width: "200px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
          Fundamental Rights
        </div>

        <div style={{
          backgroundColor: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          width: "200px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
          Fundamental Duties
        </div>

        <div style={{
          backgroundColor: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          width: "200px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
          Discussion Forum
        </div>

      </div>
    </div>
  );
}

export default CitizenDashboard;