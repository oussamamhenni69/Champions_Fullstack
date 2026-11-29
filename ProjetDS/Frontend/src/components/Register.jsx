import { useState } from "react";
import { Navigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const { isAuthenticated, handleLogin } = useAuth();

  if (isAuthenticated) return <Navigate to="/list" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Les mots de passe ne sont pas identiques");
      return;
    }
    try {
      const data = await api("/auth/register", { method: "POST", body: { username, password } });
      handleLogin(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="col-md-4 mx-auto">
      <h2>Créer un compte</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control mb-3" placeholder="Nom d'utilisateur" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <input className="form-control mb-3" type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <input className="form-control mb-3" type="password" placeholder="Confirmation" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
      <button className="btn btn-primary">S'inscrire</button>
    </form>
  );
}

export default Register;