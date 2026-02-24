import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (role === "citizen") navigate("/citizen");
    if (role === "educator") navigate("/educator");
    if (role === "legal") navigate("/legal");
    if (role === "admin") navigate("/admin");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Page</h2>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ padding: "8px", marginBottom: "10px" }}
      >
        <option value="">Select Role</option>
        <option value="citizen">Citizen</option>
        <option value="educator">Educator</option>
        <option value="legal">Legal Expert</option>
        <option value="admin">Admin</option>
      </select>

      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;