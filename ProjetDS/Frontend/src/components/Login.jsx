import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { isAuthenticated, handleLogin } = useAuth();
  const location = useLocation();
  const redirectPath = location.state?.from || "/list";

  if (isAuthenticated) return <Navigate to={redirectPath} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await api("/auth/login", { method: "POST", body: { username, password } });
      handleLogin(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="col-md-4 mx-auto">
      <h2>Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control mb-3" placeholder="Nom d'utilisateur" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <input className="form-control mb-3" type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="btn btn-primary">Se connecter</button>
    </form>
  );
}

export default Login;