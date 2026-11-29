import { NavLink, Outlet } from "react-router-dom";

const style = ({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" });

function NavBar({ isAuthenticated, username, onLogout }) {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
        <span className="navbar-brand">Champions</span>
        <ul className="navbar-nav me-auto">
          {isAuthenticated ? (
            <>
              <li className="nav-item"><NavLink className="nav-link" to="/home" style={style}>Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/list" style={style}>List Champions</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/add" style={style}>Add Champion</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/contact" style={style}>Contact</NavLink></li>
            </>
          ) : (
            <>
              <li className="nav-item"><NavLink className="nav-link" to="/login" style={style}>Login</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/register" style={style}>Créer un compte</NavLink></li>
            </>
          )}
        </ul>
        {isAuthenticated && (
          <>
            <span className="text-white me-3">{username}</span>
            <button className="btn btn-outline-light" onClick={onLogout}>Logout</button>
          </>
        )}
      </nav>
      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  );
}

export default NavBar;