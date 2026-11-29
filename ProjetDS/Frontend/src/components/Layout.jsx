import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import NavBar from "./NavBar";

function Layout() {
  const { isAuthenticated, username, handleLogout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    handleLogout();
    navigate("/");
  };

  return <NavBar isAuthenticated={isAuthenticated} username={username} onLogout={onLogout} />;
}

export default Layout;