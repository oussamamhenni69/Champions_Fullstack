import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const isAuthenticated = username !== "";

  const handleLogin = ({ username }) => {
    localStorage.setItem("username", username);
    setUsername(username);
  };

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, handleLogin, handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);