function Home() {
  return (
    <div>
      <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Welcome to Constitution Awareness Platform 🇮🇳
      </h2>

      <p style={{ maxWidth: "700px", margin: "0 auto 30px auto", fontSize: "18px", lineHeight: "1.6" }}>
        This platform is designed to promote awareness about the Indian Constitution,
        including its framework, Fundamental Rights, and Fundamental Duties.
        Users can explore educational content, participate in discussions,
        and gain insights from educators and legal experts.
      </p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap"
      }}>

        <div style={cardStyle}>
          📘 Learn About Fundamental Rights
        </div>

        <div style={cardStyle}>
          ⚖ Understand Fundamental Duties
        </div>

        <div style={cardStyle}>
          👨‍⚖ Explore Legal Insights
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "#ffffff",
  padding: "25px",
  borderRadius: "12px",
  width: "250px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

export default Home;